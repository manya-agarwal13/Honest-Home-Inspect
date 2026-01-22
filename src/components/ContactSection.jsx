import React from "react";
import { FaPhoneAlt, FaEnvelope } from "react-icons/fa";

export default function ContactSection() {
  return (
    <section
      className="relative w-full py-28"
      style={{
        backgroundImage:
          "linear-gradient(rgba(36,39,79,0.85), rgba(36,39,79,0.85)), url('https://honesthomeinspect.com/wp-content/uploads/2025/01/contact-bg.webp')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-[1fr_520px] gap-20 items-start">

        {/* ================= LEFT CONTENT ================= */}
        <div className="text-white mt-10">
          <h2 className="text-4xl font-bold mb-6">Contact Us</h2>

          <p className="text-white/85 max-w-md leading-relaxed mb-10">
            We’re here to help! Whether you have questions or want to schedule an
            inspection, feel free to reach out. Our team is ready to provide you
            with professional, reliable service.
          </p>

          {/* Phone Card */}
          <div className="flex items-start gap-4 bg-white/10 backdrop-blur-md rounded-xl p-6 mb-6 max-w-md border border-white/20">
            <div className="w-11 h-11 rounded-full bg-[#ff5a4f] flex items-center justify-center">
              <FaPhoneAlt className="text-white text-lg" />
            </div>
            <div>
              <p className="font-semibold text-lg">+1 (972) 703-5739</p>
              <p className="text-white/70 text-sm">
                We are available to answer the phone 24/7
              </p>
            </div>
          </div>

          {/* Email Card */}
          <div className="flex items-start gap-4 bg-white/10 backdrop-blur-md rounded-xl p-6 max-w-md border border-white/20">
            <div className="w-11 h-11 rounded-full bg-[#ff5a4f] flex items-center justify-center">
              <FaEnvelope className="text-white text-lg" />
            </div>
            <div>
              <p className="font-semibold text-lg">
                honesthomeinspect@gmail.com
              </p>
              <p className="text-white/70 text-sm">
                We are available to answer the email 24/7
              </p>
            </div>
          </div>
        </div>

        {/* RIGHT FORM */}
        <div className="md:col-start-2 flex justify-end">
          <div className="mt-2 mr-0">
            <div className="glass max-w-400 p-6 rounded-xl text-white">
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
              
        {/* ================= COPYRIGHT BAR ================= */}
        <div className="absolute bottom-0 left-0 w-full bg-black/70 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-6 py-4 text-center">
            <p className="text-white/90 text-sm">
            © Copyright 2025 Honest Home Inspect. All rights reserved.
            </p>
        </div>
        </div>

      </div>
    </section>
  );
}
