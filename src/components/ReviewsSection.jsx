import React from "react";

export default function ReviewsSection() {
  return (
    <section className="bg-[#f5f6f8] py-12">
      <div className="max-w-7xl mx-auto px-6">
        {/* White Card Container */}
        <div className="bg-white rounded-2xl shadow-lg px-10 py-12">
          {/* Heading */}
          <h2 className="text-center text-2xl font-semibold mb-10">
            5-Star Rated Home Inspection Services
          </h2>

          {/* Reviews Grid */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 items-stretch">
            {/* Left Google Summary */}
            <div className="border rounded-xl p-6 text-center flex flex-col justify-between relative">
              <img
                src="https://lh4.googleusercontent.com/-FHgQCYm2OKA/AAAAAAAAAAI/AAAAAAAAAAA/qQakAy_gqHA/s160-p-k-no-ns-nd/photo.jpg"
                alt="Google"
                className="mx-auto mb-4 h-10"
              />

              <h3 className="font-semibold text-lg">Honest Home Inspect</h3>

              <div className="flex justify-center gap-1 mt-2 text-yellow-400">
                {"★★★★★".split("").map((s, i) => (
                  <span key={i}>★</span>
                ))}
              </div>

              <p className="text-sm mt-2">
                <strong>139</strong> Google reviews
              </p>

              <button className="mt-4 px-4 py-2 border rounded-md text-sm font-bold hover:bg-gray-700 hover:border-gray-700 hover:text-white transition-colors duration-300">
                Write a review
              </button>
            </div>

            {/* Review Card 1 */}
            <ReviewCard
              name="Crystal W"
              time="1 month ago"
              text="Very prompt and responsive. Inspection was completed thoroughly with report sent same day."
            />

            {/* Review Card 2 */}
            <ReviewCard
              name="Cynthia Smith"
              time="1 month ago"
              text="Thank you to Dylan and Jadel for the home inspection! The report was very thorough and exactly what we needed for our goals..."
            />

            {/* Review Card 3 */}
            <ReviewCard
              name="Derecia Anderson"
              time="1 month ago"
              text="I was very nervous going through this process as this was my very first home inspection. I did receive referrals from my realtor..."
            />
          </div>

          {/* Verified Badge */}
          <div className="flex justify-end mt-6">
            <span className="bg-green-700 text-white text-xs px-4 py-1 rounded-full">
              Verified by Trustindex
            </span>
          </div>

          {/* Orange Banner */}
          <div className="mt-14 rounded-xl bg-linear-to-r from-[#ff8a4c] to-[#ff5a4f] px-8 py-10 text-center text-white">
            <h3 className="text-2xl font-semibold mb-6">
              State-Licensed Home Inspectors Serving Texas, Florida, Tennessee,
              Georgia & North Carolina
            </h3>

            <div className="flex justify-center gap-10 mt-6">
              <img
                src="https://honesthomeinspect.com/wp-content/uploads/2025/12/IMG-20251206-WA0000.jpg.webp"
                alt="Badge 1"
                className="h-28 bg-white p-3 rounded-lg"
              />
              <img
                src="https://honesthomeinspect.com/wp-content/uploads/2025/01/images-3-removebg-preview-300x300.png.webp"
                alt="Badge 2"
                className="h-28 bg-white p-3 rounded-lg"
              />
              <img
                src="https://honesthomeinspect.com/wp-content/uploads/2024/12/l2.png.webp"
                alt="Badge 3"
                className="h-28 bg-white p-3 rounded-lg"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ReviewCard({ name, time, text }) {
  return (
    <div className="bg-[#f5f6f8] rounded-xl p-6 flex flex-col h-full hover:-translate-y-2 hover:shadow-lg transition-all duration-300 relative">
      <img
        src="https://cdn.trustindex.io/assets/platform/Google/icon.svg"
        alt="Google"
        className="absolute top-6 right-4 h-6"
      />
      <div className="flex items-center gap-3 mb-3">
        <div className="h-10 w-10 rounded-full bg-gray-400 flex items-center justify-center text-white font-semibold">
          {name.charAt(0)}
        </div>
        <div>
          <p className="font-medium">{name}</p>
          <p className="text-xs text-gray-500">{time}</p>
        </div>
      </div>

      <div className="flex gap-1 text-yellow-400 mb-3">
        {"★★★★★".split("").map((s, i) => (
          <span key={i}>★</span>
        ))}
      </div>

      <p className="text-sm text-gray-700 leading-relaxed">
        {text}
        <span className="text-gray-400 ml-1 cursor-pointer">Read more</span>
      </p>
    </div>
  );
}
