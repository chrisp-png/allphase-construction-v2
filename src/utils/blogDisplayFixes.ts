/**
 * PR-271: display-time fixes for blog posts whose body lives in Supabase
 * (the repo-side edits in PR-266 never reached those rows).
 *
 * 1. PVC first: customer-facing "TPO, PVC" / "TPO/PVC" / "TPO and PVC" /
 *    "TPO or PVC" / "TPO & PVC" -> PVC first. Sentences that compare the two
 *    (vs, versus, difference, compare, which, better) are left alone.
 * 2. Hidden slugs: posts whose URL is 301-redirected away in public/_redirects
 *    must not be listed anywhere (the index was linking to a dead address).
 *
 * Head tags (meta title/description) are NOT touched here, so meta parity is
 * unaffected.
 */
export const HIDDEN_BLOG_SLUGS = new Set<string>([
  'top-roofers-in-broward-and-palm-beach-counties',
]);

const PAIR = /\bTPO(, | and | or | & | &amp; |\/)PVC\b/g;
const COMPARISON = /\bvs\b|versus|difference|compar|\bwhich\b|better/i;

export function pvcFirst(text: string | null | undefined): string {
  if (!text) return text || '';
  if (!PAIR.test(text)) return text;
  PAIR.lastIndex = 0;
  // Work sentence by sentence so comparison sentences keep their order.
  return text.replace(/[^.!?\n]+[.!?]?/g, (sentence) =>
    COMPARISON.test(sentence) ? sentence : sentence.replace(PAIR, (_m, sep) => `PVC${sep}TPO`),
  );
}
