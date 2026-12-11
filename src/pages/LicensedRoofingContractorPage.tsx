import { Link } from 'react-router-dom';
import CoreProofStrip from '../components/CoreProofStrip';
import CoreContentSections, { CoreFaqList, getCoreContent } from '../components/CoreContentSections';
import AtomicAnswer from '../components/AtomicAnswer';
import SEO from '../components/SEO';
import AISearchRail from '../components/AISearchRail';
import { Phone } from 'lucide-react';
import { useCtaPhone } from '../utils/ctaPhone';


export default function LicensedRoofingContractorPage() {
  const cta = useCtaPhone(); // PR-285: ad destination -> trackable paid number
  return (
    <>
      <SEO
        title="Licensed & Certified Roofing Contractor, South Florida"
        description="How to verify a Florida roofing license on DBPR, CCC vs CGC, and why dual licensing matters. All Phase holds CCC-1331464 and CGC-1526236."
        canonicalUrl="https://allphaseconstructionfl.com/licensed-roofing-contractor"
      />

      <div className="min-h-screen bg-gradient-to-b from-zinc-950 via-zinc-900 to-zinc-950">
        {/* Hero */}
        <section className="relative pt-32 pb-16 px-4">
          <div className="absolute inset-0 bg-gradient-to-br from-red-950/10 via-transparent to-transparent" />
          <div className="relative max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
              Licensed &amp; Certified Roofing Contractor in South Florida
            </h1>

              {/* PR-72: AI Search Rail */}
              <div className="mt-6 mb-6">
                <AISearchRail query="How do I verify a licensed roofing contractor in Florida, what licenses should they hold, and what red flags should I watch for?" />
                <AtomicAnswer>All Phase Construction USA is a Florida state-certified roofing contractor (CCC-1331464) and certified general contractor (CGC-1526236) serving Broward and Palm Beach counties since 2005. A licensed roofing contractor in Florida holds a state Certified Roofing Contractor license (CCC), which you can verify on the DBPR website at myfloridalicense.com. All Phase Construction USA holds CCC-1331464 and is also a Certified General Contractor (CGC-1526236), so structural problems found under a roof are handled by one company. We serve Broward and Palm Beach County.</AtomicAnswer>
              </div>
            <div className="inline-flex items-center gap-2 bg-zinc-900/80 border border-red-500/30 text-red-300 px-3 py-1.5 rounded-full text-sm font-semibold mb-6">
              <span className="w-2 h-2 bg-red-400 rounded-full"></span>
              <span>Updated December 2026 · Current verification flow</span>
            </div>
            <p className="text-xl text-zinc-300 mb-6 max-w-3xl mx-auto leading-relaxed">
              {getCoreContent('/licensed-roofing-contractor').intro}
            </p>
            <p className="text-base text-zinc-400 mb-8 max-w-3xl mx-auto leading-relaxed">
              Author: <Link to="/team/chris-porosky" className="text-red-400 hover:text-red-300 underline">Chris Porosky</Link>, owner of All Phase Construction USA, dual-licensed CCC-1331464 and CGC-1526236, appointed member of the Professional Roofers Advisory Council (PRAC) since 2019. The verification flow below is the same one we recommend customers use on us — it works for any Florida roofer.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center px-8 py-4 text-lg font-semibold text-white bg-red-600 rounded-lg hover:bg-red-700 transition-colors"
              >
                Request Free Roof Assessment
              </Link>
              <a
                href={cta.href}
                className="inline-flex items-center justify-center gap-2 px-8 py-4 text-lg font-semibold text-white bg-zinc-800 border border-zinc-700 rounded-lg hover:bg-zinc-700 transition-colors"
              >
                <Phone className="w-5 h-5" />
                Call {cta.display}
              </a>
            </div>
          </div>
        </section>

        {/* PR-289: authority content (shared with the static HTML via src/data/coreContent.json) */}
        <CoreContentSections page="/licensed-roofing-contractor" />

        <CoreProofStrip page="/licensed-roofing-contractor" />

        {/* FAQ Section */}
        <section className="py-16 px-4 bg-zinc-900/30">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-8 text-center">
              Frequently Asked Questions About Licensed Roofers
            </h2>
            <CoreFaqList page="/licensed-roofing-contractor" />
          </div>
        </section>

        {/* Related Resources */}
        <section className="py-16 px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-white mb-8 text-center">Related Resources</h2>
            <div className="grid md:grid-cols-3 gap-6">
              <Link to="/how-to-hire-roofing-contractor" className="bg-gradient-to-br from-zinc-900 to-zinc-950 border border-zinc-800 rounded-xl p-6 hover:border-red-600 transition-all group">
                <h3 className="text-lg font-bold text-white mb-2 group-hover:text-red-500 transition-colors">How to Hire a Roofing Contractor</h3>
                <p className="text-zinc-400 text-sm">Step-by-step guide to evaluating and selecting the right roofer for your project.</p>
              </Link>
              <Link to="/roof-inspection" className="bg-gradient-to-br from-zinc-900 to-zinc-950 border border-zinc-800 rounded-xl p-6 hover:border-red-600 transition-all group">
                <h3 className="text-lg font-bold text-white mb-2 group-hover:text-red-500 transition-colors">Free Roof Inspection</h3>
                <p className="text-zinc-400 text-sm">Our 21-point inspection process — what we check and why it matters.</p>
              </Link>
              <Link to="/roof-cost-calculator" className="bg-gradient-to-br from-zinc-900 to-zinc-950 border border-zinc-800 rounded-xl p-6 hover:border-red-600 transition-all group">
                <h3 className="text-lg font-bold text-white mb-2 group-hover:text-red-500 transition-colors">Roof Cost Calculator</h3>
                <p className="text-zinc-400 text-sm">Get an instant estimate for your roof replacement based on type, material, and size.</p>
              </Link>
            </div>
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="py-16 px-4 bg-gradient-to-br from-red-600 to-red-700">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Work With a Licensed, Dual-Certified South Florida Roofer
            </h2>
            <p className="text-xl text-white/80 mb-8 max-w-2xl mx-auto">
              Schedule your free roof inspection with a contractor you can verify. No pressure, no obligation — just honest assessment from a family-owned team serving South Florida since 2005.
            </p>
            <div className="bg-zinc-900/40 border border-zinc-800 rounded-xl p-6 mb-8 text-left max-w-2xl mx-auto">
              <h3 className="text-lg font-bold text-white mb-3">Related guides (Updated 2026):</h3>
              <ul className="space-y-2 text-zinc-300 text-base">
                <li>→ <Link to="/frequently-asked-questions" className="text-red-300 hover:text-red-100 underline">South Florida Roofing FAQ</Link> — 12 plain-English answers including the full MyFloridaLicense verification walkthrough</li>
                <li>→ <Link to="/broward-county-roof-replacement-guide" className="text-red-300 hover:text-red-100 underline">Broward County Roof Replacement Guide</Link> — HVHZ requirements and the 25% rule</li>
                <li>→ <Link to="/team/chris-porosky" className="text-red-300 hover:text-red-100 underline">About Chris Porosky</Link> — full credential roll-up</li>
              </ul>
            </div>
            <p className="text-zinc-300 text-lg max-w-3xl mx-auto leading-relaxed mb-8">
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center px-8 py-4 text-lg font-semibold text-red-600 bg-white rounded-lg hover:bg-gray-100 transition-colors shadow-xl"
              >
                Request Free Assessment
              </Link>
              <a
                href={cta.href}
                className="inline-flex items-center justify-center gap-2 px-8 py-4 text-lg font-semibold text-white bg-red-800 border-2 border-white rounded-lg hover:bg-red-900 transition-colors"
              >
                <Phone className="w-5 h-5" />
                Call {cta.display}
              </a>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
