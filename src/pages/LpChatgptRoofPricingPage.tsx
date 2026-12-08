import { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Phone, Star, CheckCircle2, Lock, ArrowLeft, ClipboardCheck, Calculator, Wallet, Scale } from 'lucide-react';
import { appendClickIds, getStoredClickIds } from '../utils/clickId';
import { trackLeadConversion, extractLeadUserData } from '../utils/leadConversion';
import { roofSizes, roofTypes, pricingData } from '../components/RoofCalculator';
import type { RoofSize, RoofType } from '../components/RoofCalculator';

/**
 * PR-284: landing page for the ChatGPT Ads groups (cost questions, roof-type
 * comparisons, affordability). Same LP family and rules as
 * /lp/roof-cost-calculator (PR-225):
 * - noindex (Helmet + prerender NOINDEX_PATHS), self-canonical, out of the
 *   sitemap, no internal links from the public site, slim /lp/ chrome.
 * - Phone is the paid-traffic number (754) 258-6135, exactly as on the other
 *   /lp/ pages. Never (754) 227-5605.
 * - The gated calculator is the same flow as /lp/roof-cost-calculator: same
 *   Formspree form (mzdbydvv), same Zapier CRM hook, conversion fired once on
 *   a confirmed 2xx via trackLeadConversion (Google + Meta + OpenAI custom
 *   event), payload carries utm/first-touch via appendClickIds, so
 *   utm_source=chatgpt&utm_medium=cpc shows as "ChatGPT Ads (PPC)".
 * - Deep-link anchors for the ad groups: #calculator, #compare, #payments.
 * - Every price, lifespan and wind rating below is copied from the published
 *   2026 table on /roof-replacement-cost-florida (Broward / Palm Beach column,
 *   2,000 sq ft home). Jobs and reviews are real (CompanyCam / Google profile).
 */

const FORMSPREE_ENDPOINT = 'https://formspree.io/f/mzdbydvv';
const FORM_ID = 'lp-chatgpt-roof-pricing';
const ZAPIER_HOOK = 'https://hooks.zapier.com/hooks/catch/25764716/uwbw9tc/';

function postToZapier(form: HTMLFormElement): void {
  try {
    const fd = new FormData(form);
    const get = (k: string): string => {
      const v = fd.get(k);
      return typeof v === 'string' ? v.trim() : '';
    };
    const full = get('full_name');
    const sp = full.indexOf(' ');
    const payload = {
      display_name: full || 'Calculator Lead',
      first_name: sp === -1 ? full : full.slice(0, sp),
      last_name: sp === -1 ? '' : full.slice(sp + 1),
      phone: get('phone'),
      email: get('email'),
      zip_code: get('zip_code'),
      state: get('state'),
      roof_size: get('roof_size'),
      roof_material: get('roof_material'),
      estimated_range: get('estimated_range'),
      form_source: get('source') || FORM_ID,
      subject: get('_subject'),
      landing_page: '/lp/chatgpt-roof-pricing',
      gclid: getStoredClickIds().gclid || '',
    };
    fetch(ZAPIER_HOOK, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      keepalive: true,
    }).catch(() => { /* silent — CRM intake must never break the lead */ });
  } catch { /* silent */ }
}

const fmt = (n: number): string => `$${n.toLocaleString()}`;
const round1k = (n: number): number => Math.round(n / 1000) * 1000;

// From the published 2026 table on /roof-replacement-cost-florida
// (Broward / Palm Beach column, typical 2,000 sq ft home). Do not edit
// without updating that page; do not invent figures.
const PRICE_ROWS: Array<{ type: string; range: string; lifespan: string; wind: string }> = [
  { type: 'Architectural shingle', range: '$9,500 – $16,000', lifespan: '20–30 years', wind: 'Up to 130 mph' },
  { type: 'Concrete tile', range: '$16,000 – $30,000', lifespan: '30–50 years', wind: 'Up to 150 mph' },
  { type: 'Clay tile', range: '$22,000 – $38,000', lifespan: '50–75 years', wind: 'Up to 150 mph' },
  { type: 'Standing-seam metal', range: '$20,000 – $38,000', lifespan: '40–70 years', wind: 'Up to 180 mph' },
  { type: 'Flat roof (PVC first, then TPO)', range: '$10,000 – $24,000', lifespan: '15–25 years', wind: 'Up to 120 mph' },
];

const JOBS = [
  {
    photo: '/projects/coral-springs-standing-seam-metal-roof-replacement-all-phase-usa.webp',
    alt: 'Finished standing-seam metal roof on a single-story Coral Springs home',
    city: 'Coral Springs',
    title: 'Tile and flat roof to standing-seam metal and PVC',
    text: 'Removed the old tile roof and the flat section, replaced soft deck sheets with new plywood, then installed standing-seam metal on the slopes and a white PVC membrane on the flat section. Finished early November 2026.',
  },
  {
    photo: '/projects/delray-beach-tile-roof-replacement-finished-all-phase-usa.webp',
    alt: 'Finished red concrete tile roof on a Delray Beach home',
    city: 'Delray Beach',
    title: 'Concrete tile roof replacement',
    text: 'Residential concrete tile roof replacement. Finished June 2026.',
  },
  {
    photo: '/projects/deerfield-beach-pvc-flat-roof-next-to-standing-seam-metal-all-phase-usa.webp',
    alt: 'Finished 60 mil PVC flat roof section beside a standing-seam metal roof in Deerfield Beach',
    city: 'Deerfield Beach',
    title: 'Flat roof replacement in 60 mil PVC',
    text: 'Tore off the flat section, installed 60 mil PVC, and flashed and sealed it where it meets the existing standing-seam metal roof. Final roof inspection passed October 28, 2026.',
  },
];

// Real Google reviews (All Phase Construction USA profile), excerpted
// word for word; first name + last initial, city as stated in the review.
const REVIEWS = [
  { quote: 'All Phase Roofing did an amazing job installing my new metal roof on my home in Coral Springs. … They provided on-site management through my entire project.', who: 'Craig B.', city: 'Coral Springs' },
  { quote: 'All Phase Construction USA did an amazing job replacing my tile roof with a metal roof. The color looks great and they did a really good job cleaning up.', who: 'Sarah F.', city: 'Boca Raton' },
  { quote: 'All Phase Construction installed a metal roof in Dark Bronze on my roof in Miramar. The also installed a PVC roof on my flat roof.', who: 'Alva E.', city: 'Miramar' },
];

export default function LpChatgptRoofPricingPage() {
  useEffect(() => {
    document.title = 'New Roof Cost in Broward & Palm Beach (2026) | All Phase';
  }, []);

  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [size, setSize] = useState<RoofSize | null>(null);
  const [material, setMaterial] = useState<RoofType | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [unlocked, setUnlocked] = useState(false);
  const [error, setError] = useState('');

  const tiers = material ? pricingData[material.name] : [];
  const rangeLo = size && tiers.length ? round1k(tiers[0].minPrice * size.sqft) : 0;
  const rangeHi = size && tiers.length ? round1k(tiers[tiers.length - 1].maxPrice * size.sqft) : 0;

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (submitting || unlocked) return;
    setError('');
    setSubmitting(true);
    try {
      const form = e.currentTarget;
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        body: appendClickIds(new FormData(form)),
        headers: { Accept: 'application/json' },
      });
      if (!response.ok) {
        setError('Something went wrong. Please try again — or call (754) 258-6135 for your estimate.');
        setSubmitting(false);
        return;
      }
      trackLeadConversion(FORM_ID, extractLeadUserData(form));
      postToZapier(form);
      setUnlocked(true);
    } catch {
      setError('An unexpected error occurred. Please try again — or call (754) 258-6135.');
      setSubmitting(false);
    }
  };

  return (
    <>
      <Helmet>
        <title>New Roof Cost in Broward &amp; Palm Beach (2026) | All Phase</title>
        <meta name="description" content="2026 price ranges for shingle, tile, metal and flat roofs in Broward and Palm Beach, plus a free calculator for your home. Dual-licensed, founded 2005." />
        <meta name="robots" content="noindex, follow" />
        <link rel="canonical" href="https://allphaseconstructionfl.com/lp/chatgpt-roof-pricing" />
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
            <h1 className="text-4xl md:text-5xl font-bold mb-4 leading-tight">What a new roof costs in Broward &amp; Palm Beach (2026)</h1>
            <p className="text-xl text-zinc-300 leading-relaxed mb-5">
              Real 2026 price ranges by roof type, then a free calculator that narrows it to your home.
            </p>
            <div className="inline-flex flex-wrap items-center justify-center gap-x-3 gap-y-1 bg-black/40 border border-red-600/30 rounded-full px-4 py-2 text-sm sm:text-base font-semibold">
              <span>Dual-licensed CCC-1331464 / CGC-1526236</span>
              <span className="text-red-400">·</span><span>Founded 2005</span>
              <span className="text-red-400">·</span>
              <span className="text-yellow-400 inline-flex items-center gap-1"><Star className="w-4 h-4 fill-yellow-400" /> 4.9 on Google (170 reviews)</span>
            </div>
            <p className="text-zinc-400 text-sm mt-4">A live person answers every call, scheduling guaranteed within 24 hours.</p>
          </div>
        </section>

        <section className="py-10 px-4">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold mb-2">2026 price ranges by roof type</h2>
            <p className="text-zinc-400 mb-5">Typical installed range for a 2,000 sq ft home in Broward or Palm Beach County, including tear-off, permits and inspections.</p>
            <div className="overflow-x-auto rounded-xl border border-zinc-800">
              <table className="w-full text-left">
                <thead className="bg-zinc-900 text-zinc-300 text-sm uppercase tracking-wide">
                  <tr><th className="px-4 py-3">Roof type</th><th className="px-4 py-3">Typical range</th></tr>
                </thead>
                <tbody>
                  {PRICE_ROWS.map((r) => (
                    <tr key={r.type} className="border-t border-zinc-800">
                      <td className="px-4 py-3 font-semibold">{r.type}</td>
                      <td className="px-4 py-3 text-zinc-200 whitespace-nowrap">{r.range}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-zinc-500 text-sm mt-3">Your number depends on size, pitch, tear-off, deck condition and the product you choose.</p>
            <div className="text-center mt-6">
              <a href="#calculator" className="inline-flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white font-bold px-8 py-4 rounded-lg text-lg transition-colors">
                <Calculator className="w-5 h-5" /> Get my number
              </a>
            </div>
          </div>
        </section>

        <section id="calculator" className="pb-16 px-4 scroll-mt-24">
          <div className="max-w-3xl mx-auto bg-zinc-900 border border-zinc-800 rounded-2xl p-6 sm:p-10">
            {/* Step 1: size */}
            {step === 1 && (
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-zinc-500 mb-2">Step 1 of 3</p>
                <h2 className="text-2xl font-bold mb-6">How big is your home?</h2>
                <div className="grid sm:grid-cols-2 gap-3">
                  {roofSizes.map((s) => (
                    <button
                      key={s.label}
                      onClick={() => { setSize(s); setStep(2); }}
                      className={`text-left border-2 rounded-xl p-4 transition-all hover:border-red-600 ${size?.label === s.label ? 'border-red-600 bg-red-600/10' : 'border-zinc-700'}`}
                    >
                      <p className="font-bold text-lg">{s.label}</p>
                      <p className="text-zinc-400 text-sm">{s.desc} of roof area</p>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Step 2: material */}
            {step === 2 && (
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-zinc-500 mb-2">Step 2 of 3</p>
                <h2 className="text-2xl font-bold mb-6">What roof system are you considering?</h2>
                <div className="grid sm:grid-cols-2 gap-3 mb-6">
                  {roofTypes.map((t) => (
                    <button
                      key={t.name}
                      onClick={() => { setMaterial(t); setStep(3); }}
                      className={`text-left border-2 rounded-xl p-4 transition-all hover:border-red-600 ${material?.name === t.name ? 'border-red-600 bg-red-600/10' : 'border-zinc-700'}`}
                    >
                      <p className="font-bold text-lg">{t.name}</p>
                      <p className="text-zinc-400 text-sm">{t.tagline}</p>
                    </button>
                  ))}
                </div>
                <button onClick={() => setStep(1)} className="inline-flex items-center gap-2 text-zinc-400 hover:text-white font-semibold text-sm">
                  <ArrowLeft className="w-4 h-4" /> Back
                </button>
              </div>
            )}

            {/* Step 3: real partial result + gate */}
            {step === 3 && size && material && (
              <div>
                {!unlocked && (
                  <>
                    <p className="text-xs font-bold uppercase tracking-widest text-zinc-500 mb-2">Step 3 of 3</p>
                    <h2 className="text-2xl font-bold mb-4">Here&apos;s your range.</h2>
                    <div className="bg-black/50 border border-zinc-700 rounded-xl p-6 text-center mb-6">
                      <p className="text-zinc-400 mb-1">A {size.desc} {material.name.toLowerCase()} roof in Broward / Palm Beach typically falls between</p>
                      <p className="text-4xl sm:text-5xl font-bold text-white my-2">{fmt(rangeLo)} – {fmt(rangeHi)}</p>
                      <p className="text-zinc-500 text-sm">2026 installed pricing, HVHZ-spec. Your exact number depends on tier, pitch, tear-off, and deck condition.</p>
                    </div>
                    <div className="flex items-center gap-3 mb-4">
                      <Lock className="w-5 h-5 text-amber-400 shrink-0" />
                      <p className="text-zinc-300 font-semibold">Enter your details to see your exact estimate and a Good / Better / Best line-item breakdown.</p>
                    </div>
                    <form onSubmit={handleSubmit} method="POST" className="space-y-3">
                      <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" style={{ display: 'none' }} aria-hidden="true" />
                      <input type="hidden" name="_subject" value="ChatGPT Ads Pricing LP Lead — /lp/chatgpt-roof-pricing" />
                      <input type="hidden" name="form_source" value="lp-chatgpt-roof-pricing" />
                      <input type="hidden" name="state" value="FL" />
                      <input type="hidden" name="roof_size" value={size.desc} />
                      <input type="hidden" name="roof_material" value={material.name} />
                      <input type="hidden" name="estimated_range" value={`${fmt(rangeLo)} - ${fmt(rangeHi)}`} />
                      <div className="grid sm:grid-cols-2 gap-3">
                        <input type="text" name="full_name" required placeholder="Full name *" className="w-full bg-black/50 border border-zinc-700 rounded-lg px-4 py-3 text-white placeholder-zinc-500 focus:border-red-600 focus:outline-none" />
                        <input type="tel" name="phone" required placeholder="Phone *" className="w-full bg-black/50 border border-zinc-700 rounded-lg px-4 py-3 text-white placeholder-zinc-500 focus:border-red-600 focus:outline-none" />
                      </div>
                      <div className="grid sm:grid-cols-2 gap-3">
                        <input type="email" name="email" placeholder="Email (optional)" className="w-full bg-black/50 border border-zinc-700 rounded-lg px-4 py-3 text-white placeholder-zinc-500 focus:border-red-600 focus:outline-none" />
                        <input type="text" name="zip_code" placeholder="ZIP (optional)" className="w-full bg-black/50 border border-zinc-700 rounded-lg px-4 py-3 text-white placeholder-zinc-500 focus:border-red-600 focus:outline-none" />
                      </div>
                      <button type="submit" disabled={submitting} className="w-full bg-red-600 text-white py-4 rounded-lg text-lg font-bold hover:bg-red-700 transition-all disabled:opacity-60">
                        {submitting ? 'Unlocking…' : 'Get my number'}
                      </button>
                      {error && <p className="text-amber-400 text-sm font-semibold">{error}</p>}
                      <p className="text-zinc-500 text-xs text-center">No spam, no pressure. A licensed team member confirms your number against your actual roof.</p>
                    </form>
                    <button onClick={() => setStep(2)} className="inline-flex items-center gap-2 text-zinc-400 hover:text-white font-semibold text-sm mt-4">
                      <ArrowLeft className="w-4 h-4" /> Back
                    </button>
                  </>
                )}

                {/* Precise figures render ONLY after a confirmed 2xx — never in the DOM before. */}
                {unlocked && (
                  <div>
                    <div className="flex items-center gap-3 mb-4">
                      <CheckCircle2 className="w-7 h-7 text-green-500 shrink-0" />
                      <h2 className="text-2xl font-bold">Your exact estimate</h2>
                    </div>
                    <div className="space-y-3 mb-6">
                      {tiers.map((t) => {
                        const lo = round1k(t.minPrice * size.sqft);
                        const hi = round1k(t.maxPrice * size.sqft);
                        const mid = round1k(((t.minPrice + t.maxPrice) / 2) * size.sqft);
                        return (
                          <div key={t.tier} className="bg-black/50 border border-zinc-700 rounded-xl p-5 sm:flex items-center justify-between gap-4">
                            <div>
                              <p className="text-xs font-bold uppercase tracking-widest text-red-400">{t.tier}</p>
                              <p className="font-bold text-lg">{t.product}</p>
                              <p className="text-zinc-400 text-sm">{t.warranty}</p>
                            </div>
                            <div className="text-left sm:text-right mt-2 sm:mt-0">
                              <p className="text-2xl font-bold whitespace-nowrap">{fmt(mid)}</p>
                              <p className="text-zinc-500 text-sm whitespace-nowrap">{fmt(lo)} – {fmt(hi)} installed</p>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                    <div className="bg-zinc-800/60 border border-zinc-700 rounded-xl p-5 mb-6">
                      <p className="text-zinc-300 leading-relaxed"><ClipboardCheck className="w-5 h-5 text-red-500 inline mr-2" />A team member from our Deerfield Beach office will call you the next business day to confirm your estimate and schedule a <strong className="text-white">free roof inspection</strong> — the written, line-item number based on your actual roof.</p>
                    </div>
                    <a href="tel:754-258-6135" className="w-full inline-flex items-center justify-center gap-2 bg-red-600 text-white py-4 rounded-lg text-lg font-bold hover:bg-red-700 transition-all">
                      <Phone className="w-5 h-5" /> Want it sooner? Call (754) 258-6135
                    </a>
                  </div>
                )}
              </div>
            )}
          </div>
        </section>

        <section id="compare" className="py-12 px-4 bg-zinc-950 border-y border-zinc-800 scroll-mt-24">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold mb-2 flex items-center gap-2"><Scale className="w-7 h-7 text-red-500" /> Tile vs metal vs shingle in South Florida</h2>
            <p className="text-zinc-400 mb-5">Same 2,000 sq ft home, Broward or Palm Beach County.</p>
            <div className="overflow-x-auto rounded-xl border border-zinc-800">
              <table className="w-full text-left">
                <thead className="bg-zinc-900 text-zinc-300 text-sm uppercase tracking-wide">
                  <tr><th className="px-4 py-3">Roof type</th><th className="px-4 py-3">Cost</th><th className="px-4 py-3">Lifespan</th><th className="px-4 py-3">Wind rating</th></tr>
                </thead>
                <tbody>
                  {PRICE_ROWS.slice(0, 4).map((r) => (
                    <tr key={r.type} className="border-t border-zinc-800">
                      <td className="px-4 py-3 font-semibold">{r.type}</td>
                      <td className="px-4 py-3 text-zinc-200 whitespace-nowrap">{r.range}</td>
                      <td className="px-4 py-3 text-zinc-200 whitespace-nowrap">{r.lifespan}</td>
                      <td className="px-4 py-3 text-zinc-200 whitespace-nowrap">{r.wind}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <ul className="mt-5 space-y-2 text-zinc-300 leading-relaxed list-disc pl-5">
              <li><strong className="text-white">Shingle</strong> costs the least up front and has the shortest life.</li>
              <li><strong className="text-white">Tile</strong> lasts decades longer; clay costs more than concrete.</li>
              <li><strong className="text-white">Standing-seam metal</strong> carries the highest wind rating of the three.</li>
            </ul>
          </div>
        </section>

        <section id="payments" className="py-12 px-4 scroll-mt-24">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold mb-3 flex items-center gap-2"><Wallet className="w-7 h-7 text-red-500" /> Paying for your roof</h2>
            <p className="text-zinc-300 leading-relaxed mb-5">
              A new roof doesn&apos;t have to be paid all at once. Monthly payment options are available, and you can see what your payments could look like before you talk to anyone.
            </p>
            <a href="/easy-payments" className="inline-flex items-center gap-2 border-2 border-red-600 text-white font-bold px-6 py-3 rounded-lg hover:bg-red-600/10 transition-colors">
              See monthly payment options
            </a>
          </div>
        </section>

        <section className="py-12 px-4 bg-zinc-950 border-y border-zinc-800">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold mb-6 text-center">Recent jobs</h2>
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
            <p className="text-center text-zinc-400 mt-8">
              <CheckCircle2 className="w-5 h-5 text-red-500 inline mr-1" /> A live person answers every call, scheduling guaranteed within 24 hours.
            </p>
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
