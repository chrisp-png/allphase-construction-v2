import { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Phone, Star, CheckCircle2, Ruler, Mountain, Layers, Shield, FileCheck, Building2, Wrench } from 'lucide-react';
import { appendClickIds } from '../utils/clickId';
import { trackLeadConversion, extractLeadUserData } from '../utils/leadConversion';

import FormPrivacyNote from '../components/FormPrivacyNote';
/**
 * PR-286: landing page for the ChatGPT Ads roof-replacement ad group.
 * Built to get a CALL or a short form, not to hand out an instant number
 * (Chris, Dec 8 2026): published price ranges only, then why the exact price
 * needs the free inspection, with the call button and form right next to it.
 *
 * PR-312 (Dec 11 2026): the phone is now the PRIMARY call to action. 86% of
 * this ad group's clicks come from the ChatGPT iOS app and the one lead the
 * channel has produced so far came by phone, not by form, so the hero leads
 * with a full-width tap-to-call button and the form is the secondary path.
 *
 * Same LP rules as /lp/roof-replacement:
 * - noindex (Helmet + prerender NOINDEX_PATHS), self-canonical, out of the
 *   sitemap, no internal links from the public site, slim /lp/ chrome.
 * - Phone is the paid-traffic number (754) 258-6135 (a CallRail swap target;
 *   utm_source=chatgpt swaps it to the ChatGPT Ads number). Never 227-5605.
 * - Form posts to the "Roof Replacement Leads" Formspree form (mzdpvrre) like
 *   /lp/roof-replacement; conversion fires once on a confirmed 2xx via
 *   trackLeadConversion (Google + Meta + OpenAI custom event
 *   "lead_lp-chatgpt-roof-replacement"); appendClickIds carries utm/oppref.
 * - Price ranges are copied from the published 2026 table on
 *   /roof-replacement-cost-florida. Jobs and reviews are real.
 */

const FORMSPREE_ENDPOINT = 'https://formspree.io/f/mzdpvrre';
const FORM_ID = 'lp-chatgpt-roof-replacement';

const PRICE_ROWS: Array<[string, string]> = [
  ['Architectural shingle', '$13,000 – $22,000 ($6.50–$11/sq ft)'],
  ['Concrete tile', '$24,000 – $38,000 ($12–$19/sq ft)'],
  ['Clay tile', '$32,000 – $52,000 ($16–$26/sq ft)'],
  ['Standing-seam metal', '$22,000 – $42,000 ($11–$21/sq ft)'],
  ['Flat roof (PVC first, then TPO)', '$18,000 – $32,000 ($9–$16/sq ft)'],
];

const WHY = [
  { icon: Ruler, title: 'Roof size (squares)', text: 'Roofs are priced per square (100 sq ft). We measure your actual roof, not the home’s living area.' },
  { icon: Mountain, title: 'Pitch and shape', text: 'Steeper roofs and roofs with more valleys, hips and openings take more labor and material.' },
  { icon: Layers, title: 'Deck condition', text: 'Rotted or damaged decking under the old roof has to be replaced. The inspection, including the attic, shows what to expect.' },
  { icon: Shield, title: 'Broward vs Palm Beach code', text: 'Broward County is in the High-Velocity Hurricane Zone (HVHZ). Palm Beach County is not, but its code is very similar. Your county sets the products and fastening required.' },
  { icon: FileCheck, title: 'Permits and inspections', text: 'Every re-roof needs a permit and city inspections. Fees and requirements vary by city.' },
  { icon: Building2, title: 'HOA approval', text: 'Many South Florida communities require HOA approval of the roof type and color before a permit is issued.' },
];

const JOBS = [
  { photo: '/projects/coral-springs-standing-seam-metal-roof-replacement-all-phase-usa.webp', alt: 'Finished standing-seam metal roof on a single-story Coral Springs home', city: 'Coral Springs', title: 'Tile and flat roof to standing-seam metal and PVC', text: 'Old tile and flat roof removed, soft deck sheets replaced with new plywood, standing-seam metal on the slopes and white PVC on the flat section. Finished early November 2026.' },
  { photo: '/projects/delray-beach-tile-roof-replacement-finished-all-phase-usa.webp', alt: 'Finished red concrete tile roof on a Delray Beach home', city: 'Delray Beach', title: 'Concrete tile roof replacement', text: 'Residential concrete tile roof replacement. Finished June 2026.' },
  { photo: '/projects/boca-raton-metal-roof-replacement-finished-all-phase-usa.webp', alt: 'Single-story Boca Raton home with its finished metal roof', city: 'Boca Raton', title: 'Metal roof replacement', text: 'Residential metal roof replacement.' },
];

// Real Google reviews (All Phase Construction USA profile), word for word.
const REVIEWS = [
  { quote: 'All Phase Roofing did an amazing job installing my new metal roof on my home in Coral Springs. … They provided on-site management through my entire project.', who: 'Craig B.', city: 'Coral Springs' },
  { quote: 'All Phase Construction USA did an amazing job replacing my tile roof with a metal roof. The color looks great and they did a really good job cleaning up.', who: 'Sarah F.', city: 'Boca Raton' },
  { quote: 'All Phase Construction installed a metal roof in Dark Bronze on my roof in Miramar. The also installed a PVC roof on my flat roof.', who: 'Alva E.', city: 'Miramar' },
];

export default function LpChatgptRoofReplacementPage() {
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    document.title = 'Roof Replacement in Broward & Palm Beach (2026) | All Phase';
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
        <title>Roof Replacement in Broward &amp; Palm Beach (2026) | All Phase</title>
        <meta name="description" content="2026 roof replacement price ranges in Broward and Palm Beach, and why your exact price needs a free inspection. Dual-licensed roofer, founded 2005." />
        <meta name="robots" content="noindex, follow" />
        <link rel="canonical" href="https://allphaseconstructionfl.com/lp/chatgpt-roof-replacement" />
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

        <section className="pt-28 pb-10 px-4 bg-gradient-to-b from-[#09090b] via-zinc-950 to-[#27272a]">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4 leading-tight">Roof replacement in Broward &amp; Palm Beach (2026)</h1>
            <p className="text-xl text-zinc-300 leading-relaxed mb-6">What a new roof typically costs here, and why your exact price comes from a free inspection of your roof.</p>
            <div className="mb-6">
              <a
                href="tel:754-258-6135"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-red-600 text-white px-6 sm:px-8 py-5 rounded-xl text-xl sm:text-3xl font-bold hover:bg-red-700 transition-all shadow-lg shadow-red-600/20"
              >
                <Phone className="w-7 h-7 shrink-0" />
                <span>(754) 258-6135</span>
              </a>
              <p className="mt-3 text-zinc-300 font-semibold">A live person answers every call. Scheduling guaranteed within 24 hours.</p>
              <p className="mt-1 text-sm text-zinc-500">
                Rather not call? <a href="#inspection" className="text-red-400 underline font-semibold">Request your free inspection</a>.
              </p>
            </div>
            <div className="inline-flex flex-wrap items-center justify-center gap-x-3 gap-y-1 bg-black/40 border border-red-600/30 rounded-full px-4 py-2 text-sm sm:text-base font-semibold">
              <span>Dual-licensed CCC-1331464 / CGC-1526236</span>
              <span className="text-red-400">·</span><span>Founded 2005</span>
              <span className="text-red-400">·</span>
              <span className="text-yellow-400 inline-flex items-center gap-1"><Star className="w-4 h-4 fill-yellow-400" /> 4.9 on Google (170 reviews)</span>
            </div>
          </div>
        </section>

        <section className="py-10 px-4">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold mb-2">Typical 2026 price ranges</h2>
            <p className="text-zinc-400 mb-5">Installed range for a 2,000 sq ft roof in Broward or Palm Beach County, including tear-off, permits and inspections. Rotted decking found at tear-off is extra ($3.50–$6.00 per sq ft).</p>
            <div className="overflow-x-auto rounded-xl border border-zinc-800">
              <table className="w-full text-left">
                <thead className="bg-zinc-900 text-zinc-300 text-sm uppercase tracking-wide">
                  <tr><th className="px-4 py-3">Roof type</th><th className="px-4 py-3">Typical range</th></tr>
                </thead>
                <tbody>
                  {PRICE_ROWS.map(([t, r]) => (
                    <tr key={t} className="border-t border-zinc-800">
                      <td className="px-4 py-3 font-semibold">{t}</td>
                      <td className="px-4 py-3 text-zinc-200 whitespace-nowrap">{r}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <section id="inspection" className="py-12 px-4 bg-zinc-950 border-y border-zinc-800 scroll-mt-24">
          <div className="max-w-5xl mx-auto grid lg:grid-cols-5 gap-10 items-start">
            <div className="lg:col-span-3">
              <h2 className="text-2xl md:text-3xl font-bold mb-3">Why your exact price needs a free inspection</h2>
              <p className="text-zinc-300 leading-relaxed mb-6">Two homes on the same street can land at opposite ends of those ranges. These are the things we check on your roof before we put a number in writing:</p>
              <div className="grid sm:grid-cols-2 gap-4">
                {WHY.map(({ icon: Icon, title, text }) => (
                  <div key={title} className="bg-zinc-900 border border-zinc-800 rounded-xl p-5">
                    <Icon className="w-6 h-6 text-red-500 mb-2" aria-hidden="true" />
                    <p className="font-bold mb-1">{title}</p>
                    <p className="text-zinc-400 text-sm leading-relaxed">{text}</p>
                  </div>
                ))}
              </div>
              <p className="text-zinc-300 mt-6">You get a written, line-item estimate. If a repair will do the job, we&apos;ll tell you.</p>
            </div>

            <div className="lg:col-span-2 bg-zinc-900 border border-zinc-700 rounded-xl p-6 lg:sticky lg:top-24">
              <p className="text-white font-bold text-xl mb-1">Book your free inspection</p>
              <p className="text-zinc-400 text-sm mb-4">A live person answers every call, scheduling guaranteed within 24 hours.</p>
              <a href="tel:754-258-6135" className="w-full inline-flex items-center justify-center gap-2 bg-red-600 text-white py-4 rounded-lg text-lg font-bold hover:bg-red-700 transition-all mb-4">
                <Phone className="w-5 h-5" /> Call (754) 258-6135
              </a>
              <p className="text-center text-zinc-500 text-sm mb-4">or leave your number and we&apos;ll call you</p>
              <form onSubmit={handleSubmit} method="POST" className="space-y-3">
                <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" style={{ display: 'none' }} aria-hidden="true" />
                <input type="hidden" name="_subject" value="REPLACEMENT LEAD — /lp/chatgpt-roof-replacement" />
                <input type="hidden" name="source" value="lp-chatgpt-roof-replacement" />
                <input type="hidden" name="state" value="FL" />
                <input type="hidden" name="service" value="Roof Replacement" />
                <input type="text" name="full_name" required placeholder="Full name *" className={input} />
                <input type="tel" name="phone" required placeholder="Phone *" className={input} />
                <input type="text" name="city" placeholder="City (optional)" className={input} />
                <button type="submit" disabled={submitting} className="w-full border-2 border-red-600 text-white py-3 rounded-lg font-bold hover:bg-red-600/10 transition-all disabled:opacity-60">
                  {submitting ? 'Sending…' : 'Request my free inspection'}
                </button>
                <FormPrivacyNote />
              </form>
              <p className="text-zinc-500 text-xs text-center mt-3">No spam, no pressure.</p>
            </div>
          </div>
        </section>

        <section className="py-6 px-4">
          <p className="max-w-3xl mx-auto text-center text-zinc-300 flex items-center justify-center gap-2 flex-wrap">
            <Wrench className="w-5 h-5 text-red-500" aria-hidden="true" />
            Need a repair instead? <a href="/lp/roof-repair" className="text-red-400 underline font-semibold">See roof repair</a> or call (754) 258-6135.
          </p>
        </section>

        <section className="py-12 px-4 bg-zinc-950 border-y border-zinc-800">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold mb-6 text-center">Recent roof replacements</h2>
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
                  <div className="flex gap-1 mb-3">{[0, 1, 2, 3, 4].map((i) => <Star key={i} className="w-4 h-4 text-yellow-400 fill-yellow-400" />)}</div>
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
