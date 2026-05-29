"use client";

import Image from "next/image";

export default function EstimateAndRewards() {
  return (
    <section className="w-full bg-white">
      
      {/* 🔹 SECTION 1: Estimate Your Fare */}
      <div className="relative px-6 md:px-16 lg:px-24 py-20 border-b border-gray-100 overflow-hidden">
        {/* FLOATING DECORATIVE DOTS */}
        <div className="absolute top-12 left-28 w-6 h-6 bg-[#c5ff2a] rounded-full pointer-events-none opacity-85" />
        <div className="absolute bottom-16 -left-12 w-24 h-24 bg-[#c5ff2a] rounded-full pointer-events-none opacity-85" />
        <div className="absolute top-20 right-[35%] w-8 h-8 bg-[#c5ff2a] rounded-full pointer-events-none" />
        <div className="absolute top-40 right-20 w-8 h-8 bg-[#c5ff2a] rounded-full pointer-events-none" />

        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 items-center gap-12 relative z-10">
          {/* LEFT CONTENT */}
          <div className="lg:col-span-7 flex flex-col items-center text-center max-w-xl mx-auto lg:mx-0">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-3 tracking-tight">
              Estimate Your Fare
            </h2>

            <p className="text-gray-600 text-sm sm:text-base max-w-md mb-8 leading-relaxed">
              Enter your pickup and drop location to get an instant fare estimate.
            </p>

            {/* Neon Lime Action Button */}
            <button className="bg-[#ccff00] text-black font-extrabold text-sm py-3.5 px-10 rounded-2xl hover:shadow-[0_0_15px_rgba(163,230,53,0.5)] hover:bg-[#b5f63b] transition-all duration-200 active:scale-[0.97] mb-8 w-full max-w-[240px] shadow-sm">
              Download Now
            </button>

            {/* App Store Badges */}
            <div className="flex items-center justify-center gap-4">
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

          {/* RIGHT IMAGE: Premium Circular Frame */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="w-72 h-72 sm:w-80 sm:h-80 lg:w-[320px] lg:h-[320px] rounded-full bg-[#c5ff2a] flex items-end justify-center overflow-hidden border-4 border-white shadow-[0_8px_30px_rgba(0,0,0,0.06)] relative group">
              <Image
                src="/pricing/girl.png"
                alt="Refer and estimate"
                width={320}
                height={320}
                className="w-full h-[95%] object-cover object-top hover:scale-105 transition-transform duration-300 ease-out"
              />
            </div>
          </div>
        </div>
      </div>

      {/* 🔹 SECTION 2: Turn Rides into Rewards */}
      <div className="relative px-6 md:px-16 lg:px-24 py-20 overflow-hidden">
        {/* FLOATING DECORATIVE DOTS */}
        <div className="absolute bottom-20 -left-10 w-20 h-20 bg-[#c5ff2a] rounded-full pointer-events-none opacity-85" />
        <div className="absolute bottom-0 -right-6 w-14 h-14 bg-[#c5ff2a] rounded-full pointer-events-none opacity-85" />

        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 items-center gap-12 relative z-10">
          {/* LEFT CONTENT */}
          <div className="lg:col-span-7 flex flex-col items-center text-center max-w-xl mx-auto lg:mx-0">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight mb-4">
              Turn Rides into Rewards!
            </h2>

            <h3 className="text-2xl sm:text-3xl font-medium text-gray-900 mb-4 tracking-tight leading-tight">
              Invite. Ride. <span className="font-extrabold text-black">Earn ₹75.</span>
            </h3>

            <p className="text-gray-600 text-sm sm:text-base max-w-md mb-8 leading-relaxed">
              Every friend you refer to Chaufy brings you instant rewards.
            </p>

            {/* Neon Lime Action Button */}
            <button className="bg-[#ccff00] text-black font-extrabold text-sm py-3.5 px-10 rounded-2xl hover:shadow-[0_0_15px_rgba(163,230,53,0.5)] hover:bg-[#b5f63b] transition-all duration-200 active:scale-[0.97] mb-8 w-full max-w-[240px] shadow-sm">
              Invite Now
            </button>

            {/* How It Works Lists */}
            <div className="text-left w-full mt-4 border-t border-gray-100 pt-5">
              <p className="font-bold text-gray-900 text-sm sm:text-base mb-2.5">
                How It Works:
              </p>
              <ol className="list-decimal pl-5 text-gray-700 text-xs sm:text-sm space-y-1.5 font-medium leading-relaxed">
                <li>
                  Friend Joins & Rides – They download the Chaufy app and take their first ride.
                </li>
                <li>
                  You Earn ₹75 – Instantly get ₹75 credited to your Chaufy wallet!
                </li>
              </ol>
            </div>
          </div>

          {/* RIGHT IMAGE: Premium Circular Frame */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="w-72 h-72 sm:w-80 sm:h-80 lg:w-[320px] lg:h-[320px] rounded-full bg-[#c5ff2a] flex items-end justify-center overflow-hidden border-4 border-white shadow-[0_8px_30px_rgba(0,0,0,0.06)] relative group">
              <Image
                src="/pricing/girl1.png"
                alt="Refer and earn"
                width={320}
                height={320}
                className="w-full h-[95%] object-cover object-top hover:scale-105 transition-transform duration-300 ease-out"
              />
            </div>
          </div>
        </div>
      </div>

    </section>
  );
}
