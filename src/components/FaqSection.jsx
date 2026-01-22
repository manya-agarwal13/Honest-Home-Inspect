import React, { useState } from "react";
import { FiChevronDown, FiChevronUp } from "react-icons/fi";

const faqs = [
  {
    question:
      "What types of inspection services does Honest Home Inspect provide?",
    answer:
      "Honest Home Inspect provides a variety of home inspection services, including traditional home inspections and home service verification reports. These inspections cover structural, electrical, plumbing, HVAC systems, and more to ensure a thorough evaluation of the property.",
  },
  {
    question:
      "How quickly can Honest Home Inspect respond to a booking request?",
    answer:
      "Honest Home Inspect responds to booking requests within 15 minutes, ensuring fast and efficient scheduling to meet client needs.",
  },
  {
    question:
      "Are the inspectors at Honest Home Inspect licensed and insured?",
    answer:
      "Yes, all inspectors at Honest Home Inspect are fully licensed and insured, providing peace of mind and professional reliability.",
  },
  {
    question:
      "What are the pricing rates for home inspections with Honest Home Inspect?",
    answer:
      "The baseline price for home inspections with Honest Home Inspect is $249. Additional services or larger properties may incur additional costs, which will be clearly outlined during the booking process.",
  },
  {
    question: "What areas do you serve?",
    answer:
      "We serve Texas, Florida, Tennessee, Georgia, and North Carolina with locally licensed inspectors.",
  },
];

export default function FaqSection() {
  const [activeIndex, setActiveIndex] = useState(1);

  return (
    <section className="w-full bg-white py-28">
      <div className="max-w-5xl mx-auto px-6">
        {/* HEADER */}
        <p className="text-center text-[#ff5a4f] text-sm font-semibold uppercase mb-3">
          Common Questions
        </p>
        <h2 className="text-center text-4xl font-bold text-[#2b2b2b] mb-16">
          Frequently Asked Questions
        </h2>

        {/* FAQ LIST */}
        <div className="space-y-4 rounded-xl transition-all duration-500 ease-in-out shadow-[0_12px_30px_rgba(0,0,0,0.12)]">
          {faqs.map((faq, index) => {
            const isOpen = activeIndex === index;

            return (
              <div key={index}>
                {/* QUESTION BAR */}
                <button
                  onClick={() =>
                    setActiveIndex(isOpen ? null : index)
                  }
                  className={`w-full flex items-center gap-4 px-6 py-4 rounded-xl font-semibold text-lg transition-all duration-300 ease-in-out ${
                    isOpen
                      ? "bg-linear-to-r from-[#ff8a4c] to-[#ff5a4f] text-white shadow-lg"
                      : "bg-white text-[#2b2b2b]"
                  }`}
                >
                  {/* ICON */}
                  <span
                    className={`flex items-center justify-center w-6 h-6 transition-transform duration-300 ${
                        isOpen
                        ? "rotate-180 text-white"
                        : "rotate-0 text-[#ff5a4f]"
                    }`}
                    >
                    <FiChevronDown />
                    </span>

                  {faq.question}
                </button>

                {/* ANSWER BOX */}
                <div
                  className={`overflow-hidden transition-all duration-500 ease-in-out ${
                    isOpen
                      ? "max-h-75 opacity-100 translate-y-0 mt-4"
                      : "max-h-0 opacity-0 -translate-y-2 mt-0"
                  }`}
                >
                  <div className="bg-white rounded-xl shadow-lg px-6 py-5 ">
                    <p className="text-gray-600 leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                </div>

                {/* DIVIDER WHEN CLOSED */}
                {!isOpen && (
                  <div className="h-px bg-gray-200 mt-6" />
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
