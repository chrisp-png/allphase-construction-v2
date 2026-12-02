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
 * (OpenAI dedupes on pixel ID + event name + event_id). Retries after a failed
 * submit reuse the same ID.
 */
type Oaiq = (...args: unknown[]) => void;

/** Payload field that carries the event_id to Formspree. */
export const OPENAI_EVENT_ID_FIELD = 'openai_event_id';

// Double-fire guard: one measure call per event_id per page view, whatever
// React re-renders or retries do.
const fired = new Set<string>();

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
    if (!eventId || fired.has(eventId)) return false;
    const oaiq = (window as unknown as { oaiq?: Oaiq }).oaiq;
    if (typeof oaiq !== 'function') return false;
    fired.add(eventId);
    oaiq('measure', 'lead_created', { type: 'customer_action' }, { event_id: eventId });
    return true;
  } catch {
    return false;
  }
}
