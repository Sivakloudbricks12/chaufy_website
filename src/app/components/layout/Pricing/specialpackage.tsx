"use client";

import React from "react";

const SparklesGroup = ({ className }: { className?: string }) => (
  <div className={`pointer-events-none ${className}`}>
    {/* Main Star */}
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className="absolute top-1 left-2 w-4.5 h-4.5 text-yellow-400 drop-shadow-[0_1px_2px_rgba(0,0,0,0.1)]"
    >
      <path d="M12 0L14.5 9.5L24 12L14.5 14.5L12 24L9.5 14.5L0 12L9.5 9.5L12 0Z" />
    </svg>
    {/* Small Star Top Right */}
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className="absolute -top-1.5 left-6 w-2.5 h-2.5 text-yellow-400"
    >
      <path d="M12 0L14.5 9.5L24 12L14.5 14.5L12 24L9.5 14.5L0 12L9.5 9.5L12 0Z" />
    </svg>
    {/* Small Star Bottom Left */}
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className="absolute top-5 -left-1 w-2.5 h-2.5 text-yellow-400"
    >
      <path d="M12 0L14.5 9.5L24 12L14.5 14.5L12 24L9.5 14.5L0 12L9.5 9.5L12 0Z" />
    </svg>
  </div>
);

export default function SpecialPackages() {
  const packages = [
    {
      title: "Daily Commuter Plan",
      desc: (
        <>
          Save up to <span className="font-extrabold text-black">15%</span> on your daily rides!
          <br />
          Perfect for office-goers and students.
        </>
      ),
      note: "1 ride per day*",
    },
    {
      title: "Business Rides",
      desc: (
        <>
          Corporate packages for your team smart billing, monthly summaries, and priority support.
        </>
      ),
      note: "",
    },
    {
      title: "Weekend Saver",
      desc: (
        <>
          Flat <span className="font-extrabold text-black">₹50</span> off on your weekend cab rides.
        </>
      ),
      note: "Offer valid for one ride each week*",
    },
  ];

  return (
    <section className="w-full bg-white pb-24 pt-10">
      {/* 🔹 ENCLOSING LIGHT GREY CONTAINER FOR SCREENSHOT FIDELITY (Full width, top rounded, bottom straight) */}
      <div className="w-full bg-[#f4f5f7] rounded-t-[48px] md:rounded-t-[60px] rounded-b-none py-16 px-6 sm:px-10 md:px-16 shadow-sm border-t border-gray-100">
        
        {/* Content Wrapper centered with max-width */}
        <div className="max-w-6xl mx-auto">
          {/* SECTION TITLE */}
          <h2 className="text-2xl sm:text-[28px] font-extrabold text-gray-900 tracking-tight text-center mb-10">
            Special Packages
          </h2>

          {/* CARDS GRID */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {packages.map((item, i) => (
              <div
                key={i}
                className="group flex flex-col w-full rounded-[24px] overflow-hidden shadow-[0_8px_30px_rgba(0,0,0,0.02)] hover:scale-[1.02] hover:shadow-[0_12px_40px_rgba(0,0,0,0.05)] transition-all duration-300 border border-gray-200/10"
              >
                {/* 🔹 GREEN HEADER WITH PIXEL-PERFECT CONVEX WAVE OVERLAY */}
                <div className="bg-[#c5ff2a] text-center pt-6 pb-12 font-extrabold text-gray-900 text-sm sm:text-base relative w-full tracking-wide">
                  {/* Sparkles Group Top-Left */}
                  <SparklesGroup
                    className="absolute top-2 left-4 w-8 h-8 transition-all duration-300 opacity-0 scale-75 group-hover:opacity-100 group-hover:scale-100"
                  />

                  Smart Deals

                  {/* Sparkles Group Bottom-Right */}
                  <SparklesGroup
                    className="absolute top-6 right-8 w-8 h-8 transition-all duration-300 opacity-0 scale-75 group-hover:opacity-100 group-hover:scale-100"
                  />
                  
                  {/* Responsive SVG Wave Divider creating the smooth convex curve dipping rightward */}
                  <svg
                    viewBox="0 0 1440 320"
                    className="absolute bottom-0 left-0 w-full h-8 fill-current transition-colors duration-300 text-[#dcdce0] group-hover:text-white"
                    preserveAspectRatio="none"
                  >
                    <path d="M0,96C288,160,576,192,864,160C1152,128,1296,64,1440,32L1440,320L0,320Z"></path>
                  </svg>
                </div>

                {/* 🔹 CONTENT: Matches the soft grey bottom portion */}
                <div className="bg-[#dcdce0] group-hover:bg-white p-6 text-center flex-1 flex flex-col items-center justify-between transition-colors duration-300">
                  <div className="w-full">
                    <h3 className="text-base sm:text-lg font-bold text-gray-900 mb-3 tracking-tight">
                      {item.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-gray-700 leading-relaxed mb-4">
                      {item.desc}
                    </p>
                  </div>

                  {item.note && (
                    <p className="text-[11px] sm:text-xs text-gray-500 font-semibold mt-2 flex items-center gap-1">
                      <span className="text-[10px] select-none">•</span> {item.note}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
