import { Link } from 'react-router-dom';
import stories from '../data/localRepairStories.json';

/**
 * PR-303: a real, recent repair from the city, shown below the hero and form
 * on the city roof-repair pages. Facts come from the job's CompanyCam photos
 * (no customer names, street names, house numbers or faces).
 * Content lives in src/data/localRepairStories.json, keyed by story id.
 */
type Photo = { src: string; alt: string; caption: string; w: number; h: number };
type Story = { city: string; heading: string; paragraphs: string[]; photos: Photo[]; link?: string };

const STORIES = stories as unknown as Record<string, Story>;

export default function LocalRepairStory({ story }: { story: string }) {
  const s = STORIES[story];
  if (!s) return null;
  return (
    <section className="py-16 bg-black" aria-labelledby={`repair-story-${story}`}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-sm font-semibold uppercase tracking-wide text-red-500 mb-2">Recent work in {s.city}</p>
        <h2 id={`repair-story-${story}`} className="text-3xl md:text-4xl font-bold text-white mb-6">{s.heading}</h2>
        <div className="grid lg:grid-cols-5 gap-8 items-start">
          <div className="lg:col-span-2 space-y-4 text-lg text-zinc-300 leading-relaxed">
            {s.paragraphs.map((p, i) => <p key={i}>{p}</p>)}
            {s.link && (
              <p className="text-base">
                <Link to={s.link} className="text-red-400 underline hover:text-red-300">Read the full story of this job</Link>
              </p>
            )}
            <p className="text-base text-zinc-400">
              Every repair starts with finding the real source. <a href="#contact" className="text-red-400 underline hover:text-red-300">Request a free roof inspection</a> and you get photos of what we find.
            </p>
          </div>
          <div className="lg:col-span-3 grid sm:grid-cols-2 gap-4">
            {s.photos.map((ph) => (
              <figure key={ph.src} className="m-0">
                <a href={ph.src} target="_blank" rel="noopener" title="Open the full-size photo" className="block">
                  <img
                    src={ph.src}
                    alt={ph.alt}
                    width={ph.w}
                    height={ph.h}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-auto max-h-[440px] object-contain bg-zinc-900 rounded-lg border border-zinc-800"
                  />
                </a>
                <figcaption className="text-sm text-zinc-400 mt-2">{ph.caption}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
