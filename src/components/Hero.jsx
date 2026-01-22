import React from "react";
import { FaCheckCircle } from "react-icons/fa";

export default function Hero() {
  return (
    <section
      className="min-h-screen flex items-center text-white relative"
      style={{
        backgroundImage: "url('/assets/images/hero.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-[#0b1b33]/80"></div>
      

      <div className="relative max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 ">
        {/* LEFT CONTENT */}
        <div className="mt-24">
          {/* Reviews Badge */}
          <div className="inline-flex items-center gap-2 bg-white/10 px-3 py-2 rounded-full mb-6">
            <span className="text-sm font-semibold">100+ (5 Star Reviews)</span>
            <a className="text-[#5cc8ff] text-sm underline cursor-pointer">
              Read Reviews
            </a>
          </div>

          <h1 className="text-2xl md:text-4xl font-bold leading-tight">
            Professional State-Licensed Home Inspectors You Can Trust
          </h1>

          <p className="mt-6 text-xl text-white/90">
            Honest, reliable home inspections for buyers, sellers, renters, and
            homeowners — delivered by licensed professionals.
          </p>

          <p className="mt-4 font-semibold text-lg">
            Serving Texas, Florida, Tennessee, Georgia & North Carolina
          </p>

          {/* Bullet Points */}
          <ul className="mt-6 space-y-3">
            {[
              "Same-Day Home Inspection Report",
              "3D Scan Included with Inspection",
              "State-Licensed Inspectors",
              "New Construction & Warranty Inspections",
            ].map((item) => (
              <li key={item} className="flex items-center gap-2">
                <FaCheckCircle className="text-[#2dd4bf]" />
                <span className="text-lg">{item}</span>
              </li>
            ))}
          </ul>

          {/* Buttons */}
          <div className="mt-8 flex gap-4">
            <a className="bg-[#ff5a4f] px-6 py-3 rounded-md font-semibold  hover:bg-white hover:text-[#ff5a4f] transition-colors duration-300">
              Book Inspection
            </a>
            <a className="border border-white/40 px-6 py-3 rounded-md hover:bg-white hover:text-black transition-colors duration-300">
              Call Now: +1 (972) 703-5739
            </a>
          </div>
        </div>

        {/* RIGHT FORM */}
        <div className="md:col-start-2 flex justify-end">
          <div className="mt-32 mr-0">
            <div className="glass max-w-125 p-6 rounded-xl text-white">
              {/* Title */}
              <h2 className="text-2xl font-semibold text-center mb-7">
                Get A Free Quote
              </h2>

              {/* Form */}
              <form className="space-y-5">
                {/* First + Last Name */}
                <div className="grid grid-cols-2 gap-4">
                  <input
                    type="text"
                    placeholder="First Name"
                    className="glass-input"
                  />
                  <input
                    type="text"
                    placeholder="Last Name"
                    className="glass-input"
                  />
                </div>

                {/* Email */}
                <input
                  type="email"
                  placeholder="Email"
                  className="glass-input"
                />

                {/* Phone */}
                <input
                  type="tel"
                  placeholder="Phone Number"
                  className="glass-input"
                />

                {/* Address */}
                <input
                  type="text"
                  placeholder="Inspection Address"
                  className="glass-input"
                />

                {/* reCAPTCHA placeholder */}
                <div className="bg-white rounded-md p-4 w-75">
                  <div className="flex items-center gap-3">
                    <input type="checkbox" className="w-5 h-5" />
                    <span className="text-black text-sm">I'm not a robot</span>
                    <img
                      src="https://www.gstatic.com/recaptcha/api2/logo_48.png"
                      alt="recaptcha"
                      className="ml-auto w-8 h-8"
                    />
                  </div>
                  <p className="text-[10px] text-gray-500 text-right mt-1">
                    reCAPTCHA • Privacy • Terms
                  </p>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="w-full h-14 bg-[#ff5a4f] text-white font-semibold text-lg rounded-md mt-6 transition-colors duration-300 ease-in-out hover:bg-[#212445] hover:text-white"
                >
                  Submit
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
