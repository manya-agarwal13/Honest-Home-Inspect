import React from "react";
import { FaCheck, FaPhoneAlt } from "react-icons/fa";

export default function WhyChooseUsSection() {
  return (
    <section className="w-full bg-white py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-[460px_1fr] gap-20 items-start">

        {/* ================= LEFT IMAGE ================= */}
        <div className="relative">
          <div className="rounded-2xl overflow-hidden shadow-lg">
            <img
              src="https://honesthomeinspect.com/wp-content/uploads/2025/11/img2.webp"
              alt="Home inspection in progress"
              className="w-full h-150 object-cover"
            />
          </div>

          {/* Call pill */}
          <div className="absolute -bottom-6 -right-4 bg-white rounded-full shadow-md px-6 py-3 flex items-center gap-3">
            <span className="w-10 h-10 rounded-full bg-[#ff5a4f] flex items-center justify-center text-white">
              <FaPhoneAlt />
            </span>
            <div className="text-sm leading-tight">
              <p className="text-gray-500">CALL NOW</p>
              <p className="font-semibold text-[#ff5a4f]">
                +1 (972) 703-5739
              </p>
            </div>
          </div>
        </div>

        {/* ================= RIGHT CONTENT ================= */}
        <div className="relative">

        {/* Texture (RIGHT SIDE ONLY) */}
        <div
            className="absolute inset-0 bg-no-repeat bg-top-right opacity-[0.06] pointer-events-none"
            style={{
            backgroundSize: "900px auto",
            }}
        />

        {/* Content */}
        <div className="relative">
            <p className="text-[#ff5a4f] text-sm font-semibold uppercase mb-3">
            Why Choose Us
            </p>

            <h2 className="text-4xl font-bold text-gray-900 leading-tight mb-6 max-w-2xl">
            Over 40 home inspections were completed last month in Texas alone.
            </h2>

            <p className="text-gray-600 leading-relaxed max-w-2xl mb-12">
            Honest Home Inspect serves homeowners, buyers, and sellers across
            major U.S. markets with reliable scheduling, fast turnaround times,
            and consistent inspection quality. We operate with local inspectors
            in Dallas–Fort Worth, Austin, Houston, San Antonio, Tampa, Orlando,
            Jacksonville, Nashville, Atlanta, and Charlotte.
            </p>

          {/* ================= FEATURES GRID ================= */}
          <div className="grid md:grid-cols-2 gap-x-12 gap-y-10">

            <Feature
              title="Locally owned & operated in the Dallas, Houston, Austin & San Antonio area"
              text="Proudly serving homeowners across Dallas, Houston, Austin & San Antonio."
            />

            <Feature
              title="Experienced, TREC-Certified Inspectors"
              text="Our TREC-licensed inspectors have completed thousands of detailed inspections with precision and care."
            />

            <Feature
              title="Modern inspection tools & 3D scanning technology"
              text="Every inspection comes with advanced 3D scans and infrared imaging — revealing what the eye can’t see."
            />

            <Feature
              title="Same Day Inspection Report"
              text="We deliver comprehensive, easy-to-read inspection reports within hours — so you can make confident decisions fast."
            />

          </div>
        </div>

      </div>

      {/* Background pattern (subtle dots) */}
      <div className="absolute inset-0 bg-[url('/assets/images/map-dots.png')] opacity-[0.05] pointer-events-none"></div>
    </div>
    </section>
  );
}

/* ================= FEATURE ITEM ================= */
function Feature({ title, text }) {
  return (
    <div className="flex items-start gap-4">
      <div className="w-8 h-8 rounded-md border-2 border-[#ff5a4f] flex items-center justify-center text-[#ff5a4f] shrink-0">
        <FaCheck className="text-sm" />
      </div>
      <div>
        <h4 className="font-semibold text-gray-900 mb-1">
          {title}
        </h4>
        <p className="text-gray-600 text-sm leading-relaxed">
          {text}
        </p>
      </div>
    </div>
  );
}
