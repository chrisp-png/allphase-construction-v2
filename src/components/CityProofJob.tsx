import { Link } from 'react-router-dom';
import { CheckCircle2, MapPin } from 'lucide-react';

/**
 * PR-279: one real, finished job per city page, plus one or two local
 * specifics. Job facts are written ONLY as supplied from CompanyCam (Dec 3,
 * 2026). No homeowner names, street names or house numbers, in text or photos.
 * No phone number in this block.
 */
export interface CityProofJobProps {
  heading: string;
  photo: string;
  alt: string;
  caption: string;
  facts: Array<[string, string]>;
  localNotes: string[];
  link?: { to: string; label: string };
}

export default function CityProofJob({ heading, photo, alt, caption, facts, localNotes, link }: CityProofJobProps) {
  return (
    <section className="bg-zinc-950 border-y border-zinc-800 py-14" data-marker="city-proof-job">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-8">{heading}</h2>
        <div className="grid lg:grid-cols-2 gap-8 items-start">
          <figure>
            <img
              src={photo}
              alt={alt}
              loading="lazy"
              decoding="async"
              className="w-full h-auto rounded-xl border border-zinc-800 shadow-2xl"
            />
            <figcaption className="text-sm text-zinc-400 mt-3">{caption}</figcaption>
          </figure>
          <div>
            <dl className="space-y-4 mb-8">
              {facts.map(([k, v]) => (
                <div key={k} className="pl-8">
                  {/* PR-323: dt/dd sit directly in this div so the <dl> is valid; the icon lives inside the <dt>. */}
                  <dt className="relative text-sm uppercase tracking-wide text-zinc-400">
                    <CheckCircle2 className="absolute -left-8 top-0 w-5 h-5 text-red-500" aria-hidden="true" />
                    {k}
                  </dt>
                  <dd className="text-lg text-zinc-100">{v}</dd>
                </div>
              ))}
            </dl>
            <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6">
              <p className="flex items-center gap-2 text-white font-bold mb-3">
                <MapPin className="w-5 h-5 text-red-500" aria-hidden="true" /> What's different about roofing here
              </p>
              <ul className="space-y-2 text-zinc-300 leading-relaxed list-disc pl-5">
                {localNotes.map((n) => <li key={n}>{n}</li>)}
              </ul>
            </div>
            {link && (
              <p className="mt-6">
                <Link to={link.to} className="text-red-400 underline hover:text-red-300 font-semibold">{link.label}</Link>
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
