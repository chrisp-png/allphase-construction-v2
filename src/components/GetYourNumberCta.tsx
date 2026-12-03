import { Link } from 'react-router-dom';
import { Calculator, ArrowRight } from 'lucide-react';

/**
 * PR-278: "Get your number" link to the roof cost calculator, used on the
 * cost pages (top of page and once near the end). Google's AI answers cite
 * these pages but readers rarely click through; the calculator is the page
 * that converts (Search Console "Generative AI features", Aug 31–Nov 30 2026).
 * Plain <Link> only: no form, no tracking, no phone number.
 */
export const COST_PAGE_BLOG_SLUGS = new Set<string>([
  'roof-replacement-cost-broward-county-2026',
  'roof-replacement-cost-palm-beach-county-2026',
  'tile-roof-cost-florida-2026',
]);

export default function GetYourNumberCta({ position }: { position: 'top' | 'end' }) {
  if (position === 'top') {
    return (
      <div className="my-6 rounded-xl border border-red-500/60 bg-red-600/10 p-5 flex flex-col sm:flex-row sm:items-center gap-4">
        <Calculator className="w-8 h-8 text-red-500 shrink-0" aria-hidden="true" />
        <p className="text-white text-lg leading-snug flex-1">
          <strong>Want your number, not an average?</strong>{' '}
          <span className="text-zinc-300">Our free calculator gives a price range for your home's size and the roof you want.</span>
        </p>
        <Link
          to="/roof-cost-calculator"
          className="inline-flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 text-white font-bold px-6 py-3 rounded-lg transition-colors whitespace-nowrap"
        >
          Get your number
          <ArrowRight className="w-5 h-5" aria-hidden="true" />
        </Link>
      </div>
    );
  }
  return (
    <div className="my-12 rounded-2xl bg-zinc-900 border border-zinc-700 p-8 text-center">
      <Calculator className="w-10 h-10 text-red-500 mx-auto mb-4" aria-hidden="true" />
      <h2 className="text-2xl md:text-3xl font-bold text-white mb-3">Get your number</h2>
      <p className="text-zinc-300 mb-6 max-w-2xl mx-auto">
        The prices on this page are ranges. The free calculator narrows them to your home: pick its size and the roof you want.
      </p>
      <Link
        to="/roof-cost-calculator"
        className="inline-flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 text-white font-bold px-8 py-4 rounded-lg transition-colors text-lg"
      >
        Open the roof cost calculator
        <ArrowRight className="w-5 h-5" aria-hidden="true" />
      </Link>
    </div>
  );
}
