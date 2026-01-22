import React from 'react'
import { useState } from "react";
import { FiChevronDown } from "react-icons/fi";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="w-full relative">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between text-black">
        
        {/* Logo */}
        <div className="flex items-center gap-2">
          <img
            src="https://honesthomeinspect.com/wp-content/uploads/2025/01/logo.webp"
            alt="Honest Home Inspect"
            className="h-20"
          />
        </div>

        {/* Navigation */}
        <nav className="hidden md:flex items-center gap-8 font-medium relative">
          <a href="#" className="hover:text-[#ff5a4f] transition-ease-in-out duration-400">Home</a>
          <a href="#" className="hover:text-[#ff5a4f] transition-ease-in-out duration-400">About Us</a>

          {/* 🔽 Service Locations Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setOpen(true)}
            onMouseLeave={() => setOpen(false)}
          >
            <button className="flex items-center gap-1 hover:text-[#ff5a4f] transition-ease-in-out duration-400">
              Service Locations
              <FiChevronDown className="mt-0.5" />
            </button>

            {open && (
              <div className="absolute top-full left-0 mt-3 w-56 bg-white text-black rounded-md shadow-lg overflow-hidden">
                <a
                  href="#"
                  className="block px-5 py-3 hover:bg-gray-100"
                >
                  Texas
                </a>
                <a
                  href="#"
                  className="block px-5 py-3 hover:bg-gray-100"
                >
                  Florida
                </a>
                <a
                  href="#"
                  className="block px-5 py-3 hover:bg-gray-100"
                >
                  Tennessee
                </a>
                <a
                  href="#"
                  className="block px-5 py-3 hover:bg-gray-100"
                >
                  Georgia
                </a>
                <a
                  href="#"
                  className="block px-5 py-3 hover:bg-gray-100"
                >
                  North Carolina
                </a>
              </div>
            )}
          </div>

          <a href="#" className="hover:text-[#ff5a4f] transition-ease-in-out duration-400">Pricing</a>
          <a href="#" className="hover:text-[#ff5a4f] transition-ease-in-out duration-400">Information</a>
          <a href="#" className="hover:text-[#ff5a4f] transition-ease-in-out duration-400">Contact</a>
        </nav>

        {/* CTA */}
        <button
            className="bg-[#ff5a4f] px-6 py-2 rounded-md font-semibold text-white hover:bg-white hover:text-[#ff5a4f] hover:border hover:border-[#ff5a4f] transition-colors duration-300"
        >
        Book Inspection
        </button>
      </div>
    </header>
  );
}
