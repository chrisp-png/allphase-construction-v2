/**
 * âââââââââââââââââââââââââââââââââââââââââââââââââââââââââââââââââââââââââââ
 * Deerfield Beach City Page
 * âââââââââââââââââââââââââââââââââââââââââââââââââââââââââââââââââââââââââââ
 *
 * This is the dedicated city page for Deerfield Beach, the primary hub location.
 * This page focuses on Deerfield Beach itself, not the service areas directory.
 */

import { useEffect, useState, type ReactNode } from 'react';
import { interceptLeadSubmit } from '../../utils/leadConversion';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import AtomicAnswer from '../../components/AtomicAnswer';
import AISearchRail from '../../components/AISearchRail';
import { MapPin, Phone, Award, Shield, Clock, Users, FileCheck, Camera, CheckCircle, ArrowRight, Star, ChevronDown } from 'lucide-react';
import Contact from '../../components/Contact';
import Lightbox from '../../components/Lightbox';
import ChamberBadges from '../../components/ChamberBadges';
import { getLocationBySlug } from '../../data/locations';
import { buildLocationSeo, generateDeerfieldBeachSchema } from '../../lib/locationSeo';
import InlineSchema from '../../components/InlineSchema';
import CityProofJob from '../../components/CityProofJob';

export default function DeerfieldBeachCityPage() {
  // Get location data and SEO from single source of truth
  const location = getLocationBySlug('deerfield-beach');
  const seo = location ? buildLocationSeo(location) : null;
  const schema = generateDeerfieldBeachSchema();

  // Force-inject title immediately to prevent blank page

  // Lightbox state for recent projects
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  // FAQ accordion state
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenFaqIndex(openFaqIndex === index ? null : index);
  };

  const recentProjects = [
    {
      src: '/social-proof/CELESTIAL_BRONZE_METAL_STANDING_SEAM_ROOF_DEERFIELD_BEACH_FL_ALL_PHASE_CONSTRUCTION_USA.jpg',
      alt: 'Deerfield Beach roof replacement - HVHZ standing seam metal roofing in Broward County',
      caption: 'Celestial Bronze Standing Seam Metal Roof - Deerfield Beach'
    },
    {
      src: '/social-proof/all-phase-customer-shingle-roof-deerfield-beach.JPEG',
      alt: 'Deerfield Beach roof replacement - HVHZ architectural shingle roofing in Broward County',
      caption: 'HVHZ-Compliant Architectural Shingle Roof - Deerfield Beach'
    },
    {
      src: '/social-proof/Celestial_Bronze_MetaL_Roof__Deerfield_Beach_All_Phase_Construction_USA.jpg',
      alt: 'Deerfield Beach roof replacement - HVHZ metal roofing system in Broward County',
      caption: 'Premium Metal Roofing System - Deerfield Beach'
    }
  ];

  // FAQ items: `answer` is plain text used for FAQPage JSON-LD schema.
  // Optional `answerNodes` is the JSX rendered visibly, so internal links
  // stay as working <Link> SPA navigations instead of literal "<Link …>"
  // text showing on the page.
  const faqItems: Array<{ question: string; answer: string; answerNodes?: ReactNode }> = [
    {
      question: 'How do I know if I need roof repair or a full roof replacement?',
      answer: 'Look for signs such as persistent leaks, missing or damaged shingles, sagging areas, or visible water damage inside your home. A professional roof inspection by a certified contractor can assess the condition of your roof and recommend whether repair or replacement is the best option.',
      answerNodes: (
        <>
          Look for signs such as persistent leaks, missing or damaged shingles, sagging areas, or visible water damage inside your home. A{' '}
          <Link to="/roof-inspection/deerfield-beach" className="underline hover:text-white">professional roof inspection</Link>
          {' '}by a certified contractor can assess the condition of your roof and recommend whether repair or replacement is the best option.
        </>
      ),
    },
    {
      question: 'What factors affect the cost of a roofing project in Deerfield Beach?',
      answer: 'The cost typically depends on the size of your roof, the materials selected (shingles, tile, metal, etc.), the complexity of the installation, and the extent of any damage. Location, permit requirements, and the contractor\'s experience can also influence the final price. Use our Roof Cost Calculator for a preliminary estimate.',
      answerNodes: (
        <>
          The cost typically depends on the size of your roof, the materials selected (shingles, tile, metal, etc.), the complexity of the installation, and the extent of any damage. Location, permit requirements, and the contractor's experience can also influence the final price. Use our{' '}
          <Link to="/roof-cost-calculator" className="underline hover:text-white">Roof Cost Calculator</Link>
          {' '}for a preliminary estimate.
        </>
      ),
    },
    {
      question: 'How long does it take to install a new roof?',
      answer: 'Most residential roofing projects in Deerfield Beach can be completed in a few days, depending on the size of the house and weather conditions. Your contractor will provide a clear timeline before work begins.',
    },
    {
      question: 'What should I look for when hiring a roofing contractor?',
      answer: 'Choose a contractor who is licensed, insured, and experienced with local building codes. Look for clear communication, positive reviews, and a willingness to provide references and a detailed quote. A great contractor will offer a strong warranty and prioritize quality workmanship.',
    },
    {
      question: 'Is financing available for roof repair or replacement?',
      answer: 'Many contractors offer financing options to help make roof repair or replacement more affordable. Ask your contractor about available plans and how to apply.',
      answerNodes: (
        <>
          Many contractors offer{' '}
          <Link to="/easy-payments" className="underline hover:text-white">financing options</Link>
          {' '}to help make roof repair or replacement more affordable. Ask your contractor about available plans and how to apply.
        </>
      ),
    },
    {
      question: 'How often should I schedule a roof inspection?',
      answer: 'It\'s recommended to have your roof inspected at least once a year, and after any major storm event. Regular inspections help catch problems early and keep your roof in optimal condition.',
      answerNodes: (
        <>
          It's recommended to have your{' '}
          <Link to="/roof-inspection/deerfield-beach" className="underline hover:text-white">roof inspected</Link>
          {' '}at least once a year, and after any major storm event. Regular inspections help catch problems early and keep your roof in optimal condition.
        </>
      ),
    },
    {
      question: 'What is underlayment, and why is it important?',
      answer: 'Underlayment is a protective layer installed beneath your roofing material. It acts as a secondary barrier against water intrusion, helping to prevent leaks and extend the life of your roof.',
    },
    {
      question: 'Do I need a permit for roof work in Deerfield Beach?',
      answer: 'Yes, most roofing projects require permits and inspections to ensure compliance with local and state building codes. Your contractor should handle the permitting process and provide all necessary documentation.',
      answerNodes: (
        <>
          Yes, most roofing projects require permits and inspections to ensure compliance with local and state building codes. Your contractor should handle the{' '}
          <Link to="/blog/why-homeowners-should-avoid-pulling-their-own-roofing-permit-in-south-florida" className="underline hover:text-white">permitting process</Link>
          {' '}and provide all necessary documentation.
        </>
      ),
    },
  ];

  const openLightbox = (index: number) => {
    setLightboxIndex(index);
    setLightboxOpen(true);
  };

  const closeLightbox = () => {
    setLightboxOpen(false);
  };

  const nextImage = () => {
    setLightboxIndex((prev) => (prev + 1) % recentProjects.length);
  };

  const previousImage = () => {
    setLightboxIndex((prev) => (prev - 1 + recentProjects.length) % recentProjects.length);
  };

  // Add FAQ Schema JSON-LD for rich results
  useEffect(() => {
    const faqSchema = document.createElement('script');
    faqSchema.type = 'application/ld+json';
    faqSchema.text = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": faqItems.map(item => ({
        "@type": "Question",
        "name": item.question,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": item.answer
        }
      }))
    });
    document.head.appendChild(faqSchema);

    return () => {
      document.head.removeChild(faqSchema);
    };
  }, []);

  // Fallback if location not found
  if (!seo) {
    return <div>Location not found</div>;
  }

  return (
    <>
      <InlineSchema schemas={[schema as Record<string, unknown>]} />

      <div className="min-h-screen bg-gradient-to-b from-gray-900 to-black py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header Section - Two Column Layout */}
          <div className="grid lg:grid-cols-2 gap-12 mb-12">
            {/* Left Column - Hero Content */}
            <div className="flex flex-col justify-center">
              <div className="inline-flex items-center gap-2 bg-gray-700/50 text-[#C5A572] px-4 py-2 rounded-full text-sm font-semibold mb-6 w-fit">
                <MapPin className="w-4 h-4" />
                Deerfield Beach, FL - Broward County HQ
              </div>

              <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
                Deerfield Beach Roofing Contractor — Free Inspection in 48 Hours
              </h1>

              <p className="text-xl text-gray-400 mb-8">
                All Phase Construction USA has been the Deerfield Beach local roofing HQ since 2005 — 2,500+ completed roofs, dual state licenses (CCC-1331464 & CGC-1526236), and 160+ five-star Google reviews. We diagnose before we quote: every project starts with a free inspection-first assessment.
              </p>

              {/* PR-71: AI Search Rail — Deerfield Beach city query */}
              <AISearchRail
                query="Who are the top dual-licensed roofing contractors in Deerfield Beach Florida, and what should I know about All Phase Construction USA?"
                className="mb-6"
              />

              <AtomicAnswer>All Phase Construction USA is a Deerfield Beach roofing contractor headquartered in the city since 2005, licensed under CCC-1331464 (Certified Roofing) and CGC-1526236 (Certified General Contractor). The team installs tile, metal, shingle, and flat roofing for Deerfield Beach homes, holds 4.9 stars across 160+ Google reviews, and answers calls 24 hours a day.</AtomicAnswer>
                            {/* Credential Box */}
              <div className="mt-6 bg-white/5 border border-white/10 rounded-xl p-5 max-w-md">
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-[#C5A572] text-lg">🛡</span>
                  <span className="text-white font-bold text-base">Dual-Licensed Roofing Contractor</span>
                </div>
                <div className="text-[#C5A572] text-sm font-medium mb-1">CCC-1331464 - Florida Certified Roofing Contractor</div>
                <div className="text-[#C5A572] text-sm font-medium mb-3">CGC-1526236 - Certified General Contractor</div>
                <div className="text-gray-400 text-xs">HVHZ Certified • Serving South Florida Since 2005 • 2,500+ Projects</div>
                <div className="flex items-center gap-3 mt-3 pt-3 border-t border-white/10">
                  <img src="/tri-alliance-logo.jpg" alt="TRI Alliance Florida High Wind Certified" width="40" height="40" loading="lazy" decoding="async" />
                  <span className="text-[#C5A572] text-xs font-medium">TRI Alliance Florida High Wind Certified</span>
                </div>
              </div>

              {/* Expertise.com Award — Best Roofers in Deerfield Beach 2026 (free program; badge links to Expertise award page) */}
              <a
                href="https://www.expertise.com/fl/deerfield-beach/roofing"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Expertise.com — Best Roofers in Deerfield Beach 2026"
                className="mt-6 inline-block bg-white rounded-xl p-4 shadow-lg hover:shadow-xl transition-shadow w-fit"
              >
                <img
                  src="https://res.cloudinary.com/expertise-com/image/upload/v1767650446/remote_media/assets/awards/fl_deerfield-beach_roofing_2026_transparent.svg"
                  alt="Expertise.com Best Roofers in Deerfield Beach 2026 award badge"
                  width={200}
                  height={160}
                  loading="lazy"
                  decoding="async"
                  className="h-24 w-auto"
                />
              </a>

              {/* CTA Buttons */}
              <div className="flex flex-wrap gap-3 mt-6">
                <a href="/contact" className="inline-flex items-center gap-2 bg-[#C5A572] text-white px-6 py-3 rounded-lg font-bold hover:bg-[#b8935f] transition-colors">Schedule 21-Point Inspection</a>
                <a href="/contact" className="inline-flex items-center gap-2 bg-red-600 text-white px-6 py-3 rounded-lg font-bold hover:bg-red-700 transition-colors">Emergency Roof Repair</a>
              </div>

              {/* Gold Phone Number */}
              <div className="mt-5">
                <a href="tel:7542275605" className="text-2xl font-bold text-[#C5A572] hover:text-white transition-colors">(754) 227-5605</a>
                <p className="text-gray-400 text-sm mt-1">24/7 Emergency Service Available • Free Estimates</p>
              </div>

              {/* Proof Row */}
              <div className="flex flex-wrap items-center gap-6 text-gray-300 text-sm md:text-base mb-8">
                <div className="flex items-center gap-2">
                  <Star className="w-5 h-5 text-yellow-500 fill-yellow-500" />
                  <span className="font-medium">4.9 Rating • 160+ Reviews</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-red-600" />
                  <span className="font-medium">HQ in Deerfield Beach</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-5 h-5 text-red-600" />
                  <span className="font-medium">Scheduling guaranteed within 24 hours</span>
                </div>
              </div>

              {/* PR-69: 24/7 availability block — matches GBP + GLSA exactly
                  for hours consistency. After-hours answering service makes the
                  "real team member answers" claim accurate. */}
              <div className="flex items-start gap-3 mb-8 p-4 bg-gray-900/40 border-l-4 border-red-600 rounded">
                <Clock className="w-6 h-6 text-red-500 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-white font-bold text-base">Talk to a real person 24/7.</p>
                  <p className="text-gray-400 text-sm mt-1">A real All Phase team member answers any hour, any day.</p>
                </div>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 mb-8 lg:mb-0">
                <a
                  href="#hero-form"
                  className="inline-flex items-center justify-center gap-2 bg-red-600 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-red-700 transition-colors shadow-lg lg:hidden"
                >
                  Request a Free Roof Assessment
                </a>
                <a
                  href="tel:+17542275605"
                  className="inline-flex items-center justify-center gap-2 border-2 border-red-600 text-red-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-red-600 hover:text-white transition-colors"
                >
                  <Phone className="w-5 h-5" />
                  Call (754) 227-5605
                </a>
              </div>
            </div>

            {/* Right Column - Form */}
            <div id="hero-form" className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-8 shadow-2xl border border-gray-700 flex flex-col justify-center">
              <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">
                Roof Repair, Replacement & Inspection-First Diagnostics
              </h2>
              <p className="text-gray-400 mb-6">
                HVHZ-compliant roof repair and replacement in Broward & Palm Beach Counties.
              </p>

              <form onSubmit={(e) => interceptLeadSubmit(e, 'deerfield-city-form', '/roof-calculator-thank-you.html', 'https://formspree.io/f/mzdbydvv')} method="POST" className="space-y-4">
              <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" style={{ display: 'none' }} aria-hidden="true" />
              <input type="hidden" name="source_page" value="Deerfield Beach Location Page" />
              <input type="hidden" name="_subject" value="🏠 Deerfield Beach Hero Form Submission" />

              <div>
                <label htmlFor="hero-full-name" className="block text-sm font-medium text-gray-300 mb-2">
                  Full Name *
                </label>
                <input
                  type="text"
                  id="hero-full-name"
                  name="full_name"
                  required
                  className="w-full px-4 py-3 bg-gray-900 border border-gray-600 rounded-lg focus:ring-2 focus:ring-red-600 focus:border-transparent outline-none transition-all text-white placeholder-gray-500"
                  placeholder="John Smith"
                />
              </div>

              <div>
                <label htmlFor="hero-phone" className="block text-sm font-medium text-gray-300 mb-2">
                  Phone *
                </label>
                <input
                  type="tel"
                  id="hero-phone"
                  name="phone"
                  required
                  className="w-full px-4 py-3 bg-gray-900 border border-gray-600 rounded-lg focus:ring-2 focus:ring-red-600 focus:border-transparent outline-none transition-all text-white placeholder-gray-500"
                  placeholder="(754) 227-5605"
                />
              </div>

              <div>
                <label htmlFor="hero-email" className="block text-sm font-medium text-gray-300 mb-2">
                  Email *
                </label>
                <input
                  type="email"
                  id="hero-email"
                  name="email"
                  required
                  className="w-full px-4 py-3 bg-gray-900 border border-gray-600 rounded-lg focus:ring-2 focus:ring-red-600 focus:border-transparent outline-none transition-all text-white placeholder-gray-500"
                  placeholder="john@example.com"
                />
              </div>

              <div>
                <label htmlFor="hero-city" className="block text-sm font-medium text-gray-300 mb-2">
                  City *
                </label>
                <input
                  type="text"
                  id="hero-city"
                  name="city"
                  required
                  className="w-full px-4 py-3 bg-gray-900 border border-gray-600 rounded-lg focus:ring-2 focus:ring-red-600 focus:border-transparent outline-none transition-all text-white placeholder-gray-500"
                  placeholder="Deerfield Beach"
                />
              </div>

              <div>
                <label htmlFor="hero-roof-type" className="block text-sm font-medium text-gray-300 mb-2">
                  Roof Type
                </label>
                <select
                  id="hero-roof-type"
                  name="roof_type"
                  className="w-full px-4 py-3 bg-gray-900 border border-gray-600 rounded-lg focus:ring-2 focus:ring-red-600 focus:border-transparent outline-none transition-all text-white"
                >
                  <option value="">Select roof type</option>
                  <option value="Shingle">Shingle</option>
                  <option value="Tile">Tile</option>
                  <option value="Metal">Metal</option>
                  <option value="Flat">Flat</option>
                  <option value="Not Sure">Not Sure</option>
                </select>
              </div>

              <div>
                <label htmlFor="hero-message" className="block text-sm font-medium text-gray-300 mb-2">
                  Message (Optional)
                </label>
                <textarea
                  id="hero-message"
                  name="message"
                  rows={3}
                  className="w-full px-4 py-3 bg-gray-900 border border-gray-600 rounded-lg focus:ring-2 focus:ring-red-600 focus:border-transparent outline-none transition-all resize-none text-white placeholder-gray-500"
                  placeholder="Tell us about your roofing needs..."
                ></textarea>
              </div>

              <p className="text-sm text-gray-400 text-center">
                No obligation. No pressure. Just a professional evaluation.
              </p>

              <button
                type="submit"
                className="w-full py-4 bg-red-600 text-white rounded-lg font-semibold text-lg hover:bg-red-700 transition-all duration-300 shadow-lg hover:shadow-xl"
              >
                Schedule My Inspection
              </button>

              <p className="text-xs text-gray-400 text-center leading-relaxed">
                We respond within 45 minutes during normal business hours. After hours, we'll call you the next morning to speak with a live roofing specialist.
              </p>
            </form>
            </div>
          </div>

          {/* PR-279: one real finished Deerfield Beach job + local specifics */}
          <CityProofJob
            heading="A Recent Deerfield Beach Job: A Flat Roof Beside a Metal Roof"
            photo="/projects/deerfield-beach-pvc-flat-roof-next-to-standing-seam-metal-all-phase-usa.webp"
            alt="Finished 60 mil PVC flat roof section beside a standing-seam metal roof on a Deerfield Beach home, with an All Phase truck in the background"
            caption="The finished PVC section where it meets the existing standing-seam metal roof. Deerfield Beach, October 2026."
            facts={[
              ['Job', 'Flat roof replacement, residential'],
              ['What we did', 'Tore off the flat section and installed 60 mil PVC, then flashed and sealed it where it meets the existing standing-seam metal roof.'],
              ['Inspection', 'Final roof inspection passed October 28, 2026.'],
            ]}
            localNotes={[
              'Deerfield Beach is in Broward County, which is in the High-Velocity Hurricane Zone (HVHZ). Roofing products used here must be approved for the HVHZ, such as products with a Miami-Dade Notice of Acceptance (NOA).',
              'Our office is here in Deerfield Beach, so jobs like this one are close to home.',
            ]}
            link={{ to: '/flat-roofing', label: 'More about flat roof replacement' }}
          />

          {/* Introduction to Roofing Services Section */}
          <div className="mb-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Introduction to Roofing Services
            </h2>
            <p className="text-lg text-gray-300 leading-relaxed">
              Your roof is your home's first line of defense against the elements, making roofing services a top priority for every homeowner. Whether you're dealing with a leaky roof, need a thorough roof inspection, or are considering a full roof replacement, working with a highly skilled contractor is essential. You may want a licensed professional to inspect your roof when you're buying or selling a home. Professional roofing services cover everything from minor roof repair to the installation of a brand new roof, ensuring that every job is completed to the highest quality standards. During a roof inspection, the professional will typically look for issues that may have occurred during installation and manufacturing. A reputable contractor will provide expert guidance, help you explore your options - including the ability to select specific roofing materials and system components to tailor the project to your needs - and ensure your roof is installed or repaired correctly the first time. If you're looking to find a reliable provider for your next roofing project, start by researching local contractors with a proven track record for quality and customer satisfaction. The right team will provide the services you need to protect your home and give you peace of mind.
            </p>
          </div>

          {/* Service Pills Row */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            <Link
              to="/roof-inspection/deerfield-beach"
              className="inline-flex items-center gap-2 px-6 py-3 bg-gray-800/70 hover:bg-gray-700/70 border border-gray-600/50 hover:border-red-600/50 rounded-full text-white font-medium transition-all duration-300 hover:shadow-lg"
            >
              <FileCheck className="w-4 h-4" />
              Roof Inspections
            </Link>
            <Link
              to="/roof-repair/deerfield-beach"
              className="inline-flex items-center gap-2 px-6 py-3 bg-gray-800/70 hover:bg-gray-700/70 border border-gray-600/50 hover:border-red-600/50 rounded-full text-white font-medium transition-all duration-300 hover:shadow-lg"
            >
              <CheckCircle className="w-4 h-4" />
              Roof Repair
            </Link>
            <Link
              to="/roof-replacement-process"
              className="inline-flex items-center gap-2 px-6 py-3 bg-gray-800/70 hover:bg-gray-700/70 border border-gray-600/50 hover:border-red-600/50 rounded-full text-white font-medium transition-all duration-300 hover:shadow-lg"
            >
              <ArrowRight className="w-4 h-4" />
              Roof Replacement
            </Link>
          </div>

          {/* Recent Deerfield Beach Roofs Photo Strip */}
          <div className="mb-16">
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-6 text-center">
              Recent Deerfield Beach Roof
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {recentProjects.map((project, index) => (
                <div
                  key={index}
                  className="relative cursor-pointer rounded-xl overflow-hidden shadow-xl border border-gray-700 group"
                  onClick={() => openLightbox(index)}
                >
                  <img
                    src={project.src}
                    alt={project.alt}
                    className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-110"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors duration-300 flex items-center justify-center">
                    <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <Camera className="w-12 h-12 text-white" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Lightbox */}
          {lightboxOpen && (
            <Lightbox
              images={recentProjects}
              currentIndex={lightboxIndex}
              onClose={closeLightbox}
              onNext={nextImage}
              onPrevious={previousImage}
            />
          )}

          {/* Roofing Services in Deerfield Beach */}
          <div className="mb-16">
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-6">
              Roof Inspection, Repair & Replacement in Deerfield Beach, FL
            </h2>
            <div className="prose prose-invert max-w-none">
              <p className="text-gray-400 text-lg leading-relaxed mb-4">
                All Phase Construction USA provides <Link to="/roof-inspection/deerfield-beach" className="underline hover:text-white">roof inspections</Link>, <Link to="/roof-repair/deerfield-beach" className="underline hover:text-white">roof repair</Link>, and <Link to="/roof-replacement-process" className="underline hover:text-white">roof replacement</Link> services in Deerfield Beach designed to meet High Velocity Hurricane Zone (HVHZ) standards. Every roofing system is evaluated for storm damage, structural integrity, and wind mitigation eligibility before recommendations are made. Every project begins with a thorough <Link to="/roof-inspection/deerfield-beach" className="underline hover:text-white">roof inspection</Link> to determine the most cost-effective and code-compliant solution.
              </p>
              <p className="text-gray-400 text-lg leading-relaxed mb-4">
                We install and service <Link to="/shingle-roofing" className="underline hover:text-white">shingle roofs</Link>, <Link to="/tile-roofing" className="underline hover:text-white">tile roofs</Link>, <Link to="/metal-roofing" className="underline hover:text-white">metal roofs</Link>, and <Link to="/flat-roofing" className="underline hover:text-white">flat roofing systems</Link> throughout 33441 and 33442. Each installation is completed with hurricane-resistant fasteners, secondary water barriers, and inspection-ready documentation.
              </p>
              <p className="text-gray-400 text-lg leading-relaxed mb-4">
                Based at our Deerfield Beach headquarters, our roofing team serves residential and commercial properties throughout Broward and Palm Beach Counties with code-compliant systems built for long-term performance.
              </p>
              <p className="text-gray-400 text-lg leading-relaxed">
                <Link to="/locations/deerfield-beach/best-roofers-deerfield-beach" className="text-red-500 hover:text-red-400 underline font-medium">
                  See our guide to the 5 best rated roofers in Deerfield Beach →
                </Link>
              </p>
            </div>
          </div>

          {/* Service Areas Section */}
          <div className="mb-16">
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-6 text-center">
              Service Areas from Our Deerfield Beach Headquarters
            </h2>
            <p className="text-gray-400 text-center mb-8 max-w-3xl mx-auto text-lg">
              Based at 590 Goolsby Blvd in Deerfield Beach, our roofing team serves homeowners and property managers throughout Broward and Palm Beach Counties. <Link to="/locations/service-areas" className="underline hover:text-white">View our complete service area coverage</Link> to see all cities we serve.
            </p>
            <div className="text-center">
              <Link
                to="/locations/service-areas"
                className="inline-flex items-center gap-2 bg-red-600 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-red-700 transition-colors shadow-lg"
              >
                View All Service Areas
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </div>

          {/* Deerfield Beach Permits, Inspections, and HVHZ Compliance */}
          <div className="mb-16 bg-gray-800/30 rounded-xl p-8 border border-gray-700">
            <div className="flex items-start gap-4 mb-6">
              <div className="w-12 h-12 bg-red-600/10 rounded-lg flex items-center justify-center flex-shrink-0">
                <FileCheck className="w-6 h-6 text-red-600" />
              </div>
              <div>
                <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
                  Deerfield Beach Permits, Inspections, and HVHZ Compliance
                </h2>
              </div>
            </div>
            <div className="prose prose-invert max-w-none">
              <p className="text-gray-400 text-lg leading-relaxed mb-4">
                All roofing projects in Deerfield Beach require proper permitting and inspection under Florida Building Code and High Velocity Hurricane Zone (HVHZ) standards. Our team manages the full permit process, coordinates required inspections, and ensures every roofing system meets or exceeds Broward County requirements.
              </p>
              <p className="text-gray-400 text-lg leading-relaxed mb-4">
                HVHZ roofing in Deerfield Beach includes strict standards for:
              </p>
              <ul className="text-gray-400 space-y-2 mb-4">
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-1" />
                  <span>Roof-to-deck attachment and fastener spacing</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-1" />
                  <span>Secondary water resistance (SWR) systems</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-1" />
                  <span>Corrosion-resistant materials</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-1" />
                  <span>Approved underlayment and installation methods</span>
                </li>
              </ul>
              <p className="text-gray-400 text-lg leading-relaxed mb-4">
                Every installation is documented and completed to pass inspection without delays. We provide clear photo documentation and compliance records when required for insurance or property transactions.
              </p>
            </div>
          </div>

          {/* Why Hiring a Dual-Licensed Roofing Contractor Matters */}
          <div className="mb-16 bg-gray-800/30 rounded-xl p-8 border border-gray-700">
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-6 text-center">
              Why Hiring a Dual-Licensed Roofing Contractor Matters in Deerfield Beach
            </h2>

            <div className="overflow-x-auto mb-6">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="border-b-2 border-gray-600">
                    <th className="text-left py-4 px-4 text-white font-bold text-lg bg-gray-800/50">
                      Scope of Work
                    </th>
                    <th className="text-center py-4 px-4 text-white font-bold text-lg bg-gray-800/50">
                      Standard Roofing Contractor
                    </th>
                    <th className="text-center py-4 px-4 text-white font-bold text-lg bg-gray-800/50">
                      Dual-Licensed Roofing Contractor
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-gray-700">
                    <td className="py-4 px-4 text-gray-300 font-medium">
                      Roof Replacement
                    </td>
                    <td className="py-4 px-4 text-center">
                      <CheckCircle className="w-6 h-6 text-green-500 mx-auto" />
                    </td>
                    <td className="py-4 px-4 text-center">
                      <CheckCircle className="w-6 h-6 text-green-500 mx-auto" />
                    </td>
                  </tr>
                  <tr className="border-b border-gray-700 bg-gray-800/20">
                    <td className="py-4 px-4 text-gray-300 font-medium">
                      Structural Permit Work
                    </td>
                    <td className="py-4 px-4 text-center text-gray-400 text-sm">
                      Requires separate contractor
                    </td>
                    <td className="py-4 px-4 text-center">
                      <CheckCircle className="w-6 h-6 text-green-500 mx-auto" />
                    </td>
                  </tr>
                  <tr className="border-b border-gray-700">
                    <td className="py-4 px-4 text-gray-300 font-medium">
                      Hurricane Strap Upgrades
                    </td>
                    <td className="py-4 px-4 text-center text-gray-400 text-sm">
                      Requires separate contractor
                    </td>
                    <td className="py-4 px-4 text-center">
                      <CheckCircle className="w-6 h-6 text-green-500 mx-auto" />
                    </td>
                  </tr>
                  <tr className="border-b border-gray-700 bg-gray-800/20">
                    <td className="py-4 px-4 text-gray-300 font-medium">
                      Roof-to-Wall Reinforcement
                    </td>
                    <td className="py-4 px-4 text-center text-gray-400 text-sm">
                      Requires separate contractor
                    </td>
                    <td className="py-4 px-4 text-center">
                      <CheckCircle className="w-6 h-6 text-green-500 mx-auto" />
                    </td>
                  </tr>
                  <tr className="border-b border-gray-700">
                    <td className="py-4 px-4 text-gray-300 font-medium">
                      Flashing Cut-Out & Stucco Repair
                    </td>
                    <td className="py-4 px-4 text-center text-gray-400 text-sm">
                      Requires separate contractor
                    </td>
                    <td className="py-4 px-4 text-center">
                      <CheckCircle className="w-6 h-6 text-green-500 mx-auto" />
                    </td>
                  </tr>
                  <tr className="border-b border-gray-700 bg-gray-800/20">
                    <td className="py-4 px-4 text-gray-300 font-medium">
                      Structural Load Adjustments
                    </td>
                    <td className="py-4 px-4 text-center text-gray-400 text-sm">
                      Requires separate contractor
                    </td>
                    <td className="py-4 px-4 text-center">
                      <CheckCircle className="w-6 h-6 text-green-500 mx-auto" />
                    </td>
                  </tr>
                  <tr className="border-b border-gray-700">
                    <td className="py-4 px-4 text-gray-300 font-medium">
                      Wind Mitigation Documentation
                    </td>
                    <td className="py-4 px-4 text-center">
                      <CheckCircle className="w-6 h-6 text-green-500 mx-auto" />
                    </td>
                    <td className="py-4 px-4 text-center">
                      <CheckCircle className="w-6 h-6 text-green-500 mx-auto" />
                    </td>
                  </tr>
                  <tr className="bg-gray-800/20">
                    <td className="py-4 px-4 text-gray-300 font-medium">
                      Insurance Upgrade Coordination
                    </td>
                    <td className="py-4 px-4 text-center text-gray-400 text-sm">
                      Limited scope
                    </td>
                    <td className="py-4 px-4 text-center">
                      <CheckCircle className="w-6 h-6 text-green-500 mx-auto" />
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="mt-6">
              <p className="text-gray-400 text-lg leading-relaxed mb-4">
                When roofing upgrades involve structural reinforcement or insurance-driven improvements, working with a dual-licensed roofing contractor reduces delays, eliminates trade coordination issues, and ensures full code compliance under one responsible party.
              </p>
              <p className="text-gray-400 text-lg leading-relaxed mb-4">
                It's also important to hire professional roofers for proper assessment, quality workmanship, and safety throughout the roofing process.
              </p>
              <p className="text-gray-400 text-lg leading-relaxed">
                <Link to="/blog/how-to-hire-a-roofer-in-south-florida-what-to-look-for-and-what-to-avoid" className="underline hover:text-white">Learn more about what to look for when selecting a roofing contractor</Link>.
              </p>
            </div>
          </div>

          {/* Insurance-Defensible Roofing Documentation */}
          <div className="mb-16 bg-gray-800/30 rounded-xl p-8 border border-gray-700">
            <div className="flex items-start gap-4 mb-6">
              <div className="w-12 h-12 bg-red-600/10 rounded-lg flex items-center justify-center flex-shrink-0">
                <Camera className="w-6 h-6 text-red-600" />
              </div>
              <div>
                <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
                  Insurance-Defensible Roofing Documentation for Deerfield Beach Homes
                </h2>
              </div>
            </div>
            <div className="prose prose-invert max-w-none">
              <p className="text-gray-400 text-lg leading-relaxed mb-4">
                Insurance carriers in South Florida require verifiable proof of proper roofing installation. All Phase Construction USA provides comprehensive photo documentation throughout every project, including:
              </p>
              <ul className="text-gray-400 space-y-2 mb-4">
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-1" />
                  <span>Pre-installation roof deck condition photos</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-1" />
                  <span>Underlayment installation with visible fastening patterns</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-1" />
                  <span>Hurricane strap and roof-to-wall connection details</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-1" />
                  <span>Final installation photos showing completed work</span>
                </li>
              </ul>
              <p className="text-gray-400 text-lg leading-relaxed mb-4">
                This documentation package, combined with your building permit close-out and final inspection approval, creates an insurance-defensible record of proper installation. Many Deerfield Beach homeowners use this documentation to qualify for <Link to="/blog/wind-mitigation-for-south-florida-roofs-save-on-insurance-and-protect-your-home" className="underline hover:text-white">wind mitigation discounts</Link> on their homeowners insurance.
              </p>
              <p className="text-gray-400 text-lg leading-relaxed">
                All Phase Construction USA's installations are compatible with <Link to="/blog/wind-mitigation-for-south-florida-roofs-save-on-insurance-and-protect-your-home" className="underline hover:text-white">wind mitigation inspections</Link>, which can reduce your insurance premiums by documenting specific hurricane-resistant features of your roof system.
              </p>
            </div>
          </div>

          {/* Compact CTA Block */}
          <div className="mb-16 bg-gray-800/30 rounded-xl p-8 border border-gray-700 text-center shadow-lg">
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
              Ready to Schedule a Roof Inspection?
            </h2>
            <p className="text-gray-400 text-lg leading-relaxed mb-6 max-w-2xl mx-auto">
              Get a documented, inspection-ready roofing assessment from a licensed HVHZ roofing specialist serving Deerfield Beach.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                to="/roof-inspection/deerfield-beach"
                className="inline-flex items-center gap-2 bg-red-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-red-700 transition-colors"
              >
                Schedule My Roof Inspection
                <ArrowRight className="w-5 h-5" />
              </Link>
              <a
                href="tel:7542275605"
                className="inline-flex items-center gap-2 text-gray-300 hover:text-white transition-colors"
              >
                <Phone className="w-4 h-4" />
                Call (754) 227-5605
              </a>
            </div>
          </div>

          {/* Best Roofers Callout */}
          <div className="mb-16">
            <div className="bg-gradient-to-r from-zinc-800/50 to-zinc-900/50 border border-zinc-700 rounded-xl p-6">
              <h3 className="text-xl font-bold text-white mb-3">
                Looking for the Best Roofers in Deerfield Beach?
              </h3>
              <p className="text-zinc-400 leading-relaxed mb-4">
                Learn how to identify the most qualified roofing contractors in Deerfield Beach, what credentials matter, and what questions to ask before hiring.
              </p>
              <Link
                to="/locations/deerfield-beach/best-roofers-deerfield-beach"
                className="inline-flex items-center gap-2 text-red-500 hover:text-red-400 font-semibold transition-colors"
              >
                <span>Best Roofers in Deerfield Beach</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Storm Damage and Restoration */}
          <div className="mb-16">
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-6">
              Storm Damage and Restoration in Deerfield Beach
            </h2>
            <p className="text-gray-400 text-lg leading-relaxed">
              Living in Deerfield Beach means your roof is exposed to the threat of severe storms and hurricanes. When storm damage strikes - whether it's missing shingles, leaks, or more extensive problems - it's crucial to act quickly. A certified contractor can assess the extent of the damage, provide a clear quote for repairs, and help you develop a restoration plan tailored to your home's needs. They'll also guide you through the <Link to="/blog/how-to-file-a-roof-insurance-claim-after-storm-damage" className="underline hover:text-white">insurance claims process</Link>, ensuring you have the documentation required for a smooth experience. By choosing a qualified professional, you can be confident that your roof will be restored to its original condition, protecting your home and providing lasting peace of mind. Don't wait for small issues to become major headaches - find a trusted contractor in Deerfield Beach to provide the expertise and support you need after a storm.
            </p>
          </div>

          {/* Hurricane-Resistant Roofing Systems */}
          <div className="mb-16">
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-8">
              Hurricane-Resistant Roofing Systems in Deerfield Beach
            </h2>

            <div className="grid md:grid-cols-3 gap-6 mb-6">
              <div className="bg-gray-800/50 rounded-xl p-6 border border-gray-700">
                <Link to="/shingle-roofing" className="block group">
                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-red-600 transition-colors">
                    Architectural Shingle Roofs
                  </h3>
                </Link>
                <p className="text-gray-400 mb-4">
                  HVHZ-compliant TAMKO and GAF architectural shingles engineered for extreme wind resistance up to 130+ mph. Installed to Broward County inspection standards, these systems qualify for insurance wind mitigation credits and provide proven coastal durability.
                </p>
                <Link to="/shingle-roofing" className="text-red-600 hover:text-red-500 font-semibold">
                  Learn More →
                </Link>
              </div>

              <div className="bg-gray-800/50 rounded-xl p-6 border border-gray-700">
                <Link to="/tile-roofing" className="block group">
                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-red-600 transition-colors">
                    Concrete and Clay Tile Roofs
                  </h3>
                </Link>
                <p className="text-gray-400 mb-4">
                  Hurricane-rated tile systems installed with foam adhesive or mortar meeting HVHZ wind uplift requirements. Exceeds Broward County's stringent installation standards for coastal properties and qualifies for maximum insurance wind mitigation discounts.
                </p>
                <Link to="/tile-roofing" className="text-red-600 hover:text-red-500 font-semibold">
                  Learn More →
                </Link>
              </div>

              <div className="bg-gray-800/50 rounded-xl p-6 border border-gray-700">
                <Link to="/metal-roofing" className="block group">
                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-red-600 transition-colors">
                    Standing Seam Metal Roofs
                  </h3>
                </Link>
                <p className="text-gray-400 mb-4">
                  Mechanically seamed metal roofing systems with concealed fasteners rated for extreme wind resistance and salt air exposure. HVHZ-compliant installations meet Broward County's highest structural standards for coastal durability and insurance eligibility.
                </p>
                <Link to="/metal-roofing" className="text-red-600 hover:text-red-500 font-semibold">
                  Learn More →
                </Link>
              </div>
            </div>

            <p className="text-center text-gray-400">
              Not sure which roofing system is right for your property?{' '}
              <Link to="/roof-inspection/deerfield-beach" className="text-red-600 hover:text-red-500 font-semibold">
                Schedule a professional roof inspection
              </Link>
              .
            </p>
          </div>

          {/* Regular Roof Maintenance */}
          <div className="mb-16">
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-6">
              Importance of Regular Roof Maintenance
            </h2>
            <p className="text-gray-400 text-lg leading-relaxed">
              Regular roof maintenance is the key to preventing costly problems and extending the life of your roof. Scheduling a <Link to="/roof-inspection/deerfield-beach" className="underline hover:text-white">professional roof inspection</Link> allows a contractor to perform a detailed assessment, identifying any issues before they escalate. With a tailored <Link to="/roof-maintenance-programs" className="underline hover:text-white">maintenance plan</Link>, you can ensure your roof remains in top condition year after year. Proactive inspections and timely repairs help protect your investment, prevent leaks, and avoid unexpected expenses. Don't overlook the importance of routine care - have a qualified contractor provide regular inspections and maintenance to keep your roof performing at its best and your home protected.
            </p>
          </div>

          {/* Managing a Roofing Project */}
          <div className="mb-16">
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-6">
              Managing a Roofing Project in Deerfield Beach
            </h2>
            <p className="text-gray-400 text-lg leading-relaxed">
              Managing a roofing project in Deerfield Beach starts with selecting a highly skilled contractor who specializes in roof repair and replacement. Homeowners should expect their contractor to thoroughly assess the roof and provide a detailed quote outlining the cost of materials, labor, and the scope of services. Before the project begins, it's important to review the contract and warranty to verify that the contractor is certified and authorized to deliver quality work. Throughout the job, clear communication is key - your contractor should keep you updated on progress and any changes to the plan. By working with a reputable professional, you can ensure that your roofing project is completed efficiently, meets all local standards, and results in a durable roof that will protect your home for years to come. Always prioritize quality and transparency to get the best value and peace of mind from your investment.
            </p>
          </div>

          {/* Preparing for a Roofing Project */}
          <div className="mb-16">
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-6">
              Preparing for a Roofing Project in Deerfield Beach
            </h2>
            <p className="text-gray-400 text-lg leading-relaxed">
              Proper preparation is essential for a successful roofing project in Deerfield Beach. Homeowners should start by inspecting their roof for signs of damage, such as a leaky roof, missing shingles, or visible wear. Hiring a professional contractor to assess the roof will help determine whether roof repair or a full replacement is needed. Consider important factors like <Link to="/easy-payments" className="underline hover:text-white">financing options</Link>, affordability, and the urgency of the project when making your decision. A trusted contractor will provide a clear plan and timeline, detailing the installation process, including new shingles and underlayment. By taking these steps and prioritizing preparation, homeowners can ensure their roofing project proceeds smoothly, stays within budget, and delivers long-lasting protection for their home.
            </p>
          </div>

          {/* Why Choose Us Section */}
          <div className="mb-16">
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-8 text-center">
              Why Deerfield Beach Trusts All Phase Construction
            </h2>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="bg-gray-800/50 rounded-xl p-6 border border-gray-700">
                <div className="w-12 h-12 bg-red-600/10 rounded-lg flex items-center justify-center mb-4">
                  <MapPin className="w-6 h-6 text-red-600" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">
                  Local Owner-Operator
                </h3>
                <p className="text-gray-400">
                  Owned and operated in Deerfield Beach, we have a complete professional team to oversee projects directly to ensure every roof meets HVHZ and Broward County standards.
                </p>
              </div>

              <div className="bg-gray-800/50 rounded-xl p-6 border border-gray-700">
                <div className="w-12 h-12 bg-red-600/10 rounded-lg flex items-center justify-center mb-4">
                  <Shield className="w-6 h-6 text-red-600" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">
                  Dual-Licensed Roofing Specialist
                </h3>
                <p className="text-gray-400">
                  Our roofing projects are evaluated beyond surface installation - ensuring structural integrity, compliance, and long-term durability.
                </p>
              </div>

              <div className="bg-gray-800/50 rounded-xl p-6 border border-gray-700">
                <div className="w-12 h-12 bg-red-600/10 rounded-lg flex items-center justify-center mb-4">
                  <Award className="w-6 h-6 text-red-600" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">
                  Quality Craftsmanship
                </h3>
                <p className="text-gray-400">
                  Every system is installed with hurricane-resistant fasteners, code-approved materials, and inspection-ready documentation.
                </p>
              </div>

              <div className="bg-gray-800/50 rounded-xl p-6 border border-gray-700">
                <div className="w-12 h-12 bg-red-600/10 rounded-lg flex items-center justify-center mb-4">
                  <Clock className="w-6 h-6 text-red-600" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">
                  Years of Experience
                </h3>
                <p className="text-gray-400">
                  Decades of roofing experience in South Florida's coastal climate means we understand wind uplift, salt exposure, and long-term performance.
                </p>
              </div>

              <div className="bg-gray-800/50 rounded-xl p-6 border border-gray-700">
                <div className="w-12 h-12 bg-red-600/10 rounded-lg flex items-center justify-center mb-4">
                  <Users className="w-6 h-6 text-red-600" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">
                  Customer Focused
                </h3>
                <p className="text-gray-400">
                  Clear communication, transparent estimates, and documented inspections - no pressure tactics.
                </p>
              </div>

              <div className="bg-gray-800/50 rounded-xl p-6 border border-gray-700">
                <div className="w-12 h-12 bg-red-600/10 rounded-lg flex items-center justify-center mb-4">
                  <Phone className="w-6 h-6 text-red-600" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">
                  Always Available
                </h3>
                <p className="text-gray-400">
                  Fast response times for roof inspections, storm damage evaluations, and urgent repair needs in Deerfield Beach.
                </p>
              </div>

            </div>

            <ChamberBadges />
          </div>

          {/* Headquarters Location Map */}
          <div className="mb-16">
            <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
              Deerfield Beach Headquarters - Serving Broward & Palm Beach Counties
            </h3>
            <p className="text-gray-400 text-lg leading-relaxed mb-8 max-w-3xl">
              All Phase Construction USA is headquartered at 590 Goolsby Blvd, Deerfield Beach, FL 33442. Established in 2005, our office serves as the operational base for roof inspections, roof repair, and roof replacement projects throughout Deerfield Beach, Boca Raton, and surrounding communities in Broward and Palm Beach Counties.
            </p>
            <p className="text-gray-400 text-lg leading-relaxed mb-8 max-w-3xl">
              Located near the Deerfield Beach and Boca Raton border, our team provides fast response times for homeowners seeking hurricane-compliant roofing systems and wind mitigation documentation.
            </p>

            {/* Google Maps Embed */}
            <div className="mb-6 rounded-xl overflow-hidden shadow-2xl border border-gray-700">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3574.7526872953745!2d-80.13459492404562!3d26.32833627700899!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x88d9216f5e1f7f3f%3A0x8f7e7e5e5e5e5e5e!2s590%20Goolsby%20Blvd%2C%20Deerfield%20Beach%2C%20FL%2033442!5e0!3m2!1sen!2sus!4v1234567890123"
                width="100%"
                height="400"
                style={{ border: 0 }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="All Phase Construction USA Headquarters Location in Deerfield Beach"
                className="w-full h-64 md:h-96"
              ></iframe>
            </div>

            {/* Address and Contact Info */}
            <div className="bg-gray-800/50 rounded-xl p-6 border border-gray-700">
              <div className="grid md:grid-cols-3 gap-6 text-center md:text-left">
                <div>
                  <div className="flex items-center justify-center md:justify-start gap-2 mb-2">
                    <MapPin className="w-5 h-5 text-red-600" />
                    <h4 className="font-semibold text-white">Address</h4>
                  </div>
                  <a
                    href="https://www.google.com/maps/dir/?api=1&destination=590+Goolsby+Blvd+Deerfield+Beach+FL+33442"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-400 hover:text-red-600 transition-colors"
                  >
                    590 Goolsby Blvd<br />
                    Deerfield Beach, FL 33442
                  </a>
                </div>

                <div>
                  <div className="flex items-center justify-center md:justify-start gap-2 mb-2">
                    <Phone className="w-5 h-5 text-red-600" />
                    <h4 className="font-semibold text-white">Phone</h4>
                  </div>
                  <a
                    href="tel:+17542275605"
                    className="text-gray-400 hover:text-red-600 transition-colors"
                  >
                    (754) 227-5605
                  </a>
                </div>

                <div>
                  <div className="flex items-center justify-center md:justify-start gap-2 mb-2">
                    <MapPin className="w-5 h-5 text-red-600" />
                    <h4 className="font-semibold text-white">Directions</h4>
                  </div>
                  <a
                    href="https://www.google.com/maps/dir/?api=1&destination=590+Goolsby+Blvd+Deerfield+Beach+FL+33442"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-red-600 hover:text-red-500 font-semibold transition-colors"
                  >
                    Get Directions →
                  </a>
                </div>
              </div>
            </div>

            {/* CTA Line */}
            <p className="text-gray-400 text-center mt-6 text-sm">
              Need directions or want to schedule an inspection? Call{' '}
              <a href="tel:+17542275605" className="text-red-600 hover:text-red-500 font-semibold transition-colors">
                (754) 227-5605
              </a>{' '}
              or{' '}
              <a href="/roof-inspection/" className="text-red-600 hover:text-red-500 font-semibold transition-colors">
                request a roof assessment online
              </a>.
            </p>
          </div>

          {/* Customer Testimonials and Reviews Section */}
          <div className="mb-16">
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-6">
              Customer Testimonials and Reviews
            </h2>
            <p className="text-gray-400 text-lg leading-relaxed">
              Customer testimonials and reviews play a crucial role in selecting the right contractor for your roofing project. Before making a decision, homeowners should research and <a href="https://g.page/r/Cb9ctlkZZpjCEBM/review" target="_blank" rel="noopener noreferrer" className="text-red-400 hover:text-red-300 transition-colors hover:underline">read our Google reviews</a> to gauge the contractor's quality of work and reliability. Positive reviews and high ratings are strong indicators of a contractor's commitment to excellence and customer satisfaction. Testimonials often highlight important aspects such as communication, attention to detail, and the ability to deliver a roof that meets expectations. By taking the time to review these insights, homeowners can make an informed choice and feel confident that their roofing project will be handled by a contractor who values quality and professionalism.
            </p>
          </div>

          {/* Common Roofing Mistakes to Avoid Section */}
          <div className="mb-16">
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-6">
              Common Roofing Mistakes to Avoid in Deerfield Beach
            </h2>
            <p className="text-gray-400 text-lg leading-relaxed">
              When planning a roofing project in Deerfield Beach, it's important to avoid common mistakes that can compromise the quality and longevity of your roof. One major pitfall is hiring an unlicensed or inexperienced contractor, which can lead to subpar work and future problems. Skipping regular roof inspections is another mistake, as it can allow minor issues to develop into costly repairs. Homeowners should also ensure all necessary permits and permissions are obtained before work begins to prevent delays and potential fines. Be cautious of contractors who offer unusually low prices or quick fixes, as these often result in poor quality and additional expenses down the line. By staying informed and working with a reputable contractor, homeowners can avoid these mistakes and ensure their roofing project is completed to the highest standards, providing lasting protection for their home. Visit our <Link to="/learning-center" className="underline hover:text-white">Learning Center</Link> for in-depth guides on hiring contractors, understanding warranties, and protecting your roof investment.
            </p>
          </div>

          {/* Warranty and Guarantee Section */}
          <div className="mb-16">
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-6">
              Warranty and Guarantee
            </h2>
            <p className="text-gray-400 text-lg leading-relaxed">
              When planning a roofing project, understanding the <Link to="/blog/understanding-your-roofing-warranty-whats-covered-and-whats-not" className="underline hover:text-white">warranty</Link> and guarantee offered by your contractor is essential. A reputable contractor will provide a clear, comprehensive warranty that covers both materials and labor, giving you peace of mind throughout the life of your roof. This warranty ensures that if any issues arise, your investment is protected and the contractor will address problems promptly. Always review the warranty details before work begins, and don't hesitate to ask for clarification on what is and isn't covered. A strong warranty is a sign of a contractor's confidence in their work and their commitment to quality - make it a priority when selecting your roofing partner.
            </p>
          </div>

          {/* FAQs Section */}
          <div className="mb-16">
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-8">
              FAQs about Roofing in Deerfield Beach
            </h2>

            <div className="space-y-4">
              {faqItems.map((faq, index) => {
                const isOpen = openFaqIndex === index;
                const faqId = `faq-answer-${index}`;

                return (
                  <div key={index} className="border border-gray-700 rounded-lg overflow-hidden">
                    <h3>
                      <button
                        onClick={() => toggleFaq(index)}
                        aria-expanded={isOpen}
                        aria-controls={faqId}
                        className="w-full flex items-center justify-between text-left px-6 py-4 bg-gray-800/30 hover:bg-gray-800/50 transition-colors"
                      >
                        <span className="text-lg md:text-xl font-bold text-white pr-4">
                          {faq.question}
                        </span>
                        <ChevronDown
                          className={`w-5 h-5 text-gray-400 flex-shrink-0 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
                          aria-hidden="true"
                        />
                      </button>
                    </h3>
                    <div
                      id={faqId}
                      className={`overflow-hidden transition-all duration-300 ${isOpen ? 'max-h-96' : 'max-h-0'}`}
                    >
                      <div className="px-6 py-4 bg-gray-900/20">
                        <p className="text-gray-400 text-lg leading-relaxed">
                          {faq.answerNodes ?? faq.answer}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <p className="text-gray-400 text-lg leading-relaxed mt-8">
              If you have more questions or want to start your roofing project, contact a certified Deerfield Beach roofing specialist today to get clear answers and expert guidance.
            </p>
          </div>

          {/* Nearby Communities Section */}
          <div className="mb-16">
            <h3 className="text-xl font-bold text-white mb-4 text-center">
              Nearby Communities We Serve
            </h3>
            <div className="flex flex-wrap items-center justify-center gap-2 text-gray-400">
              <Link to="/locations/boca-raton" className="hover:text-red-500 transition-colors">Boca Raton</Link>
              <span className="text-gray-400">•</span>
              <Link to="/locations/pompano-beach" className="hover:text-red-500 transition-colors">Pompano Beach</Link>
              <span className="text-gray-400">•</span>
              <Link to="/locations/coral-springs" className="hover:text-red-500 transition-colors">Coral Springs</Link>
              <span className="text-gray-400">•</span>
              <Link to="/locations/coconut-creek" className="hover:text-red-500 transition-colors">Coconut Creek</Link>
              <span className="text-gray-400">•</span>
              <Link to="/locations/parkland" className="hover:text-red-500 transition-colors">Parkland</Link>
            </div>
          </div>

          {/* Explore Service Areas Section */}
          <div className="mb-16">
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-4 text-center">
              Explore All Service Areas
            </h2>
            <p className="text-gray-400 text-center mb-8 max-w-3xl mx-auto text-lg">
              From our Deerfield Beach headquarters, we provide professional roofing services across 50+ cities in Broward and Palm Beach Counties. View detailed information about each service area, including local building codes, permit requirements, and project portfolios.
            </p>
            <div className="text-center">
              <Link
                to="/locations/service-areas"
                className="inline-flex items-center gap-2 bg-red-600 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-red-700 transition-colors shadow-lg"
              >
                <MapPin className="w-5 h-5" />
                View All Service Areas
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </div>

          {/* Contact Form Section */}
          <div id="contact-form">
            <Contact />
          </div>

          {/* Final Content Section */}
          <div className="mb-16">
            <p className="text-gray-400 text-lg leading-relaxed">
              When facing roof issues, the decision between repair and replacement can be challenging. It's important to consult a professional roofing contractor to assess the extent of the damage. In some cases, minor issues can be fixed with repairs, but if the damage is extensive or affects the underlayment, it may be necessary to replace the entire roof. Finally, working with an experienced contractor ensures you receive expert advice and quality workmanship, giving you peace of mind about your home's protection.
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
