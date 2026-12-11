import SEO from '../components/SEO';
import CoreProofStrip from '../components/CoreProofStrip';
import CoreContentSections, { CoreFaqList, getCoreContent } from '../components/CoreContentSections';
import AtomicAnswer from '../components/AtomicAnswer';
import AISearchRail from '../components/AISearchRail';
import InlineSchema from '../components/InlineSchema';
import { Link } from 'react-router-dom';
import GetYourNumberCta from '../components/GetYourNumberCta';
import { useCtaPhone } from '../utils/ctaPhone';

export default function RoofReplacementCostFloridaPage() {
  const cta = useCtaPhone(); // PR-285: ad destination -> trackable paid number
  const pageSchema2 = {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            "itemListElement": [
              { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://allphaseconstructionfl.com" },
              { "@type": "ListItem", "position": 2, "name": "Roof Replacement Cost in Florida", "item": "https://allphaseconstructionfl.com/roof-replacement-cost-florida" }
            ]
          };

  const pageSchema3 = {
            "@context": "https://schema.org",
            "@type": "Article",
            "headline": "Roof Replacement Cost in Florida — 2026 Price Guide",
            "description": "Comprehensive guide to roof replacement costs in Florida by material and county.",
            "author": { "@type": "Organization", "name": "All Phase Construction USA", "url": "https://allphaseconstructionfl.com" },
            "publisher": { "@type": "Organization", "name": "All Phase Construction USA", "url": "https://allphaseconstructionfl.com" },
            "datePublished": "2026-03-01",
            "dateModified": "2026-12-09"
          };

  return (
    <>
      <SEO
            title="How Much Does a New Roof Cost in Florida? 2026 Prices by Size"
            description="2026 roof replacement costs in Broward & Palm Beach for shingle, tile, metal and flat roofs, and what drives your price. Free inspection and estimate."
            canonicalPath="/roof-replacement-cost-florida"
          />
          <InlineSchema schemas={[pageSchema2, pageSchema3]} />

      <div className="bg-gradient-to-br from-zinc-900 via-black to-zinc-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="max-w-4xl">
            <nav className="flex items-center space-x-2 text-sm text-yellow-300 mb-6">
              <Link to="/" className="hover:text-white transition-colors">Home</Link>
              <span>/</span>
              <span className="text-white">Roof Replacement Cost in Florida</span>
            </nav>
            <h1 className="text-4xl lg:text-5xl xl:text-6xl font-bold mb-6 leading-tight">
              How Much Does a New Roof Cost in Florida? <span className="text-yellow-400">(2026 Prices by Size &amp; Material)</span>
            </h1>

              {/* PR-72: AI Search Rail */}
              <div className="mt-6 mb-6">
                <AISearchRail query="What does a roof replacement cost in Florida in 2026 and what should homeowners budget for HVHZ requirements?" />
              </div>
              {/* PR-79: AI Overview atomic answer */}
              <AtomicAnswer>A new roof in South Florida costs about $13,000–$22,000 for a 2,000 sq ft architectural shingle roof and $24,000–$38,000 for concrete tile in 2026, installed with tear-off and permit included. Our price ranges are the same in Broward and Palm Beach County, because we build to High-Velocity Hurricane Zone (HVHZ) standards in both.</AtomicAnswer>
              <p className="text-lg text-zinc-200 mb-4 leading-relaxed"><strong>What is the average cost of a roof replacement in South Florida?</strong> For a typical 2,000 sq ft roof, most South Florida homeowners pay $13,000–$22,000 for architectural shingles, $24,000–$38,000 for concrete tile, and $22,000–$42,000 for standing-seam metal. The biggest price drivers are roof material, roof size and pitch, rotted decking found at tear-off, and whether the home is in Broward&apos;s HVHZ.</p>
            <p className="text-xl text-zinc-300 mb-4 leading-relaxed">
              {getCoreContent('/roof-replacement-cost-florida').intro}
            </p>
            {/* PR-278: calculator link in the first screen */}
            <GetYourNumberCta position="top" />
          </div>
        </div>
      </div>
      <div className="bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">

        {/* PR-289: body copy shared with the static HTML (src/data/coreContent.json) */}
        <CoreContentSections page="/roof-replacement-cost-florida" />

        <CoreProofStrip page="/roof-replacement-cost-florida" />

        <section className="mb-16">
          <h2 className="text-3xl font-bold text-white mb-8">Frequently Asked Questions About Florida Roof Costs</h2>
          <CoreFaqList page="/roof-replacement-cost-florida" />
        </section>

        {/* PR-278: second calculator link near the end */}
        <GetYourNumberCta position="end" />

        <section className="bg-gradient-to-br from-slate-900 to-slate-800 text-white rounded-2xl p-8 lg:p-12 text-center">
          <h2 className="text-3xl font-bold mb-4">Get Your Free Roof Replacement Estimate</h2>
          <p className="text-xl text-zinc-300 mb-8 max-w-2xl mx-auto">
            All Phase Construction USA provides free, detailed estimates for roof replacement in Broward County and Palm Beach County. We break down every cost so there are no surprises.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/contact" className="inline-flex items-center px-8 py-4 bg-yellow-500 text-white font-bold rounded-lg hover:bg-yellow-500 transition-colors text-lg">
              Get Free Estimate
            </Link>
            <Link to="/roof-cost-calculator" className="inline-flex items-center px-8 py-4 border-2 border-white text-white font-bold rounded-lg hover:bg-zinc-900/10 transition-colors text-lg">
              Try Our Cost Calculator
            </Link>
            <a href={cta.href} className="inline-flex items-center px-8 py-4 border-2 border-white text-white font-bold rounded-lg hover:bg-zinc-900/10 transition-colors text-lg">
              Call {cta.display}
            </a>
          </div>
          <p className="text-sm text-zinc-300 mt-4">Licensed & Insured | CCC-1331464 | CGC-1526236</p>
        </section>
      </div>
      </div>
    </>
  );
}
