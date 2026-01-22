import React from "react";
import { FaCheck } from "react-icons/fa";

/* ===================== SERVICES SECTION ===================== */
export default function ServicesSection() {
  return (
    <section id="services" className="w-full bg-white py-12">
      
      {/* 🔹 SHARED CONTAINER */}
      <div className="max-w-7xl mx-auto px-6">
        
        {/* MAIN GRID */}
        <div className="grid lg:grid-cols-[420px_1fr] items-start">

          {/* ================= LEFT WHITE PANEL ================= */}
          <div className="pr-12">
            <p className="text-[#ff5a4f] text-base font-semibold uppercase mb-4">
              Our Services
            </p>

            <h2 className="text-4xl font-bold text-gray-900 leading-tight mb-6">
              Standard Home Inspection Information
            </h2>

            <p className="text-gray-500 font-bold text-lg leading-relaxed mb-6">
              Our inspection is a visual, non-invasive assessment of the accessible
              components and systems of the property, focusing on identifying
              observable material defects present at the time of inspection.
            </p>

            <p className="text-gray-500 font-bold text-lg leading-relaxed mb-10">
              A typical inspection includes major structural elements, roofing,
              electrical, plumbing, HVAC, and interior and exterior components.
            </p>

            <button className="bg-[#ff5a4f] text-white px-6 py-3 rounded-md font-semibold hover:bg-[#212445] transition-colors">
              Book Inspection
            </button>
          </div>

          {/* ================= RIGHT DARK PANEL ================= */}
          <div className="bg-[#2b2f5b] text-white rounded-xl px-10 py-8">
            
            <div className="grid md:grid-cols-2 gap-x-10 gap-y-8">

              {/* COLUMN 1 */}
              <div>
                <ServiceBlock title="Structural Components" items={[
                  "Foundation",
                  "Grading and drainage",
                  "Roof structures",
                  "Walls (interior/exterior)",
                  "Ceilings and floors",
                ]} />

                <ServiceBlock title="Roofing" items={[
                  "Covering materials (asphalt shingles, metal)",
                  "Flashings",
                  "Roof penetrations",
                ]} />

                <ServiceBlock title="Electrical Systems" items={[
                  "Branch circuits",
                  "Connected devices",
                  "Fixtures",
                  "Smoke/carbon monoxide detectors",
                ]} />
              </div>

              {/* COLUMN 2 */}
              <div>
                <ServiceBlock title="Plumbing Systems" items={[
                  "Supply lines",
                  "Drain lines",
                  "Water heating equipment",
                  "Sprinklers",
                ]} />

                <ServiceBlock title="HVAC Systems" items={[
                  "Heat pump systems",
                  "Central air conditioning",
                  "Duct systems",
                ]} />

                <ServiceBlock title="Interior Components" items={[
                  "Walls, ceilings, floors",
                  "Windows, doors",
                  "Permanently installed appliances",
                ]} />

                <ServiceBlock title="Exterior Components" items={[
                  "Wall cladding",
                  "Windows, doors, trim",
                  "Attached garages/carports",
                ]} />
              </div>

            </div>

            {/* ================= NOTE SECTION ================= */}
            <div className="bg-white/10 border border-white/15 rounded-lg px-6 py-4">
              <p className="text-sm leading-relaxed text-white/90">
                <span className="text-[#ff5a4f] font-semibold">Note:</span>{" "}
                Each home inspection is unique, and items may be added to or removed
                from the inspection report based on the specific property’s features,
                accessibility, and conditions present at the time of inspection.
              </p>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}

/* ===================== REUSABLE SERVICE BLOCK ===================== */
function ServiceBlock({ title, items }) {
  return (
    <div className="mb-6">
      <h4 className="text-sm font-semibold uppercase tracking-wide mb-3 text-white">
        {title}
      </h4>

      <ul className="space-y-2">
        {items.map((item) => (
          <li
            key={item}
            className="flex items-start gap-3 border-b border-white/10 pb-2"
          >
            <FaCheck className="text-[#ff9b5a] mt-1 text-[11px]" />
            <span className="text-gray-400 text-lg leading-snug">
              {item}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
