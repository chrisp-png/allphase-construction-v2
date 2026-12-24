import { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Phone, Star, CheckCircle2, Wrench, Home, ClipboardCheck } from 'lucide-react';
import { appendClickIds } from '../utils/clickId';
import { trackLeadConversion, extractLeadUserData } from '../utils/leadConversion';

import FormPrivacyNote from '../components/FormPrivacyNote';
/**
 * PR-298: /lp/roof-help, the test page for the Non-Brand Core PMax landing-page
 * test (starts Jan 5, 2027; GLSA chat runs it, homepage is the control).
 * PMax traffic is mixed repair + replacement intent, so this page serves both:
 * "Repair or replace?" up top, call + short form above the fold, real jobs and
 * Google reviews, 2026 price ranges. Chris (Dec 9 2026): a repair lead counts
 * as a win, same as a replacement lead.
 *
 * Same LP rules as /lp/roof-replacement and /lp/chatgpt-roof-replacement:
 * - noindex (Helmet + prerender NOINDEX_PATHS), self-canonical, out of the
 *   sitemap, no internal links from the public site, slim /lp/ chrome.
 * - Phone is the paid-traffic number (754) 258-6135 (CallRail swap target).
 *   Never 227-5605.
 * - Form posts to the same Formspree form (mzdpvrre) as the other LPs, with a
 *   "need" field and subject so the desk sees repair vs replacement;
 *   conversion fires once on a confirmed 2xx via trackLeadConversion (Google
 *   "Get Your Estimate Form" + Meta + OpenAI "lead_lp-roof-help");
 *   appendClickIds carries gclid/utm.
 * - Prices are the 2026 ranges Chris supplied (PR-297). Jobs and reviews real.
 */

const FORMSPREE_ENDPOINT = 'https://formspree.io/f/mzdpvrre';
const FORM_ID = 'lp-roof-help';

const PRICE_ROWS: Array<[string, string, string]> = [
  ['Architectural shingle', '$6.50 – $11', '$13,000 – $22,000'],
  ['Concrete tile', '$12 – $19', '$24,000 – $38,000'],
  ['Clay tile', '$16 – $26', '$32,000 – $52,000'],
  ['Standing-seam metal', '$11 – $21', '$22,000 – $42,000'],
  ['Flat roof (PVC first, then TPO)', '$9 – $16', '$18,000 – $32,000'],
];

const PATHS = [
  { icon: Wrench, title: 'I have a leak or damage', text: 'Most leaks are repairs: cracked or slipped tiles, lifted shingles, worn pipe boots, failed flashing. We find the cause, show you photos and give you a written price before any work.' },
  { icon: Home, title: 'My roof is old or failing', text: 'If repairs no longer make sense, we price a full replacement in writing: tile, metal, shingle or flat, with permits, inspections and tear-off included.' },
  { icon: ClipboardCheck, title: 'Not sure which I need', text: 'That is what the free inspection is for. We check the roof and the attic and tell you honestly whether a repair will do the job.' },
];


const JOBS = [
  { photo: '/images/west-palm-clay-tile-repair-all-phase-usa.webp', alt: 'Clay tile roof repair in progress in West Palm Beach', city: 'West Palm Beach', title: 'Repair: clay tile leak and valley', text: 'The leak could not be traced from the attic, so we opened the roof at the suspect vent, replaced rotted decking, resealed the penetration and rebuilt the worn valley.' },
  { photo: '/images/tile-roof-repair-boca-raton-all-phase-usa.webp', alt: 'Flat concrete tile roof repair in Boca Raton', city: 'Boca Raton', title: 'Repair: leaks at roof penetrations', text: 'Tile lifted and stacked, the waterproofing reworked at each penetration, and the same tile set back down. No replacement needed.' },
  { photo: '/projects/coral-springs-standing-seam-metal-roof-replacement-all-phase-usa.webp', alt: 'Finished standing-seam metal roof on a single-story Coral Springs home', city: 'Coral Springs', title: 'Replacement: tile to standing-seam metal', text: 'Old tile and flat roof removed, soft deck sheets replaced, standing-seam metal on the slopes and white PVC on the flat section. Finished early November 2026.' },
];

// Real Google reviews (All Phase Construction USA profile), word for word.
const REVIEWS = [
  { quote: 'We did a repair on our tile roof in Parkland and had an amazing experience! Karl was very professional during the quote process', who: 'Kara-Jane W.', city: 'Parkland' },
  { quote: 'We live in Lake Worth Beach and our roof was old and started to leak. All Phase offered the best price for the highest rated materials and installation we recommend them to anyone.', who: 'John L.', city: 'Lake Worth Beach' },
  { quote: 'All Phase Roofing did an amazing job installing my new metal roof on my home in Coral Springs. … They provided on-site management through my entire project.', who: 'Craig B.', city: 'Coral Springs' },
];

export default function LpRoofHelpPage() {
  const [submitting, setSubmitting] = useState(false);
  const [need, setNeed] = useState('Not sure yet');

  useEffect(() => {
    document.title = 'Roof Repair or Replacement in Broward & Palm Beach | All Phase';
  }, []);

  // Back/forward-cache restore after a successful submit: re-enable the form.
  useEffect(() => {
    const onShow = (ev: PageTransitionEvent) => { if (ev.persisted) setSubmitting(false); };
    window.addEventListener('pageshow', onShow);
    return () => window.removeEventListener('pageshow', onShow);
  }, []);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (submitting) return;
    setSubmitting(true);
    try {
      const form = e.currentTarget;
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        body: appendClickIds(new FormData(form)),
        headers: { Accept: 'application/json' },
      });
      if (!response.ok) throw new Error('submit failed');
      trackLeadConversion(FORM_ID, extractLeadUserData(form));
      window.location.assign('/roof-calculator-thank-you.html');
    } catch {
      setSubmitting(false);
      alert('Something went wrong. Please try again — or call (754) 258-6135.');
    }
  };

  const input = 'w-full bg-black/50 border border-zinc-700 rounded-lg px-4 py-3 text-white placeholder-zinc-500 focus:border-red-600 focus:outline-none';

  return (
    <>
      <Helmet>
        <title>Roof Repair or Replacement in Broward &amp; Palm Beach | All Phase</title>
        <meta name="description" content="Leak, damage or an old roof? Free inspection, honest repair-or-replace answer and a written price. Dual-licensed roofer in Broward and Palm Beach, founded 2005." />
        <meta name="robots" content="noindex, follow" />
        <link rel="canonical" href="https://allphaseconstructionfl.com/lp/roof-help" />
      </Helmet>

      <div className="min-h-screen bg-[#09090b] text-white">
        <header className="fixed top-0 left-0 right-0 z-50 bg-black/90 backdrop-blur border-b border-zinc-800">
          <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between">
            <div>
              <p className="font-bold text-lg leading-tight">All Phase Construction USA</p>
              <p className="text-xs text-red-500 font-semibold">Dual-Licensed Roofing Contractor</p>
            </div>
            <a href="tel:754-258-6135" className="inline-flex items-center gap-2 bg-red-600 text-white px-4 sm:px-6 py-2.5 rounded-lg font-bold hover:bg-red-700 transition-all">
              <Phone className="w-5 h-5" /><span className="hidden sm:inline">(754) 258-6135</span><span className="sm:hidden">Call Now</span>
            </a>
          </div>
        </header>

        <section className="pt-28 pb-12 px-4 bg-gradient-to-b from-[#09090b] via-zinc-950 to-[#27272a]">
          <div className="max-w-5xl mx-auto grid lg:grid-cols-5 gap-10 items-start">
            <div className="lg:col-span-3">
              <h1 className="text-4xl md:text-5xl font-bold mb-4 leading-tight">Roof leak, damage or an old roof? Get an honest answer.</h1>
              <p className="text-xl text-zinc-300 leading-relaxed mb-5">Free inspection in Broward and Palm Beach. We tell you whether a repair will do the job or it&apos;s time to replace, and put the price in writing before any work.</p>
              <div className="inline-flex flex-wrap items-center gap-x-3 gap-y-1 bg-black/40 border border-red-600/30 rounded-full px-4 py-2 text-sm sm:text-base font-semibold mb-6">
                <span>Dual-licensed CCC-1331464 / CGC-1526236</span>
                <span className="text-red-400">·</span><span>Founded 2005</span>
                <span className="text-red-400">·</span>
                <span className="text-yellow-400 inline-flex items-center gap-1"><Star className="w-4 h-4 fill-yellow-400" /> 4.9 on Google (170 reviews)</span>
              </div>
              <div className="grid sm:grid-cols-3 gap-3">
                {PATHS.map(({ icon: Icon, title, text }) => (
                  <div key={title} className="bg-zinc-900/80 border border-zinc-800 rounded-xl p-4">
                    <Icon className="w-6 h-6 text-red-500 mb-2" aria-hidden="true" />
                    <p className="font-bold mb-1">{title}</p>
                    <p className="text-zinc-400 text-sm leading-relaxed">{text}</p>
                  </div>
                ))}
              </div>
            </div>

            <div id="inspection" className="lg:col-span-2 bg-zinc-900 border border-zinc-700 rounded-xl p-6 scroll-mt-24">
              <p className="text-white font-bold text-xl mb-1">Book your free inspection</p>
              <p className="text-zinc-400 text-sm mb-4">A live person answers every call, scheduling guaranteed within 24 hours.</p>
              <a href="tel:754-258-6135" className="w-full inline-flex items-center justify-center gap-2 bg-red-600 text-white py-4 rounded-lg text-lg font-bold hover:bg-red-700 transition-all mb-4">
                <Phone className="w-5 h-5" /> Call (754) 258-6135
              </a>
              <p className="text-center text-zinc-500 text-sm mb-4">or leave your number and we&apos;ll call you</p>
              <form onSubmit={handleSubmit} method="POST" className="space-y-3">
                <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" style={{ display: 'none' }} aria-hidden="true" />
                <input type="hidden" name="_subject" value={need === 'Roof repair' ? 'REPAIR LEAD — /lp/roof-help' : need === 'Roof replacement' ? 'REPLACEMENT LEAD — /lp/roof-help' : 'INSPECTION LEAD — /lp/roof-help'} />
                <input type="hidden" name="source" value="lp-roof-help" />
                <input type="hidden" name="state" value="FL" />
                <input type="hidden" name="service" value={need} />
                <select name="need" value={need} onChange={(e) => setNeed(e.target.value)} className={input} aria-label="What do you need?">
                  <option>Not sure yet</option>
                  <option>Roof repair</option>
                  <option>Roof replacement</option>
                </select>
                <input type="text" name="full_name" required placeholder="Full name *" className={input} />
                <input type="tel" name="phone" required placeholder="Phone *" className={input} />
                <input type="text" name="city" placeholder="City (optional)" className={input} />
                <button type="submit" disabled={submitting} className="w-full bg-white text-black py-3 rounded-lg font-bold hover:bg-zinc-200 transition-all disabled:opacity-60">
                  {submitting ? 'Sending…' : 'Request my free inspection'}
                </button>
                <FormPrivacyNote />
              </form>
              <p className="text-zinc-500 text-xs text-center mt-3">No spam, no pressure.</p>
            </div>
          </div>
        </section>

        <section className="py-12 px-4">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold mb-2">If it&apos;s a repair</h2>
            <p className="text-zinc-300 leading-relaxed mb-8">We trace the leak to its source (it&apos;s rarely right above the stain), photograph what we find and give you a written price before any work. If a repair will solve it, that&apos;s what we recommend.</p>
            <h2 className="text-2xl md:text-3xl font-bold mb-2">If it&apos;s time to replace: 2026 price ranges</h2>
            <p className="text-zinc-400 mb-5">Installed price in Broward or Palm Beach County, tear-off, permits and inspections included. Rotted decking found at tear-off is extra ($3.50–$6.00 per sq ft).</p>
            <div className="overflow-x-auto rounded-xl border border-zinc-800">
              <table className="w-full text-left">
                <thead className="bg-zinc-900 text-zinc-300 text-sm uppercase tracking-wide">
                  <tr><th className="px-4 py-3">Roof type</th><th className="px-4 py-3">Per sq ft</th><th className="px-4 py-3">2,000 sq ft roof</th></tr>
                </thead>
                <tbody>
                  {PRICE_ROWS.map(([t, p, r]) => (
                    <tr key={t} className="border-t border-zinc-800">
                      <td className="px-4 py-3 font-semibold">{t}</td>
                      <td className="px-4 py-3 text-zinc-200 whitespace-nowrap">{p}</td>
                      <td className="px-4 py-3 text-zinc-200 whitespace-nowrap">{r}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-zinc-300 mt-6">Monthly payment options are available for qualified homeowners. Ask when you call.</p>
          </div>
        </section>

        <section className="py-12 px-4 bg-zinc-950 border-y border-zinc-800">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold mb-6 text-center">Recent repairs and replacements</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {JOBS.map((j) => (
                <figure key={j.city} className="bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden">
                  <img src={j.photo} alt={j.alt} loading="lazy" decoding="async" className="w-full h-48 object-cover" />
                  <figcaption className="p-5">
                    <p className="text-xs font-bold uppercase tracking-widest text-red-400">{j.city}</p>
                    <p className="font-bold text-lg mb-2">{j.title}</p>
                    <p className="text-zinc-400 text-sm leading-relaxed">{j.text}</p>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section className="py-12 px-4">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold mb-6 text-center">What homeowners say on Google</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {REVIEWS.map((r) => (
                <blockquote key={r.who} className="bg-zinc-900 border border-zinc-800 rounded-xl p-6">
                                    <p className="text-zinc-200 leading-relaxed mb-4">&ldquo;{r.quote}&rdquo;</p>
                  <footer className="text-sm text-zinc-400">— {r.who}, {r.city}</footer>
                </blockquote>
              ))}
            </div>
            <div className="text-center mt-10">
              <a href="tel:754-258-6135" className="inline-flex items-center gap-2 bg-red-600 text-white px-8 py-4 rounded-lg text-lg font-bold hover:bg-red-700 transition-all">
                <Phone className="w-5 h-5" /> Call (754) 258-6135 for a free inspection
              </a>
              <p className="text-zinc-400 mt-3"><CheckCircle2 className="w-5 h-5 text-red-500 inline mr-1" />A live person answers every call, scheduling guaranteed within 24 hours.</p>
            </div>
          </div>
        </section>

        <footer className="py-8 px-4 bg-black border-t border-zinc-800 text-center text-sm text-zinc-500">
          <p className="mb-1 font-semibold text-zinc-400">All Phase Construction USA, LLC</p>
          <p className="mb-1">Licensed &amp; Insured — CCC-1331464 (Roofing) · CGC-1526236 (Certified General Contractor, roof structural work)</p>
          <p className="mb-1">590 Goolsby Blvd, Deerfield Beach, FL 33442 · <a href="https://www.bbb.org/us/fl/deerfield-bch/profile/roofing-contractors/all-phase-construction-usa-llc-0633-90537640" target="_blank" rel="noopener noreferrer" className="text-red-400 underline">BBB A+ Accredited</a></p>
          <p>© {new Date().getFullYear()} All Phase Construction USA. All rights reserved.</p>
        </footer>
      </div>
    </>
  );
}
