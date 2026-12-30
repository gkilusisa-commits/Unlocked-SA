'use strict';

const assert = require('node:assert/strict');
const { beforeEach, test } = require('node:test');
const assistantChat = require('../assistant-chat');

function context() {
  return { res: null };
}

function request(body, ip = 'test-client') {
  return { body, headers: { 'x-forwarded-for': ip } };
}

beforeEach(() => {
  process.env.ASSISTANT_RATE_LIMIT_PER_MINUTE = '20';
});

test('rejects tenant slug and client id mismatches', async () => {
  const ctx = context();
  await assistantChat(ctx, request({ client_id: 'other', tenant_slug: 'unlocked-sa', mode: 'faq', message: 'hours?' }));
  assert.equal(ctx.res.status, 404);
  assert.equal(ctx.res.body.error, 'tenant_or_mode_not_found');
});

test('validates input and caps user-controlled message size', async () => {
  const ctx = context();
  await assistantChat(ctx, request({ client_id: 'unlocked-sa', tenant_slug: 'unlocked-sa', mode: 'intake', message: 'x'.repeat(1001) }));
  assert.equal(ctx.res.status, 400);
});

test('returns a structured intake and urgent escalation guidance', async () => {
  const ctx = context();
  await assistantChat(ctx, request({
    client_id: 'unlocked-sa',
    tenant_slug: 'unlocked-sa',
    mode: 'intake',
    message: 'My child is trapped in the car in Randburg.'
  }));
  assert.equal(ctx.res.status, 200);
  assert.match(ctx.res.body.reply, /10111 or 112/);
  assert.equal(ctx.res.body.job.urgency, 'Emergency: emergency services first');
  assert.equal(ctx.res.body.transport, 'deterministic_fallback');
  assert.ok(ctx.res.body.trace_id);
});

test('catalogue lookup returns caution and source metadata', async () => {
  const ctx = context();
  await assistantChat(ctx, request({
    client_id: 'unlocked-sa',
    tenant_slug: 'unlocked-sa',
    mode: 'lookup',
    message: 'Check vehicle',
    lookup: { make: 'Volkswagen', model: 'Polo', year: '2018' }
  }));
  assert.equal(ctx.res.status, 200);
  assert.equal(ctx.res.body.lookup.confidence, 'medium');
  assert.match(ctx.res.body.lookup.caution, /verify/i);
  assert.equal(ctx.res.body.lookup.source, 'tenant catalogue fixture');

  const outsideFixtureRange = context();
  await assistantChat(outsideFixtureRange, request({
    client_id: 'unlocked-sa',
    tenant_slug: 'unlocked-sa',
    mode: 'lookup',
    message: 'Check vehicle',
    lookup: { make: 'Volkswagen', model: 'Polo', year: '2030' }
  }, 'lookup-outside-range'));
  assert.equal(outsideFixtureRange.res.body.lookup.confidence, 'low');
  assert.match(outsideFixtureRange.res.body.reply, /No matching tenant-catalogue entry/);
});

test('handoff reports that nothing was sent without a configured integration', async () => {
  const ctx = context();
  await assistantChat(ctx, request({
    client_id: 'unlocked-sa',
    tenant_slug: 'unlocked-sa',
    mode: 'handoff',
    message: 'Please prepare a callback'
  }));
  assert.equal(ctx.res.status, 200);
  assert.match(ctx.res.body.reply, /Nothing was sent/);
});

test('applies the configured per-instance request limit', async () => {
  process.env.ASSISTANT_RATE_LIMIT_PER_MINUTE = '1';
  const payload = { client_id: 'unlocked-sa', tenant_slug: 'unlocked-sa', mode: 'faq', message: 'hours?' };
  const first = context();
  const second = context();
  await assistantChat(first, request(payload, 'rate-limit-test'));
  await assistantChat(second, request(payload, 'rate-limit-test'));
  assert.equal(first.res.status, 200);
  assert.equal(second.res.status, 429);
});
