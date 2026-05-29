"use client";

import Image from "next/image";

export default function DownloadPage() {
  return (
    <section className="w-full bg-[#f8f9fa]">
      {/* 🔹 SECTION 2: Ready to Ride Safe with Chaufy? (Download CTA) */}
      <div className="px-6 md:px-16 lg:px-24 py-20 text-center relative overflow-hidden">
        {/* TEXT DETAILS */}
        <div className="max-w-2xl mx-auto relative z-10">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 mb-3 tracking-tight">
            Ready to Ride Safe with Chaufy?
          </h2>

          <p className="text-gray-700 text-sm sm:text-base mb-8 font-semibold leading-relaxed max-w-lg mx-auto">
            Every journey matters ride confidently knowing Chaufy’s got your
            back.
          </p>

          {/* Neon lime action button */}
          <button className="bg-[#c5ff2a] text-black font-extrabold text-sm py-3.5 px-12 rounded-[16px] hover:shadow-[0_0_15px_rgba(197,255,42,0.5)] hover:bg-[#b5f63b] active:scale-[0.97] transition-all duration-200 mb-8 shadow-sm cursor-pointer">
            Download Now
          </button>

          {/* App Store Badges */}
          <div className="flex justify-center items-center gap-4 mb-8 flex-wrap">
            <Image
              src="/home/appstore.png"
              alt="App Store"
              width={130}
              height={40}
              className="object-contain hover:scale-105 transition-transform duration-200 cursor-pointer"
            />
            <Image
              src="/home/gplay.png"
              alt="Google Play"
              width={130}
              height={40}
              className="object-contain hover:scale-105 transition-transform duration-200 cursor-pointer"
            />
          </div>
        </div>

        {/* RIGHT PHOTO ILLUSTRATION (Vespa Scooter Rider) */}
        <div className="mt-8 lg:mt-0 flex justify-center lg:block relative z-0">
          <div className="lg:absolute lg:right-12 lg:bottom-4 w-[240px] h-[160px] sm:w-[280px] sm:h-[185px] relative overflow-hidden hover:scale-[1.02] transition-transform duration-300">
            <Image
              src="/safety/driver.png"
              alt="Ride scooter safely"
              fill
              className=""
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
}
