import React from "react";

export default function PricingHeroSection() {
  return (
    <section className="w-full relative">

      {/* Background Image */}
      <div
        className="w-full min-h-130 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://honesthomeinspect.com/wp-content/uploads/2024/01/home-inspection-pricing.jpg')",
        }}
      >
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black/50" />

        {/* Content Wrapper */}
        <div className="relative max-w-7xl mx-auto px-6 py-24 flex items-center">
          
          {/* Pricing Card */}
          <div className="bg-black/10 backdrop-blur-xl backdrop-saturate-150 border border-white/20 shadow-2xl rounded-xl px-10 py-10 max-w-180 text-white">

            <p className="text-[#ff5a4f] text-sm font-semibold uppercase mb-3">
              Our Pricing
            </p>

            <h2 className="text-4xl font-bold leading-tight mb-4">
              Full Home Inspection
            </h2>

            <p className="text-[#ff5a4f] text-2xl font-semibold mb-4">
              Starting at $249
            </p>

            <p className="text-white/85 leading-relaxed mb-8">
              A thorough evaluation of your home, covering structure, HVAC,
              plumbing, and more.
            </p>

            {/* Buttons */}
        <div className="flex gap-4">
        <button
            className="bg-[#ff5a4f] text-white px-8 py-3 rounded-md font-semibold
                    hover:bg-[#212445] transition-colors
                    whitespace-nowrap min-w-65"
        >
            Book Your Inspection Today
        </button>

        <button
            className="border border-white/50 text-white px-8 py-3 rounded-md font-semibold
                    hover:bg-white hover:text-black transition-colors
                    whitespace-nowrap min-w-65"
        >
            Call Now: +1 (972) 703-5739
        </button>
        </div>


          </div>
        </div>
      </div>
    </section>
  );
}
