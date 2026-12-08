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

// List-style pairs ("TPO, PVC", "TPO/PVC") are always swapped. Paired words
// ("TPO and PVC", "TPO or PVC", "TPO & PVC") are swapped only outside
// comparison sentences, so "the difference between TPO and PVC" stays put.
const LIST = /\bTPO(, |\/)PVC\b/g;
const PAIR = /\bTPO( and | or | & | &amp; )PVC\b/g;
const COMPARISON = /\bvs\b|versus|difference|compar|\bwhich\b|better/i;

// PR-280: founding year is December 2005. Two Supabase posts (database text,
// not editable from the repo) say "serving Broward and Palm Beach County since
// 2006"; correct that exact phrase at display time. Runs on every field that
// goes through pvcFirst (title, content, excerpt, meta title/description).
const FOUNDING = /(serving Broward and Palm Beach Count(?:y|ies) since )2006\b/g;

// PR-282: /blog/certified-vs-licensed-roofer-florida (database text) lists
// "GAF Master Elite® Contractor (Top 3% nationwide)" and "25+ years serving…"
// among OUR credentials. Both are false: remove the Master Elite line and
// state the real founding date. (General descriptions of what GAF Master Elite
// is, elsewhere in that post, are not claims about us and stay.)
const MASTER_ELITE_CREDENTIAL = /^[ \t]*[-*][ \t]*\*\*GAF Master Elite®? Contractor\*\*[ \t]*\(Top 3% nationwide\)[ \t]*\r?\n/gm;
const TENURE_25 = /\*\*25\+ years\*\* serving Broward and Palm Beach Counties/g;

export function pvcFirst(text: string | null | undefined): string {
  if (!text) return text || '';
  let out = text
    .replace(MASTER_ELITE_CREDENTIAL, '')
    .replace(TENURE_25, '**Founded December 2005**, serving Broward and Palm Beach Counties')
    .replace(/\bFlat\/TPO\b/g, 'Flat roofing (PVC and TPO)') // PR-282: never "flat/TPO"
    .replace(FOUNDING, '$12005')
    .replace(LIST, (_m, sep) => `PVC${sep}TPO`);
  if (!/\bTPO( and | or | & | &amp; )PVC\b/.test(out)) return out;
  // Work sentence by sentence so comparison sentences keep their order.
  out = out.replace(/[^.!?\n]+[.!?]?/g, (sentence) =>
    COMPARISON.test(sentence) ? sentence : sentence.replace(PAIR, (_m, sep) => `PVC${sep}TPO`),
  );
  return out;
}
