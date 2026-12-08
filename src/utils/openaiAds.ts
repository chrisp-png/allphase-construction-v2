/**
 * OpenAI Ads (ChatGPT Ads) conversion: "Roof Replacement LP Form" (PR-275).
 *
 * Pixel XqZcNy5CX5E9W9hmJR5H2h is loaded in index.html on window.load, next
 * to gtag / CallRail / Meta. Until the SDK arrives, window.oaiq is the queue
 * stub from the official snippet, so calls made early are queued, not lost.
 *
 * Fires `lead_created` ONLY after a confirmed 2xx from Formspree on the
 * /lp/roof-replacement form (mzdpvrre). No amount and no currency on purpose:
 * we are not attaching a value yet.
 *
 * event_id is a UUID made once per form fill. It is sent on the Formspree
 * payload as `openai_event_id`, so a later server-side send can deduplicate
 * (OpenAI dedupes on pixel ID + event name + event_id). Retries after a FAILED
 * submit reuse the same ID; after a SUCCESSFUL submit the page clears it, so
 * a second genuine lead always gets a new ID (PR-276).
 *
 * Note (PR-276): the OpenAI SDK itself re-sends a still-pending event when the
 * page is hidden/unloaded (a beacon on visibilitychange and on pagehide).
 * Every copy carries the same event_id, which OpenAI deduplicates.
 */
type Oaiq = (...args: unknown[]) => void;

/** Payload field that carries the event_id to Formspree. */
export const OPENAI_EVENT_ID_FIELD = 'openai_event_id';

// Double-fire guard, keyed on event_id and set synchronously BEFORE the
// measure call (PR-276). The in-memory set covers re-renders and retries; the
// sessionStorage copy also covers a remount or a back/forward restore in the
// same tab.
const fired = new Set<string>();
const FIRED_KEY = 'apc_oaiq_fired';

function alreadyFired(id: string): boolean {
  if (fired.has(id)) return true;
  try {
    const list = JSON.parse(window.sessionStorage.getItem(FIRED_KEY) || '[]') as string[];
    return Array.isArray(list) && list.includes(id);
  } catch {
    return false;
  }
}

function markFired(id: string): void {
  fired.add(id);
  try {
    const list = JSON.parse(window.sessionStorage.getItem(FIRED_KEY) || '[]') as string[];
    const next = (Array.isArray(list) ? list : []).concat(id).slice(-20);
    window.sessionStorage.setItem(FIRED_KEY, JSON.stringify(next));
  } catch {
    /* in-memory guard still applies */
  }
}

export function newOpenAiEventId(): string {
  try {
    if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') return crypto.randomUUID();
  } catch {
    /* fall through */
  }
  // RFC 4122 v4 fallback for older browsers.
  const b = new Uint8Array(16);
  try {
    crypto.getRandomValues(b);
  } catch {
    for (let i = 0; i < 16; i++) b[i] = Math.floor(Math.random() * 256);
  }
  b[6] = (b[6] & 0x0f) | 0x40;
  b[8] = (b[8] & 0x3f) | 0x80;
  const h = Array.from(b, (x) => x.toString(16).padStart(2, '0')).join('');
  return `${h.slice(0, 8)}-${h.slice(8, 12)}-${h.slice(12, 16)}-${h.slice(16, 20)}-${h.slice(20)}`;
}

/**
 * Report one lead to OpenAI Ads. Returns true if a measure call was made.
 * Never throws: tracking must never block a lead or its redirect.
 */
export function trackOpenAiLead(eventId: string): boolean {
  try {
    if (!eventId || alreadyFired(eventId)) return false;
    const oaiq = (window as unknown as { oaiq?: Oaiq }).oaiq;
    if (typeof oaiq !== 'function') return false;
    markFired(eventId);
    oaiq('measure', 'lead_created', { type: 'customer_action' }, { event_id: eventId });
    return true;
  } catch {
    return false;
  }
}

// ---------------------------------------------------------------------------
// PR-277: the OTHER main-site forms (everything except /lp/roof-replacement)
// report a custom event so the "Roof Replacement LP Form" conversion keeps
// meaning the LP form only.
// PR-285: the custom event name now identifies the exact form, e.g.
// "lead_lp-chatgpt-roof-replacement", "lead_contact-page", "lead_hero-roof-inspection",
// "lead_roof-repair-boca-raton" — so Ads Manager shows where each lead came
// from (the pixel also records the page URL). Names follow OpenAI's rules:
// 1–64 chars, letters/numbers/underscores/dashes, start and end alphanumeric.
//
// How the event_id gets onto both the Formspree payload and the event without
// touching every form: appendClickIds() (run by every form just before it
// posts) calls stageOpenAiEventId(fd), which adds `openai_event_id` to the
// payload and remembers it. trackLeadConversion() (run by every form only on a
// confirmed 2xx) calls trackOpenAiOtherForm(formId), which sends the event with
// that ID and clears it, so the next lead gets a new ID. A failed submit keeps
// the staged ID, so its retry reuses it.
// ---------------------------------------------------------------------------
/** Fallback name if a form id can't be turned into a valid event name. */
export const OPENAI_OTHER_FORM_EVENT = 'other_website_form';

/** Exact, per-form custom event name, e.g. "lead_lp-chatgpt-roof-replacement". */
export function openAiEventNameForForm(formId: string): string {
  const slug = String(formId || '')
    .toLowerCase()
    .replace(/[^a-z0-9_-]+/g, '-')
    .replace(/^[-_]+|[-_]+$/g, '');
  if (!slug) return OPENAI_OTHER_FORM_EVENT;
  return `lead_${slug}`.slice(0, 64).replace(/[-_]+$/g, '');
}
/** Form IDs that report their own OpenAI event and must not send this one. */
const OWN_EVENT_FORMS = new Set(['lp-roof-replacement']);
let stagedEventId = '';

/** Put an event_id on an outgoing lead payload (reusing one the page set). */
export function stageOpenAiEventId(fd: FormData): void {
  try {
    const existing = fd.get(OPENAI_EVENT_ID_FIELD);
    if (typeof existing === 'string' && existing) {
      stagedEventId = existing;
      return;
    }
    if (!stagedEventId) stagedEventId = newOpenAiEventId();
    fd.append(OPENAI_EVENT_ID_FIELD, stagedEventId);
  } catch {
    /* never block a lead */
  }
}

/**
 * Report a confirmed lead from any form other than the LP form. Returns true
 * if a measure call was made. Same synchronous, event_id-keyed guard as
 * trackOpenAiLead. Never throws.
 */
export function trackOpenAiOtherForm(formId: string): boolean {
  const eventId = stagedEventId;
  stagedEventId = ''; // this lead is done; the next one gets a new ID
  try {
    if (OWN_EVENT_FORMS.has(formId)) return false;
    if (!eventId || alreadyFired(eventId)) return false;
    const oaiq = (window as unknown as { oaiq?: Oaiq }).oaiq;
    if (typeof oaiq !== 'function') return false;
    markFired(eventId);
    oaiq('measure', 'custom', { type: 'custom' }, { event_id: eventId, custom_event_name: openAiEventNameForForm(formId) });
    return true;
  } catch {
    return false;
  }
}
