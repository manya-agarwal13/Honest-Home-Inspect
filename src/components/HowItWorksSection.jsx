import React from "react";
import { FaCalendarAlt, FaHome, FaTools } from "react-icons/fa";

export default function HowItWorksSection() {
  return (
    <section className="w-full bg-[#f4f6fb] py-28">
      <div className="max-w-7xl mx-auto px-6 text-center">

        {/* Section label */}
        <p className="text-[#ff5a4f] text-sm font-semibold uppercase tracking-wide mb-3">
          How It Works
        </p>

        {/* Heading */}
        <h2 className="text-4xl font-bold text-gray-800 mb-20">
          How Our Process Works
        </h2>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-0 justify-items-center">

          {/* STEP 01 */}
          <Step
            number="01"
            icon={<FaCalendarAlt />}
            title="Book Your Inspection"
            text="Schedule your inspection online or call us directly — we offer flexible times that fit your schedule."
            light
          />

          {/* STEP 02 (DARK CENTER) */}
          <Step
            number="02"
            icon={<FaHome />}
            title="We Inspect & Scan"
            text="Our certified inspector visits your property, performs a detailed inspection, and includes a 3D home scan and thermal imaging."
            dark
          />

          {/* STEP 03 */}
          <Step
            number="03"
            icon={<FaTools />}
            title="Get Your Report the Same Day"
            text="Receive your comprehensive inspection report with photos and scan results the very same day."
            light
          />

        </div>
      </div>
    </section>
  );
}

/* ================= STEP CARD ================= */
function Step({ number, icon, title, text, light, dark }) {
  return (
    <div className="relative">

      {/* Number badge */}
      <div className="absolute -top-0.3 left-1/5 -translate-x-1/2 z-10">
        <div className="w-12 h-12 rounded-full bg-[#ff7a45] text-white font-bold flex items-center justify-center shadow-md">
          {number}
        </div>
      </div>

      {/* Circle */}
      <div
        className={`
          w-75 h-75
          rounded-full
          flex flex-col items-center justify-center
          px-8 text-center
          shadow-lg
          ${
            dark ? "bg-[#2b2f55] text-white" : "bg-white text-gray-800"
          }
        `}
      >

        {/* Icon */}
        <div
          className={`
            text-4xl mb-4
            ${dark ? "text-[#ff7a45]" : "text-[#ff5a4f]"}
          `}
        >
          {icon}
        </div>

        {/* Title */}
        <h4
          className={`
            text-lg font-semibold mb-3
            ${dark ? "text-white" : "text-gray-900"}
          `}
        >
          {title}
        </h4>

        {/* Text */}
        <p
          className={`
            text-sm leading-relaxed
            ${dark ? "text-white/80" : "text-gray-600"}
          `}
        >
          {text}
        </p>
      </div>
    </div>
  );
}
