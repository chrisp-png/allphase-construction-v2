import map from '../data/consolidatedRedirects.json';

/** PR-293: pages consolidated by 301. Use for dynamic links so nothing links into a redirect. */
const M = map as Record<string, string>;
export function consolidated(href: string): string {
  return M[href.replace(/\/$/, '')] || href;
}
export function inspectionHref(slug: string): string {
  return consolidated(`/roof-inspection/${slug}`);
}
