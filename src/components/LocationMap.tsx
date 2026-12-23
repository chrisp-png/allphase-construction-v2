import { MapPin, Phone, Building2 } from 'lucide-react';

import { useCtaPhone } from '../utils/ctaPhone';
export default function LocationMap() {
  const cta = useCtaPhone(); // PR-256: route-aware CTA number
  return (
    <section className="py-20 px-6 bg-[#09090b]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-red-600/10 text-red-300 px-4 py-2 rounded-full text-sm font-semibold mb-6 border border-red-600/20">
            <MapPin className="w-4 h-4" />
            Our Location
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            <span className="bg-gradient-to-r from-red-600 to-red-500 text-transparent bg-clip-text">
              Visit Our Deerfield Beach Office
            </span>
          </h2>

          <p className="text-xl text-zinc-400 max-w-3xl mx-auto">
            Proudly serving Broward & Palm Beach Counties from our headquarters at 590 Goolsby Blvd.
          </p>
        </div>

        {/* Two-Column Office Photo + Map Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 mb-12">
          {/* Left Column - Office Photo */}
          <div className="bg-[#27272a] border border-zinc-800 rounded-2xl overflow-hidden shadow-xl">
            <div className="relative w-full" style={{ paddingBottom: '62.5%' }}>
              <img
                src="/img/home/deerfield-beach-all-phase-construction-office-building-800w.webp"
                alt="All Phase Construction USA office building in Deerfield Beach, Florida"
                width={800}
                height={500}
                className="absolute top-0 left-0 w-full h-full object-cover"
                loading="lazy"
                decoding="async"
              />
            </div>
          </div>

          {/* Right Column - Map Embed */}
          <div className="bg-[#27272a] border border-zinc-800 rounded-2xl overflow-hidden shadow-xl">
            <div className="relative w-full" style={{ paddingBottom: '62.5%' }}>
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3576.3071856042744!2d-80.12733492403144!3d26.310785577038298!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x88d91d982b569be1%3A0xc298661959b65cbf!2sAll%20Phase%20Construction%20USA%2C%20LLC!5e0!3m2!1sen!2sus!4v1738436000000!5m2!1sen!2sus"
                width="600"
                height="450"
                className="absolute top-0 left-0 w-full h-full border-0"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="All Phase Construction USA, LLC Location Map"
              />
            </div>
          </div>
        </div>

        {/* Business Address and Contact Information */}
        <div className="bg-[#27272a] border border-zinc-800 rounded-2xl overflow-hidden mb-12">
          <div className="p-6 border-b border-zinc-800">
            <h3 className="text-2xl font-bold text-white mb-3 flex items-center gap-3">
              <Building2 className="w-7 h-7 text-red-500" />
              All Phase Construction USA, LLC
            </h3>
            <p className="text-zinc-400 mb-4">
              Dual-Licensed General Contractor & Roofing Contractor
            </p>
            <div className="flex flex-wrap gap-3">
              <span className="px-3 py-1 bg-red-600/10 text-red-300 rounded-lg text-sm font-semibold border border-red-600/20">
                CGC-1526236
              </span>
              <span className="px-3 py-1 bg-red-600/10 text-red-300 rounded-lg text-sm font-semibold border border-red-600/20">
                CCC-1331464
              </span>
            </div>
          </div>

          <div className="p-8 bg-[#1a1a1d]">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h4 className="text-white font-bold text-lg mb-4 flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-red-500" />
                  Business Address
                </h4>
                <p className="text-white font-semibold mb-1">All Phase Construction USA, LLC</p>
                <p className="text-zinc-300">590 Goolsby Blvd</p>
                <p className="text-zinc-300">Deerfield Beach, FL 33442</p>
              </div>

              <div>
                <h4 className="text-white font-bold text-lg mb-4 flex items-center gap-2">
                  <Phone className="w-5 h-5 text-red-500" />
                  Contact Information
                </h4>
                <a
                  href={cta.href}
                  className="text-white hover:text-red-400 transition-colors font-semibold text-xl block mb-2"
                >
                  {cta.display}
                </a>
                <p className="text-zinc-400 text-sm">Scheduling guaranteed within 24 hours</p>
                <p className="text-zinc-400 text-sm">Serving Broward & Palm Beach Counties</p>
              </div>
            </div>
          </div>
        </div>

        {/* Conversion-Focused CTA Section */}
        <div className="bg-gradient-to-br from-gray-900 to-black border border-gray-700 rounded-2xl p-8 sm:p-12 text-center shadow-2xl">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6 leading-tight">
            Schedule Your Roof Inspection Before the Next Storm
          </h2>

          <div className="max-w-2xl mx-auto mb-8 space-y-2">
            <p className="text-gray-300 text-base sm:text-lg">
              Licensed Roofing Contractor (CCC-1331464).
            </p>
            <p className="text-gray-300 text-base sm:text-lg">
              Enhanced structural licensing authority.
            </p>
            <p className="text-gray-300 text-base sm:text-lg">
              HVHZ-compliant roofing systems and documentation.
            </p>
          </div>

          <div className="flex flex-col items-center gap-4">
            <a
              href="/roof-inspection"
              className="inline-block px-8 py-4 bg-red-600 text-white text-lg font-bold rounded-lg hover:bg-red-700 transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-0.5"
            >
              Request Your Free Roof Assessment
            </a>

            <a
              href={cta.href}
              className="text-gray-300 hover:text-red-400 transition-colors text-lg font-semibold"
            >
              Call {cta.display}
            </a>

            <p className="text-gray-400 text-sm mt-2">
              A live person answers every call, and we guarantee scheduling within 24 hours.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
