import React from "react";
import {
  FaHome,
  FaCalculator,
  FaCamera,
  FaFileAlt,
} from "react-icons/fa";

/* ===================== INSPECTION INCLUDES SECTION ===================== */
export default function InspectionIncludes() {
  return (
    <section className="w-full bg-[#1f234a] py-12">
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <h2 className="text-center text-4xl font-bold text-white mb-10">
          What’s Included in Every Home Inspection
        </h2>

        {/* Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">

          <IncludeCard
            icon={<FaHome />}
            title="3D Home Scan"
            text="Get a full 3D digital walkthrough of your property."
          />

          <IncludeCard
            icon={<FaCalculator />}
            title="Free Repair Cost Estimates"
            text="Know what to fix and what it’ll cost before closing."
          />

          <IncludeCard
            icon={<FaCamera />}
            title="High-Resolution Photos"
            text="Clear visuals of every inspected area."
          />

          <IncludeCard
            icon={<FaFileAlt />}
            title="Same Day Inspection Report"
            text="Delivered straight to your inbox the same day."
          />

        </div>
      </div>
    </section>
  );
}

/* ===================== SINGLE CARD ===================== */
function IncludeCard({ icon, title, text }) {
  return (
    <div className="bg-white/10 border border-white/15 rounded-lg px-5 py-6 text-white">
      
      {/* Icon and Title */}
      <div className="flex items-center gap-3 mb-3">
        <div className="text-[#ff5a4f] text-3xl shrink-0">
          {icon}
        </div>
        <h4 className="text-lg font-semibold">
          {title}
        </h4>
      </div>

      {/* Text */}
      <p className="text-sm text-white/80 leading-relaxed">
        {text}
      </p>
    </div>
  );
}
