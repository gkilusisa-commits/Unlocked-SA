'use strict';

const { randomUUID } = require('node:crypto');
const { createCatalogueAdapter, createHandoffAdapter } = require('../shared/adapters');
const { getTenant } = require('../shared/tenants');

const rateWindows = new Map();
const MAX_BODY_BYTES = 8192;
const MAX_MESSAGE_LENGTH = 1000;
const MAX_HISTORY_ITEMS = 8;

function response(context, status, body) {
  context.res = {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' },
    body
  };
}

function rateLimitExceeded(address, now = Date.now()) {
  const limit = Math.max(1, Number.parseInt(process.env.ASSISTANT_RATE_LIMIT_PER_MINUTE || '20', 10) || 20);
  const windowStart = Math.floor(now / 60000) * 60000;
  for (const [key, record] of rateWindows) {
    if (record.windowStart < windowStart) rateWindows.delete(key);
  }
  const record = rateWindows.get(address);
  if (!record || record.windowStart !== windowStart) {
    rateWindows.set(address, { windowStart, count: 1 });
    return false;
  }
  record.count += 1;
  return record.count > limit;
}

function validHistory(history) {
  return history === undefined || (
    Array.isArray(history) &&
    history.length <= MAX_HISTORY_ITEMS &&
    history.every(item =>
      item && ['user', 'assistant'].includes(item.role) &&
      typeof item.text === 'string' && item.text.length <= MAX_MESSAGE_LENGTH
    )
  );
}

function normalizeJob(input) {
  const fields = ['name', 'phone', 'service', 'vehicleOrLock', 'location', 'urgency'];
  const job = {};
  for (const field of fields) job[field] = typeof input?.[field] === 'string' ? input[field].trim().slice(0, 120) : '';
  job.complete = Boolean(input?.complete) && fields.slice(0, 5).every(field => job[field]);
  return job;
}

function extractJob(current, message, tenant) {
  const job = normalizeJob(current);
  const phone = message.match(/(?:\+?\d[\d\s()-]{7,}\d)/);
  if (phone) job.phone = phone[0].trim();
  const name = message.match(/\b(?:my name is|this is)\s+([a-z][a-z'-]{1,30})/i);
  if (name) job.name = name[1];

  const lower = message.toLowerCase();
  if (!job.service && /\b(lock(?:ed)? out|lost key|broken key)\b/.test(lower)) job.service = 'Lockout or key assistance';
  if (!job.service && /\b(cut|duplicate|spare)\b/.test(lower)) job.service = 'Key cutting';
  if (!job.vehicleOrLock && /\b(car|vehicle|gate|door|house|padlock)\b/.test(lower)) {
    job.vehicleOrLock = /\b(car|vehicle)\b/.test(lower) ? 'Vehicle; make, model and year needed' : 'Lock type; details needed';
  }
  const area = tenant.serviceAreas.find(item => lower.includes(item.toLowerCase()));
  const location = message.match(/\b(?:at|in|near)\s+([a-z][a-z\s-]{1,35})/i);
  if (!job.location && (area || location)) job.location = area ?? location[1].trim().split(/[,.!?]/)[0].slice(0, 80);

  if (/\b(child|pet|trapped|danger|injured|medical emergency)\b/.test(lower)) job.urgency = 'Emergency: emergency services first';
  else if (job.service && job.location) job.urgency = 'Standard; staff to confirm';
  job.complete = Boolean(job.name && job.phone && job.service && job.vehicleOrLock && job.location);
  return job;
}

function intakeReply(job, tenant, message) {
  const escalationConfigured = tenant.systemRules.some(rule => /immediate danger/i.test(rule));
  if (escalationConfigured && /\b(child|pet|trapped|danger|injured|medical emergency)\b/i.test(message)) {
    return `If anyone is in immediate danger or trapped, call ${tenant.emergencyNumbers.join(' or ')} now. Contact ${tenant.businessName} after emergency responders are contacted.`;
  }
  const missing = [];
  if (!job.service) missing.push('what happened');
  if (!job.location) missing.push('your suburb or location');
  if (!job.vehicleOrLock) missing.push('the vehicle make, model and year, or lock type');
  if (!job.name || !job.phone) missing.push('your name and a callback number');
  if (missing.length) return `To prepare a service request, please provide ${missing.join('; ')}. ${tenant.hours}`;
  return `Request details recorded for staff review. A team member must confirm availability, any quote and the next step before work begins.`;
}

async function lookupReply(tenant, input) {
  if (!input || typeof input.make !== 'string' || typeof input.model !== 'string' ||
      (input.year !== undefined && typeof input.year !== 'string') ||
      input.make.length > 80 || input.model.length > 80 || (input.year ?? '').length > 4) {
    return { reply: 'Enter a valid vehicle make, model and optional year before searching.', lookup: null };
  }
  const catalogue = await createCatalogueAdapter(tenant).find(input);
  const match = catalogue[0];
  if (!match) {
    return {
      reply: 'No matching tenant-catalogue entry was found. Ask staff to verify the vehicle and source a compatible key; do not quote from a general guess.',
      lookup: { confidence: 'low', caution: 'No catalogue match. Verify blade and programming with a supplier.', source: 'tenant catalogue fixture' }
    };
  }
  return {
    reply: `Catalogue candidate: ${match.type} (${match.years}). Confirm exact blade profile and programming with a technician before quoting.`,
    lookup: {
      keyType: match.type,
      blade: match.blade,
      programming: match.programming,
      confidence: 'medium',
      caution: 'Sample tenant catalogue record; verify against the physical key and supplier data.',
      source: 'tenant catalogue fixture'
    }
  };
}

async function assistantChat(context, req) {
  const requestId = randomUUID();
  const address = String(req.headers?.['x-forwarded-for'] || req.headers?.['x-client-ip'] || 'unknown').split(',')[0].trim();
  if (rateLimitExceeded(address)) {
    response(context, 429, { error: 'rate_limit_exceeded', trace_id: requestId });
    return;
  }

  const body = req.body;
  if (!body || typeof body !== 'object' || Buffer.byteLength(JSON.stringify(body), 'utf8') > MAX_BODY_BYTES) {
    response(context, 400, { error: 'invalid_request', trace_id: requestId });
    return;
  }
  const { client_id: clientId, tenant_slug: tenantSlug, mode, message, history, job, lookup } = body;
  if (typeof clientId !== 'string' || typeof tenantSlug !== 'string' ||
      !['intake', 'lookup', 'faq', 'handoff'].includes(mode) ||
      typeof message !== 'string' || !message.trim() || message.length > MAX_MESSAGE_LENGTH ||
      !validHistory(history) || (job !== undefined && (typeof job !== 'object' || job === null))) {
    response(context, 400, { error: 'invalid_request', trace_id: requestId });
    return;
  }

  const tenant = getTenant(tenantSlug, clientId);
  if (!tenant || !tenant.allowedModes.includes(mode)) {
    response(context, 404, { error: 'tenant_or_mode_not_found', trace_id: requestId });
    return;
  }

  // The tenant prompt, rules, and catalogue are resolved server-side; the browser selects only a public tenant ID.
  const jobCard = mode === 'intake' ? extractJob(job, message, tenant) : normalizeJob(job);
  let reply;
  let lookupResult;
  if (mode === 'intake') reply = intakeReply(jobCard, tenant, message);
  else if (mode === 'faq') reply = `${tenant.businessName}: ${tenant.hours} Service areas: ${tenant.serviceAreas.join(', ') || 'contact the business for coverage'}. Call ${tenant.phone || 'the business'} to confirm details.`;
  else if (mode === 'lookup') {
    const result = await lookupReply(tenant, lookup);
    reply = result.reply;
    lookupResult = result.lookup;
  } else {
    const handoff = await createHandoffAdapter().prepare(jobCard);
    reply = handoff.accepted
      ? 'The handoff was accepted by the configured operator system.'
      : 'Handoff is prepared for human review, but no external destination is configured. Nothing was sent. Contact the business directly to confirm the request.';
  }

  response(context, 200, {
    reply,
    job: mode === 'intake' || mode === 'handoff' ? jobCard : null,
    ...(lookupResult ? { lookup: lookupResult } : {}),
    trace_id: requestId,
    transport: 'deterministic_fallback',
    mode: 'server_fixture'
  });
}

module.exports = assistantChat;
module.exports.rateLimitExceeded = rateLimitExceeded;
