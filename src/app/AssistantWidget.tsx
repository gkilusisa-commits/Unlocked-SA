import { useEffect, useRef, useState, type CSSProperties, type FormEvent, type KeyboardEvent } from 'react';
import { CallRegular, ChatRegular, DismissRegular, SendRegular } from '@fluentui/react-icons';
import type { AssistantMode, AssistantTenantConfig } from '../config/assistantTenants';
import './assistant-widget.css';

type JobCard = {
  name: string;
  phone: string;
  service: string;
  vehicleOrLock: string;
  location: string;
  urgency: string;
  complete: boolean;
};

type ChatMessage = { role: 'user' | 'assistant'; text: string };
type ApiReply = {
  reply: string;
  job?: Partial<JobCard> | null;
  lookup?: LookupResult | null;
  trace_id?: string;
  transport?: string;
  mode?: string;
};
type LookupInput = { make: string; model: string; year: string };
type LookupResult = {
  keyType?: string;
  blade?: string;
  programming?: string;
  confidence: string;
  caution: string;
  source: string;
};
type AssistantStyle = CSSProperties & {
  '--assistant-accent': string;
  '--assistant-accent-contrast': string;
  '--assistant-surface': string;
};

const emptyJob: JobCard = {
  name: '',
  phone: '',
  service: '',
  vehicleOrLock: '',
  location: '',
  urgency: 'Unknown',
  complete: false
};

const modeLabels: Record<Exclude<AssistantMode, 'handoff'>, string> = {
  intake: 'Service request',
  lookup: 'Key lookup',
  faq: 'FAQs'
};

function isApiReply(value: unknown): value is ApiReply {
  return typeof value === 'object' && value !== null && 'reply' in value && typeof value.reply === 'string';
}

function updateLocalJob(current: JobCard, message: string, tenant: AssistantTenantConfig): JobCard {
  const next = { ...current };
  const phone = message.match(/(?:\+?\d[\d\s()-]{7,}\d)/);
  if (phone) next.phone = phone[0].trim();

  const lower = message.toLowerCase();
  const name = message.match(/\b(?:my name is|this is)\s+([a-z][a-z'-]{1,30})/i);
  if (!next.name && name) next.name = name[1];
  if (!next.service && /\b(lock(?:ed)? out|lost key|broken key)\b/.test(lower)) next.service = 'Lockout or key assistance';
  if (!next.service && /\b(cut|duplicate|spare)\b/.test(lower)) next.service = 'Key cutting';
  if (!next.vehicleOrLock && /\b(car|vehicle|gate|door|house|padlock)\b/.test(lower)) {
    next.vehicleOrLock = /\b(car|vehicle)\b/.test(lower) ? 'Vehicle; make, model and year needed' : 'Lock type; details needed';
  }

  const area = tenant.serviceAreas.find(item => lower.includes(item.toLowerCase()));
  const statedLocation = message.match(/\b(?:at|in|near)\s+([a-z][a-z\s-]{1,35})/i);
  if (!next.location && (area || statedLocation)) next.location = area ?? statedLocation?.[1].trim() ?? '';

  if (/\b(child|pet|trapped|danger|injured|medical emergency)\b/.test(lower)) next.urgency = 'Emergency: call emergency services first';
  else if (next.service && next.location) next.urgency = 'Standard; confirm with the team';

  next.complete = Boolean(next.name && next.phone && next.service && next.vehicleOrLock && next.location);
  return next;
}

function localReply(mode: AssistantMode, tenant: AssistantTenantConfig, job: JobCard, text: string) {
  if (mode === 'handoff') {
    return 'Handoff prepared. This site is using local fallback, so no external message was sent. Please call the team to confirm the request.';
  }
  if (mode === 'lookup') {
    return `Catalogue lookup is unavailable while the assistant API is offline. Do not select or quote a key until the blade and programming requirements are checked with ${tenant.businessName}.`;
  }
  if (mode === 'faq') {
    return `${tenant.businessName} serves ${tenant.serviceAreas.join(', ') || 'its configured service areas'}. ${tenant.hours} Call ${tenant.contact.phone || 'the business'} for urgent assistance or details not listed here.`;
  }
  const next = updateLocalJob(job, text, tenant);
  const emergency = next.urgency.startsWith('Emergency');
  if (emergency) {
    return `If anyone is in immediate danger or trapped, call ${tenant.emergencyNumbers.join(' or ')} now. ${tenant.businessName} can help with locksmith service after emergency responders are contacted.`;
  }
  if (!next.service) return 'Tell me what happened and whether this is a vehicle, home, gate or business lock.';
  if (!next.location) return `Where are you located? ${tenant.businessName} currently lists ${tenant.serviceAreas.join(', ') || 'its configured service areas'} as service areas.`;
  if (!next.vehicleOrLock) return 'What vehicle make, model and year is it, or what type of lock needs attention?';
  if (!next.name || !next.phone) return 'Please share your name and the best callback number so the team can review the request.';
  return `I have recorded a ${next.service.toLowerCase()} request in ${next.location} for ${next.vehicleOrLock}. A team member must confirm details, availability and any quote before work begins.`;
}

function mergeJob(current: JobCard, incoming?: Partial<JobCard> | null): JobCard {
  if (!incoming) return current;
  const merged = { ...current };
  for (const key of ['name', 'phone', 'service', 'vehicleOrLock', 'location', 'urgency'] as const) {
    const value = incoming[key];
    if (typeof value === 'string' && value.trim()) merged[key] = value.trim();
  }
  merged.complete = Boolean(incoming.complete ?? (merged.name && merged.phone && merged.service && merged.vehicleOrLock && merged.location));
  return merged;
}

export function AssistantWidget({ tenant }: { tenant: AssistantTenantConfig }) {
  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState<AssistantMode>(tenant.allowedModes.includes('intake') ? 'intake' : tenant.allowedModes[0] ?? 'faq');
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [job, setJob] = useState<JobCard>(emptyJob);
  const [message, setMessage] = useState('');
  const [lookup, setLookup] = useState<LookupInput>({ make: '', model: '', year: '' });
  const [busy, setBusy] = useState(false);
  const [transport, setTransport] = useState('API not checked');
  const [traceId, setTraceId] = useState('');
  const [lookupResult, setLookupResult] = useState<LookupResult | null>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;
    inputRef.current?.focus();
    return () => triggerRef.current?.focus();
  }, [open]);

  async function send(text: string, selectedMode: AssistantMode, lookupInput?: LookupInput) {
    if (busy) return;
    const trimmed = text.trim();
    const userMessage = trimmed || (selectedMode === 'lookup' ? `Find a key for ${lookupInput?.year} ${lookupInput?.make} ${lookupInput?.model}` : '');
    if (!userMessage) return;
    const nextMessages = [...messages, { role: 'user' as const, text: userMessage }];
    setMessages(nextMessages);
    setMessage('');
    setBusy(true);
    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 12000);

    try {
      const response = await fetch('/api/assistant/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          client_id: tenant.clientId,
          tenant_slug: tenant.tenantSlug,
          mode: selectedMode,
          message: userMessage,
          history: messages.slice(-8),
          job,
          lookup: lookupInput
        }),
        signal: controller.signal
      });
      if (!response.ok) throw new Error(`Assistant API returned HTTP ${response.status}`);
      const result: unknown = await response.json();
      if (!isApiReply(result)) throw new Error('Assistant API response did not match the expected contract');
      setTransport(
        result.transport === 'configured'
          ? 'API · configured'
          : result.transport === 'deterministic_fallback'
            ? 'API · deterministic fallback'
            : 'API · unknown transport'
      );
      setTraceId(result.trace_id ?? '');
      if (selectedMode === 'lookup') setLookupResult(result.lookup ?? null);
      if (selectedMode === 'intake' && result.job) setJob(current => mergeJob(current, result.job));
      setMessages([...nextMessages, { role: 'assistant', text: result.reply }]);
    } catch {
      setTransport('Local fallback · request failed');
      setTraceId('');
      if (selectedMode === 'intake') {
        const nextJob = updateLocalJob(job, userMessage, tenant);
        setJob(nextJob);
        setMessages([...nextMessages, { role: 'assistant', text: localReply(selectedMode, tenant, nextJob, userMessage) }]);
      } else {
        if (selectedMode === 'lookup') {
          setLookupResult({
            confidence: 'not checked',
            caution: 'The backend catalogue could not be reached. Verify the blade and programming with a technician before quoting.',
            source: 'not queried'
          });
        }
        setMessages([...nextMessages, { role: 'assistant', text: localReply(selectedMode, tenant, job, userMessage) }]);
      }
    } finally {
      window.clearTimeout(timeoutId);
      setBusy(false);
    }
  }

  function submitMessage(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void send(message, mode);
  }

  function onPanelKeyDown(event: KeyboardEvent<HTMLElement>) {
    if (event.key === 'Escape') {
      event.preventDefault();
      setOpen(false);
      return;
    }
    if (event.key !== 'Tab' || !panelRef.current) return;
    const focusable = panelRef.current.querySelectorAll<HTMLElement>('button:not(:disabled), input:not(:disabled), [href], [tabindex]:not([tabindex="-1"])');
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last?.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first?.focus();
    }
  }

  const visibleModes = tenant.allowedModes.filter((item): item is Exclude<AssistantMode, 'handoff'> => item !== 'handoff');
  const missingFields = [
    ['name', 'Name'], ['phone', 'Callback number'], ['service', 'Service'], ['vehicleOrLock', 'Vehicle or lock'], ['location', 'Location']
  ] as const;
  const missing = missingFields.filter(([key]) => !job[key]);

  return <div className="sa-assistant" style={{ '--assistant-accent': tenant.theme.accent, '--assistant-accent-contrast': tenant.theme.accentContrast, '--assistant-surface': tenant.theme.surface } as AssistantStyle}>
    <button ref={triggerRef} className="sa-assistant-launcher" type="button" aria-expanded={open} aria-controls="sa-assistant-panel" onClick={() => setOpen(value => !value)}>
      {open ? <DismissRegular aria-hidden="true" /> : <ChatRegular aria-hidden="true" />}
      <span>{open ? 'Close assistant' : `Ask ${tenant.businessName}`}</span>
    </button>
    {open && <section ref={panelRef} id="sa-assistant-panel" className="sa-assistant-panel" role="dialog" aria-modal="true" aria-labelledby="sa-assistant-title" onKeyDown={onPanelKeyDown}>
      <header className="sa-assistant-header">
        <div><span className="sa-assistant-kicker">CUSTOMER ASSISTANT</span><h2 id="sa-assistant-title">{tenant.businessName}</h2><p>Structured service intake · human confirmation required</p></div>
        <button type="button" className="sa-assistant-close" onClick={() => setOpen(false)} aria-label="Close assistant"><DismissRegular /></button>
      </header>
      <div className="sa-assistant-status" role="status"><span className="sa-status-dot" />{transport}{traceId && <code>TRACE {traceId}</code>}</div>
      <nav className="sa-assistant-tabs" aria-label="Assistant modes">
        {visibleModes.map(item => <button key={item} type="button" aria-pressed={mode === item} onClick={() => setMode(item)}>{modeLabels[item]}</button>)}
      </nav>
      {mode === 'lookup' && <form className="sa-lookup-form" onSubmit={event => { event.preventDefault(); void send('', 'lookup', lookup); }}>
        <label>Make<input value={lookup.make} onChange={event => setLookup(value => ({ ...value, make: event.target.value }))} required /></label>
        <label>Model<input value={lookup.model} onChange={event => setLookup(value => ({ ...value, model: event.target.value }))} required /></label>
        <label>Year<input inputMode="numeric" value={lookup.year} onChange={event => setLookup(value => ({ ...value, year: event.target.value }))} /></label>
        <button type="submit" disabled={busy}>Check catalogue</button>
        <p>Catalogue-first matching only. Confirm blade profile and programming requirements before quoting.</p>
      </form>}
      {mode === 'lookup' && lookupResult && <dl className="sa-lookup-result" aria-label="Key lookup evidence">
        {lookupResult.keyType && <div><dt>Candidate</dt><dd>{lookupResult.keyType}</dd></div>}
        {lookupResult.blade && <div><dt>Blade</dt><dd>{lookupResult.blade}</dd></div>}
        {lookupResult.programming && <div><dt>Programming</dt><dd>{lookupResult.programming}</dd></div>}
        <div><dt>Confidence</dt><dd>{lookupResult.confidence}</dd></div>
        <div><dt>Source</dt><dd>{lookupResult.source}</dd></div>
        <div className="sa-lookup-caution"><dt>Caution</dt><dd>{lookupResult.caution}</dd></div>
      </dl>}
      <div className="sa-assistant-conversation" aria-live="polite">
        {messages.length === 0 && <p className="sa-assistant-greeting">Tell us what happened. Share only the details needed for service; a person confirms availability and any quote.</p>}
        {messages.map((item, index) => <p className={`sa-assistant-message is-${item.role}`} key={`${index}-${item.role}`}>{item.text}</p>)}
        {busy && <p className="sa-assistant-message is-assistant">Checking the service endpoint…</p>}
      </div>
      {mode === 'intake' && <section className="sa-job-card" aria-label="Structured job intake">
        <div className="sa-job-card-heading"><strong>Request record</strong><span>{job.complete ? 'READY FOR REVIEW' : 'INCOMPLETE'}</span></div>
        <dl>{missingFields.map(([key, label]) => <div key={key}><dt>{label}</dt><dd>{job[key] || <span>Missing</span>}</dd></div>)}</dl>
        {missing.length > 0 && <p className="sa-validation">{missing.length} required detail{missing.length === 1 ? '' : 's'} still needed for a handoff.</p>}
        {job.complete && tenant.allowedModes.includes('handoff') && <button className="sa-handoff-button" type="button" disabled={busy} onClick={() => void send('Request human review of this service record.', 'handoff')}>Prepare human handoff</button>}
      </section>}
      <div className="sa-assistant-emergency">
        <strong>Immediate danger?</strong> Contact emergency services first: {tenant.emergencyNumbers.map((number, index) => <span key={number}>{index > 0 && ' or '}<a href={`tel:${number}`}>{number}</a></span>)}.
      </div>
      <form className="sa-assistant-compose" onSubmit={submitMessage}>
        <label className="sr-only" htmlFor="sa-assistant-input">{mode === 'faq' ? 'Ask a question' : 'Describe what you need'}</label>
        <input ref={inputRef} id="sa-assistant-input" value={message} onChange={event => setMessage(event.target.value)} maxLength={1000} placeholder={mode === 'faq' ? 'Ask about services or hours' : 'Describe what you need'} disabled={busy} />
        <button type="submit" aria-label="Send message" disabled={busy || !message.trim()}><SendRegular /></button>
      </form>
      <footer className="sa-assistant-footer">
        <span>{tenant.hours}</span>
        {tenant.contact.phone && <a href={tenant.contact.tel}><CallRegular aria-hidden="true" />{tenant.contact.phone}</a>}
      </footer>
    </section>}
  </div>;
}
