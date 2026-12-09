import { Link } from 'react-router-dom';
import { MapPin } from 'lucide-react';
import proof from '../data/coreProof.json';

/**
 * PR-289: "Recent jobs" + real Google review excerpts on the 8 core pages.
 * Data lives in src/data/coreProof.json, which prerender-static.mjs also reads
 * so the static HTML carries the same block. Real projects only; no prices,
 * squares, addresses or homeowner names. Reviews are word for word.
 * No phone number in this block.
 */
type Job = { photo: string; alt: string; city: string; type: string; scope: string; link?: string };
type Review = { who: string; city: string; quote: string };
type PageCfg = { jobsHeading: string; jobs: string[]; reviews: string[]; cityHeading?: string; cities?: [string, string][] };

const JOBS = proof.jobs as Record<string, Job>;
const REVIEWS = proof.reviews as Record<string, Review>;
const PAGES = proof.pages as unknown as Record<string, PageCfg>;

export default function CoreProofStrip({ page }: { page: string }) {
  const cfg = PAGES[page];
  if (!cfg) return null;
  const jobs = cfg.jobs.map((k) => JOBS[k]).filter(Boolean);
  const reviews = cfg.reviews.map((k) => REVIEWS[k]).filter(Boolean);
  const cols = jobs.length === 4 ? 'md:grid-cols-2 lg:grid-cols-4' : 'md:grid-cols-3';
  return (
    <section className="bg-zinc-950 border-y border-zinc-800 py-14" data-marker="core-proof">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-8">{cfg.jobsHeading}</h2>
        <div className={`grid gap-6 ${cols}`}>
          {jobs.map((j) => (
            <figure key={j.photo + j.type} className="bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden flex flex-col">
              <img src={j.photo} alt={j.alt} loading="lazy" decoding="async" width={800} height={600} className="w-full h-48 object-cover" />
              <figcaption className="p-5 flex-1 flex flex-col">
                <p className="flex items-center gap-1 text-sm text-red-400 font-semibold mb-1">
                  <MapPin className="w-4 h-4" aria-hidden="true" /> {j.city}
                </p>
                <p className="text-white font-bold mb-2">{j.type}</p>
                <p className="text-zinc-300 text-sm leading-relaxed flex-1">{j.scope}</p>
                {j.link && (
                  <Link to={j.link} className="mt-3 text-sm text-red-400 underline hover:text-red-300">Read about this job</Link>
                )}
              </figcaption>
            </figure>
          ))}
        </div>

        <h2 className="text-2xl md:text-3xl font-bold text-white mt-14 mb-6">What homeowners said on Google</h2>
        <div className="grid gap-6 md:grid-cols-3">
          {reviews.map((r) => (
            <blockquote key={r.who} className="bg-zinc-900 border border-zinc-800 rounded-xl p-6">
              <p className="text-zinc-200 leading-relaxed mb-4">"{r.quote}"</p>
              <footer className="text-sm text-zinc-400">{r.who}, {r.city} · Google review</footer>
            </blockquote>
          ))}
        </div>
        <p className="mt-6 text-sm text-zinc-400">
          Excerpts from our Google Business Profile. <Link to="/reviews" className="text-red-400 underline hover:text-red-300">Read more reviews</Link>
        </p>

        {cfg.cities && cfg.cities.length > 0 && (
          <div className="mt-12">
            <h2 className="text-2xl font-bold text-white mb-4">{cfg.cityHeading}</h2>
            <ul className="flex flex-wrap gap-3">
              {cfg.cities.map(([to, name]) => (
                <li key={to}>
                  <Link to={to} className="inline-block bg-zinc-900 border border-zinc-700 rounded-lg px-4 py-2 text-zinc-200 hover:border-red-500 hover:text-white">{name}</Link>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}
