import { Link, useLocation } from 'react-router-dom';
import rulesData from '../data/coreTopicLinks.json';

/**
 * PR-291: internal links up to the 8 core pages.
 * - <BlogCoreLinks text=…>: "Related guides" line built from the topics a post mentions
 *   (rules in src/data/coreTopicLinks.json, mirrored in prerender-static.mjs).
 * - <CityCoreLinks />: one natural paragraph on city and city-service pages
 *   (/locations/<city>, /roof-inspection/<city>, /roof-repair/<city>,
 *   /roof-replacement-cost-<city>). Renders nothing anywhere else.
 * No phone numbers and no form code in here.
 */
type Rule = { href: string; anchor: string; pattern: string };
const RULES = rulesData.rules as Rule[];
const linkCls = 'text-red-500 underline hover:text-red-400';

export function pickCoreTopicLinks(text: string, self = ''): Rule[] {
  const t = text.replace(/<[^>]+>/g, ' ').toLowerCase();
  return RULES.filter((r) => r.href !== self && new RegExp(r.pattern, 'i').test(t)).slice(0, rulesData.max);
}

export function BlogCoreLinks({ text, self }: { text: string; self?: string }) {
  const picks = pickCoreTopicLinks(text, self);
  if (!picks.length) return null;
  return (
    <p className="mt-8 text-gray-700 leading-relaxed" data-marker="core-topic-links">
      <strong>Related guides:</strong>{' '}
      {picks.map((r, i) => (
        <span key={r.href}>
          <Link to={r.href} className={linkCls}>{r.anchor}</Link>
          {i < picks.length - 1 ? ' · ' : '.'}
        </span>
      ))}{' '}
      <Link to="/roof-cost-calculator" className={linkCls}>See your price range in 60 seconds</Link>.
    </p>
  );
}

const SPECIAL: Record<string, string> = {
  'lauderdale-by-the-sea': 'Lauderdale-by-the-Sea',
  'palm-beach-county-unincorporated': 'unincorporated Palm Beach County',
};
function cityName(slug: string) {
  return SPECIAL[slug] || slug.split('-').map((w) => (w.length > 2 || w === 'by' ? w[0].toUpperCase() + w.slice(1) : w)).join(' ');
}

function L({ to, self, children }: { to: string; self: string; children: string }) {
  return to === self ? <>{children}</> : <Link to={to} className={linkCls}>{children}</Link>;
}

export function CityCoreLinks() {
  const { pathname } = useLocation();
  const p = pathname.replace(/\/+$/, '');
  const m = p.match(/^\/(locations|roof-inspection|roof-repair)\/([a-z0-9-]+)$/) || p.match(/^\/(roof-replacement-cost)-([a-z0-9-]+)$/);
  if (!m || m[2] === 'florida' || m[2] === 'service-areas' || m[2] === 'service-area') return null;
  const kind = m[1];
  const city = cityName(m[2]);
  return (
    <section className="bg-zinc-950 border-t border-zinc-800 py-10" data-marker="core-topic-links">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-zinc-300 leading-relaxed">
        <h2 className="text-2xl font-bold text-white mb-3">Roofing guides for {city} homeowners</h2>
        {kind === 'roof-inspection' && (
          <p className="mb-3">This page covers what's specific to {city}. For the full checklist, see our <L to="/roof-inspection" self={p}>21-point roof inspection</L> guide.</p>
        )}
        {kind === 'roof-repair' && (
          <p className="mb-3">This page covers what's specific to {city}. For how we diagnose and price repairs, see <L to="/roof-repair" self={p}>roof repair in Broward and Palm Beach</L>.</p>
        )}
        <p>
          Planning a new roof? Start with <L to="/roof-replacement" self={p}>roof replacement in Broward and Palm Beach</L>,{' '}
          <L to="/roof-replacement-cost-florida" self={p}>what a new roof costs in Florida</L>, and our guides to{' '}
          <L to="/tile-roofing" self={p}>tile roofing</L> and <L to="/metal-roofing" self={p}>metal roofing</L>. Before you hire anyone,{' '}
          <L to="/licensed-roofing-contractor" self={p}>check that your roofer is a licensed roofing contractor</L>.
          {kind !== 'roof-inspection' && <> Every job starts with a <L to="/roof-inspection" self={p}>free roof inspection</L></>}
          {kind === 'roof-inspection' && <> If the inspection finds a problem, see <L to="/roof-repair" self={p}>roof repair</L></>}
          {' '}from <L to="/locations/deerfield-beach" self={p}>our Deerfield Beach headquarters</L>.
        </p>
      </div>
    </section>
  );
}
