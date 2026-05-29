"use client";

import Image from "next/image";

export default function AboutHeroPage() {
  return (
    <section className="w-full bg-white pt-16 pb-0 px-0 relative overflow-hidden">
      {/* 🔹 TOP SECTION & TAGLINE WRAPPER (Centered & Padded) */}
      <div className="max-w-7xl mx-auto px-6 md:px-16 lg:px-24 w-full">
        {/* 🔹 TOP SECTION */}
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* LEFT TEXT */}
          <div>
            <h1 className="text-3xl md:text-4xl font-semibold mb-6 flex items-baseline gap-2">
              About{" "}
              <span
                style={{ fontFamily: "Pondar, sans-serif" }}
                className="font-medium tracking-normal text-black text-2xl md:text-3xl lg:text-[40px] leading-none"
              >
                CHAUFY
              </span>
            </h1>

            <p className="text-gray-700 leading-relaxed mb-4">
              Chaufy is your trusted all-in-one mobility and delivery app
              offering bike, cab, auto, and parcel services designed for
              everyday convenience. We make city travel faster, safer, and more
              affordable, all while putting customers first.
            </p>

            <p className="text-gray-700 leading-relaxed mb-4">
              Whether you’re heading to work, catching a ride home, or sending
              an urgent delivery
              <br />
              <span className="font-semibold">
                — Chaufy makes it easy in just one tap.
              </span>
            </p>

            <p className="text-gray-700 leading-relaxed">
              With verified drivers, real-time tracking, and 24/7 service, we’re
              redefining how India moves
              <br />
              <span className="font-semibold">— One smart ride at a time.</span>
            </p>
          </div>

          {/* RIGHT IMAGES */}
          <div className="relative flex justify-center lg:justify-end w-full pr-24">
            <div className="relative flex flex-col items-start pl-6 w-fit">
              {/* TOP IMAGE WRAPPER (with circle and bar tucked inside) */}
              <div className="relative w-40 h-48 z-10">
                {/* GREEN CIRCLE */}
                <div className="absolute -right-24 -top-8 w-40 h-40 bg-[#b6f04a] rounded-full z-0"></div>

                {/* VERTICAL GREEN BAR */}
                <div className="absolute -left-3 top-20 w-6 h-24 bg-[#b6f04a] rounded-full z-0"></div>

                {/* SMALL IMAGE */}
                <div className="relative w-full h-full shadow-md rounded-none rounded-tr-[96px] overflow-hidden border-4 border-[#b6f04a] bg-white z-10">
                  <Image
                    src="/about/girl.jpg"
                    alt="girl"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>

              {/* BIG IMAGE (Stacked exactly below the top image with mt-4 gap and no overlap) */}
              <div className="relative z-10 w-72 h-48 mt-4 shadow-md rounded-none rounded-tr-[96px] rounded-bl-[96px] overflow-hidden border-4 border-[#b6f04a]">
                <Image
                  src="/about/ride.jpg"
                  alt="ride"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>

        {/* 🔹 TAGLINE */}
        <div className="text-center mt-24 mb-16 relative z-10">
          <h2 className="text-xl md:text-[28px] font-normal leading-relaxed text-gray-800">
            Your City. Your Ride. Your App. — That’s{" "}
            <span
              style={{ fontFamily: "Pondar, sans-serif" }}
              className="font-medium tracking-normal text-black text-2xl md:text-[34px] inline-block align-baseline"
            >
              CHAUFY
            </span>
          </h2>
        </div>
      </div>

      {/* 🔹 FOUNDER SECTION (Full Width, Top Corners Rounded, Bottom Corners No Radius) */}
      <div className="w-full bg-[#f5f5f5] rounded-t-[32px] md:rounded-t-[48px] rounded-b-none py-16 px-6 md:px-16 lg:px-24 relative z-10 mt-12">
        {/* Large green circle peaking from top-left of the card */}
        <div className="absolute -top-12 -left-12 w-28 h-28 bg-[#b6f04a] rounded-full z-[-1] pointer-events-none"></div>

        <div className="max-w-7xl mx-auto w-full grid lg:grid-cols-[1.2fr_1.8fr] gap-12 items-center">
          {/* LEFT TEXT */}
          <div>
            <h2 className="text-4xl md:text-[44px] font-bold text-black tracking-tight mb-6">
              Founder’s Note
            </h2>

            <p className="text-gray-700 text-base md:text-[17px] leading-relaxed max-w-md md:max-w-lg">
              The visionary behind Chaufy, started this journey with a simple
              goal to make daily commuting and local deliveries seamless,
              reliable, and accessible for everyone.
            </p>
          </div>

          {/* RIGHT FOUNDERS */}
          <div className="flex flex-wrap md:flex-nowrap items-center gap-8 md:gap-10 lg:gap-12 justify-center lg:justify-end relative py-6">
            {/* Green decoration dots around right section */}
            <div className="absolute top-[-10px] left-[32%] w-2.5 h-2.5 bg-[#b6f04a] rounded-full opacity-80 z-10 pointer-events-none"></div>
            <div className="absolute top-[5px] right-[14%] w-7 h-7 bg-[#b6f04a] rounded-full opacity-85 z-10 pointer-events-none"></div>
            <div className="absolute bottom-[20%] right-[16%] w-3.5 h-3.5 bg-[#b6f04a] rounded-full opacity-80 z-10 pointer-events-none"></div>
            <div className="absolute bottom-[0px] left-[38%] w-6 h-6 bg-[#b6f04a] rounded-full opacity-80 z-10 pointer-events-none"></div>

            {/* FOUNDER 1 */}
            <div className="text-center flex flex-col items-center">
              <div className="relative w-28 h-28 md:w-[120px] md:h-[120px] rounded-full border-4 border-[#b6f04a] shadow-[0_0_25px_rgba(182,240,74,0.85)] overflow-hidden mb-4 bg-white flex-shrink-0">
                <Image
                  src="/about/ceo1.jpg"
                  alt="Nizam Syed"
                  fill
                  className="object-cover"
                />
              </div>
              <p className="text-[15px] md:text-[17px] font-bold text-black mb-1">
                Nizam Syed
              </p>
              <p className="text-xs md:text-sm text-gray-500 font-medium">
                Founder
              </p>
            </div>

            {/* FOUNDER 2 */}
            <div className="text-center flex flex-col items-center">
              <div className="relative w-28 h-28 md:w-[120px] md:h-[120px] rounded-full border-4 border-[#b6f04a] shadow-[0_0_25px_rgba(182,240,74,0.85)] flex items-center justify-center mb-4 bg-[#c0c0c0] flex-shrink-0">
                <svg
                  className="w-12 h-12 text-[#2e2e2e]"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  strokeWidth="1.5"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z"
                  />
                </svg>
              </div>
              <p className="text-[15px] md:text-[17px] font-bold text-black mb-1">
                Ashwaq Mohammed
              </p>
              <p className="text-xs md:text-sm text-gray-500 font-medium">
                Co - Founder
              </p>
            </div>

            {/* FOUNDER 3 */}
            <div className="text-center flex flex-col items-center">
              <div className="relative w-28 h-28 md:w-[120px] md:h-[120px] rounded-full border-4 border-[#b6f04a] shadow-[0_0_25px_rgba(182,240,74,0.85)] overflow-hidden mb-4 bg-white flex-shrink-0">
                <Image
                  src="/about/ceo2.jpg"
                  alt="Sravani Reddy"
                  fill
                  className="object-cover"
                />
              </div>
              <p className="text-[15px] md:text-[17px] font-bold text-black mb-1">
                Sravani Reddy
              </p>
              <p className="text-xs md:text-sm text-gray-500 font-medium">
                Co - Founder
              </p>
            </div>
          </div>
        </div>

        {/* Bottom-right corner green circle */}
        <div className="absolute bottom-[-16px] right-[-16px] w-12 h-12 bg-[#b6f04a] rounded-full z-10 pointer-events-none"></div>
      </div>

      {/* 🔹 BOTTOM-LEFT GREEN CORNER DECORATION CIRCLE */}
      <div className="absolute -bottom-20 -left-20 w-48 h-48 bg-[#b6f04a] rounded-full z-0 pointer-events-none"></div>
    </section>
  );
}
