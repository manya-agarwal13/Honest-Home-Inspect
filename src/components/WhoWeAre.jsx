import React from "react";
import { FaHome, FaUserCheck, FaHandshake } from "react-icons/fa";

export default function WhoWeAre() {
  return (
    <section className="bg-white py-12">
      <div className="max-w-7xl mx-auto px-6">

        {/* TOP GRID */}
        <div className="grid md:grid-cols-2 gap-6 items-center">

          {/* LEFT IMAGE */}
          <div className=" relative w-full h-130 overflow-hidden rounded-lg">
            <img
              src="https://honesthomeinspect.com/wp-content/uploads/2025/11/img1.webp"
              alt="Honest Home Inspector"
              className="absolute inset-0 w-full object-cover h-full"
            />
          </div>

          {/* RIGHT CONTENT */}
          <div>
            <p className="text-[#ff5a4f] text-sm font-semibold uppercase mb-3">
              Who We Are
            </p>

            <h2 className="text-4xl font-bold leading-tight mb-6 text-gray-900">
              Professional Home Inspection Services You Can Trust
            </h2>

            <h3 className="text-2xl font-semibold text-gray-800 mb-5">
              Home Inspections With Integrity, Precision, and True Dedication
            </h3>

            <p className="text-gray-600 mb-4 leading-relaxed">
              At Honest Home Inspect, we believe every home inspection service
              should be more than a checklist — it should give homeowners
              confidence and clarity.
            </p>

            <p className="text-gray-600 mb-4 leading-relaxed">
              Our team brings years of hands-on experience, advanced inspection
              tools, and an honest, straightforward approach to every job.
            </p>

            <p className="text-gray-600 mb-8 leading-relaxed">
              From 3D scans to same-day inspection reports, we deliver insights
              that protect your investment and your peace of mind.
            </p>

            {/* CTA BUTTONS */}
            <div className="flex gap-4">
              <button className="bg-[#ff5a4f] text-white px-6 py-3 rounded-md font-semibold hover:bg-[#212445] transition-colors duration-300">
                Book Inspection
              </button>
              <button className="border border-gray-400 px-6 py-3 rounded-md font-semibold text-gray-800 hover:border-gray-600 hover:bg-[#212445] hover:text-white transition-colors duration-300">
                Call Now: +1 (972) 703-5739
              </button>
            </div>
          </div>
        </div>

        {/* BOTTOM FEATURE CARDS */}
        <div className="mt-12 grid md:grid-cols-3 rounded-xl overflow-hidden shadow-lg">

          {/* CARD 1 */}
          <div className="bg-[#2b2f5b] p-8 text-white">
            <div className="flex items-center gap-4 mb-4">
              <FaHome className="text-[#ff9b5a] text-3xl shrink-0" />
              <h4 className="text-xl font-semibold">
                Home Inspection Excellence
              </h4>
            </div>
            <p className="text-white/80 leading-relaxed">
              We go beyond the basics with detailed inspections, advanced 3D
              scans, and high-resolution reports you can trust.
            </p>
          </div>

          {/* CARD 2 */}
          <div className="bg-[#1f234a] p-8 text-white">
            <div className="flex items-center gap-4 mb-4">
              <FaUserCheck className="text-[#ff9b5a] text-3xl shrink-0" />
              <h4 className="text-xl font-semibold">
                Customer Confidence
              </h4>
            </div>
            <p className="text-white/80 leading-relaxed">
              Every inspection is done with transparency, professionalism, and
              clear communication — so you always know exactly what’s going on.
            </p>
          </div>

          {/* CARD 3 */}
          <div className="bg-[#0f1126] p-8 text-white">
            <div className="flex items-center gap-4 mb-4">
              <FaHandshake className="text-[#ff9b5a] text-3xl shrink-0" />
              <h4 className="text-xl font-semibold">
                Built on Trust
              </h4>
            </div>
            <p className="text-white/80 leading-relaxed">
              We’ve earned homeowners’ confidence across Texas by standing
              behind our word and our work — every single time.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
