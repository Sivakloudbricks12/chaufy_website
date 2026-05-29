"use client";

import Image from "next/image";
import { FaCheckCircle } from "react-icons/fa";

export default function SafetyPage() {
  // 🔹 DATA
  const riderPoints = [
    "Every Chaufy rider is carefully verified with PAN Card, Aadhaar Card, and Driving License.",
    "A full background and criminal record check is done before onboarding.",
    "Experience a smooth, safe, and comfortable journey—just relax and enjoy the ride!",
    "Use in-app payments to avoid cash handling",
    "Report any issue directly through the Chaufy app",
    "Female riders can share ride details and emergency contacts with a trusted person.",
  ];

  const driverPoints = [
    "In-app navigation assistance",
    "SOS button for emergencies",
    "Secure digital payments",
    "Safety training & customer conduct monitoring",
  ];

  return (
    <section className="w-full">
      {/* 🔹 SECTION 1: Safety at Every Step (Hero) */}
      <div className="bg-[#f5f5f5] px-6 md:px-16 lg:px-24 py-10 grid grid-cols-1 lg:grid-cols-12 items-center gap-12 border-b border-gray-200/60 relative z-10">
        {/* Left Info Column */}
        <div className="lg:col-span-7 flex flex-col justify-center text-left lg:border-r lg:border-dashed lg:border-[#8bc5ff] lg:pr-12">
          <h1 className="text-3xl sm:text-[38px] font-extrabold text-gray-900 mb-6 tracking-tight leading-tight">
            Safety at Every Step
          </h1>

          <p className="text-[17px] sm:text-[19px] font-bold text-gray-950 mb-4 leading-relaxed">
            Every ride with Chaufy is built on trust, safety, and care.
          </p>

          <p className="text-gray-600 text-sm sm:text-base max-w-lg leading-relaxed font-semibold">
            From verified drivers to real time ride tracking, Chaufy ensures
            every journey is protected every time you ride.
          </p>
        </div>

        {/* Right Circular Collage Column */}
        <div className="lg:col-span-5 flex justify-center items-center py-6">
          <div className="relative w-72 h-72 sm:w-80 sm:h-80 flex items-center justify-center">
            {/* FLOATING NEON DECORATIVE DOTS */}
            <div className="absolute top-[18%] left-[-20px] w-6 h-6 bg-[#b6f04a] rounded-full pointer-events-none z-0" />
            <div className="absolute top-[48%] right-[-10px] w-4.5 h-4.5 bg-[#b6f04a] rounded-full pointer-events-none z-30" />

            {/* Center/Left Main Image Frame (Thin Green Border) */}
            <div className="w-48 h-48 sm:w-56 sm:h-56 rounded-full border-[3px] border-[#b6f04a] shadow-lg overflow-hidden relative z-10 hover:scale-[1.02] transition-transform duration-300">
              <Image
                src="/safety/s1.jpeg"
                alt="driver safety"
                fill
                className="object-cover object-center"
                priority
              />
            </div>

            {/* Top-Right Circular Image Frame (Thin Green Border) */}
            <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-full border-[3px] border-[#b6f04a] shadow-md overflow-hidden absolute -top-4 -right-6 z-20 hover:scale-[1.03] transition-transform duration-300">
              <Image
                src="/safety/s2.jpeg"
                alt="rider support"
                fill
                className="object-cover object-center"
              />
            </div>

            {/* Bottom-Right Circular Image Frame (Thin Green Border) */}
            <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-full border-[3px] border-[#b6f04a] shadow-md overflow-hidden absolute -bottom-4 -right-4 z-20 hover:scale-[1.03] transition-transform duration-300">
              <Image
                src="/safety/s3.jpeg"
                alt="secure driver"
                fill
                className="object-cover object-center"
              />
            </div>
          </div>
        </div>
      </div>

      {/* 🔹 SECTION 2: Our Promise of Protection */}
      <div className="bg-white px-6 md:px-16 lg:px-24 py-10 grid grid-cols-1 lg:grid-cols-12 items-center gap-12 border-b border-gray-200/60 relative z-10">
        {/* Left Column */}
        <div className="lg:col-span-7 flex flex-col justify-center text-left">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 mb-6 tracking-tight leading-tight">
            Our Promise of Protection
          </h2>

          <p className="text-gray-700 text-sm sm:text-base max-w-xl leading-relaxed font-semibold">
            At Chaufy, your safety is never an afterthought — it’s at the core
            of everything we do. We’ve designed our platform with advanced
            technology, trained partners, and 24×7 support to make your travel
            worry-free.
          </p>
        </div>

        {/* Right Customer Support Column */}
        <div className="lg:col-span-5 flex justify-center relative">
          {/* Support Representative Photo Frame */}
          <Image
            src="/safety/salesgirl.png"
            alt="24/7 customer support"
            width={600}
            height={600}
            className=""
          />

          {/* Floating lime checkmark shield overlays matching the screenshot */}
          {/* 1. Large Top-Left Shield */}
          <div className="absolute top-1/4 left-[-20px] w-12 h-12 text-[#b6f04a] filter drop-shadow-md z-20 hover:scale-110 transition-transform duration-200 cursor-default">
            <svg
              viewBox="0 0 24 24"
              fill="currentColor"
              className="w-full h-full"
            >
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
              <path
                d="M9 11l2 2 4-4"
                stroke="white"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
              />
            </svg>
          </div>

          {/* 2. Medium Bottom-Left Shield near laptop */}
          <div className="absolute bottom-8 left-[18%] w-8 h-8 text-[#b6f04a] filter drop-shadow-md z-20 hover:scale-110 transition-transform duration-200 cursor-default">
            <svg
              viewBox="0 0 24 24"
              fill="currentColor"
              className="w-full h-full"
            >
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
              <path
                d="M9 11l2 2 4-4"
                stroke="white"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
              />
            </svg>
          </div>

          {/* 3. Medium Right Shield */}
          <div className="absolute top-1/2 right-[-15px] w-9 h-9 text-[#b6f04a] filter drop-shadow-md z-20 hover:scale-110 transition-transform duration-200 cursor-default">
            <svg
              viewBox="0 0 24 24"
              fill="currentColor"
              className="w-full h-full"
            >
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
              <path
                d="M9 11l2 2 4-4"
                stroke="white"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
              />
            </svg>
          </div>
        </div>
      </div>

      {/* 🔹 SECTION 3: Stay Safe Every Ride (Rider Safety) */}
      <div className="bg-[#f5f5f5] px-6 md:px-16 lg:px-24 py-10 grid grid-cols-1 lg:grid-cols-12 items-center gap-12 border-b border-gray-200/60 relative">
        {/* Horizontal Accent Pill at the top border */}
        <div className="absolute top-0 left-6 md:left-16 lg:left-24 w-28 h-1.5 bg-[#b6f04a] rounded-full -translate-y-1/2 z-20 pointer-events-none" />

        {/* Left Column */}
        <div className="lg:col-span-7 flex flex-col justify-center text-left relative pl-2">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 mb-6 tracking-tight">
            Stay Safe Every Ride
          </h2>

          <ul className="text-gray-700 text-xs sm:text-sm space-y-3.5 font-semibold leading-relaxed">
            {riderPoints.map((point, i) => (
              <li key={i} className="flex items-start gap-2.5">
                <span className="text-gray-950 font-extrabold select-none">
                  •
                </span>
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Right Image Column */}
        <div className="lg:col-span-5 flex justify-center">
          <div className="relative w-80 h-56 sm:w-96 sm:h-64 rounded-[28px] border-[3px] border-[#b6f04a] shadow-sm overflow-hidden group bg-white">
            <Image
              src="/safety/stylishgirl.jpg"
              alt="Stay Safe Every Ride"
              fill
              className="object-cover object-center group-hover:scale-105 transition-transform duration-300"
            />
          </div>
        </div>
      </div>

      {/* 🔹 SECTION 4: Safety for Our Drivers (Driver Safety) */}
      <div className="bg-[#f5f5f5] px-6 md:px-16 lg:px-24 py-10 grid grid-cols-1 lg:grid-cols-12 items-center gap-12 border-b border-gray-200/60 relative">
        {/* Vertical Accent Pill at the left border */}
        <div className="absolute left-0 top-[35%] w-1.5 h-16 bg-[#b6f04a] rounded-full z-20 pointer-events-none" />

        {/* Left Column */}
        <div className="lg:col-span-7 flex flex-col justify-center text-left relative pl-2">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 mb-6 tracking-tight">
            Safety for Our Drivers
          </h2>

          <ul className="text-gray-700 text-xs sm:text-sm space-y-3.5 font-semibold leading-relaxed">
            {driverPoints.map((point, i) => (
              <li key={i} className="flex items-start gap-2.5">
                <span className="text-gray-950 font-extrabold select-none">
                  •
                </span>
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Right Image Column */}
        <div className="lg:col-span-5 flex justify-center">
          <div className="relative w-80 h-56 sm:w-96 sm:h-64 overflow-visible">
            {/* Vertical Accent Pill to the left of the image wrapper */}
            <div className="absolute -left-3 top-[35%] w-1.5 h-16 bg-[#b6f04a] rounded-full z-10 pointer-events-none" />

            <div className="relative w-full h-full rounded-[28px] border-[3px] border-[#b6f04a] shadow-sm overflow-hidden group bg-white">
              <Image
                src="/safety/rider.jpg"
                alt="Safety for Our Drivers"
                fill
                className="object-cover object-center group-hover:scale-105 transition-transform duration-300"
              />
            </div>
          </div>
        </div>
      </div>

      {/* 🔹 SECTION 5: Powered by Smart Safety Tech */}
      <div className="bg-[#ffffff] px-6 md:px-16 lg:px-24 py-10 grid grid-cols-1 lg:grid-cols-12 items-center gap-12 relative pb-24">
        {/* Left Column */}
        <div className="lg:col-span-7 flex flex-col justify-center text-left">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 mb-4 tracking-tight leading-tight">
            Powered by Smart Safety Tech
          </h2>

          <p className="text-gray-600 text-sm sm:text-base max-w-xl leading-relaxed font-semibold">
            AI-based monitoring, real-time alerts, and ride data encryption
            ensure a secure experience from pickup to drop-off.
          </p>
        </div>

        {/* Right Column: Premium Glowing Pulsing SVG Shield */}
        <div className="lg:col-span-5 flex justify-center">
          <div className="relative w-56 h-56 sm:w-64 sm:h-64 flex items-center justify-center">
            {/* Tech SVG circuit shield */}
            <svg
              viewBox="0 0 200 200"
              className="w-48 h-48 sm:w-56 sm:h-56 mx-auto drop-shadow-[0_0_20px_rgba(182,240,74,0.25)] select-none"
            >
              {/* Circuit background lines */}
              <path
                d="M 20 100 A 80 80 0 1 1 180 100"
                fill="none"
                stroke="#b6f04a"
                strokeWidth="1"
                strokeDasharray="3,3"
                opacity="0.4"
              />
              <path
                d="M 40 100 A 60 60 0 1 1 160 100"
                fill="none"
                stroke="#b6f04a"
                strokeWidth="1"
                strokeDasharray="5,5"
                opacity="0.3"
              />

              {/* Outer pulsing ring */}
              <circle
                cx="100"
                cy="100"
                r="85"
                fill="none"
                stroke="#b6f04a"
                strokeWidth="1.5"
                className="animate-ping origin-center [animation-duration:3s]"
                opacity="0.2"
              />

              {/* Tech circular markings */}
              <circle
                cx="100"
                cy="100"
                r="75"
                fill="none"
                stroke="#b6f04a"
                strokeWidth="1.5"
                strokeDasharray="20,10,5,10"
                className="animate-[spin_40s_linear_infinite] origin-center"
              />
              <circle
                cx="100"
                cy="100"
                r="62"
                fill="none"
                stroke="#b6f04a"
                strokeWidth="1"
                strokeDasharray="4,8"
                className="animate-[spin_20s_linear_infinite_reverse] origin-center"
                opacity="0.6"
              />

              {/* Circuit connection nodes */}
              <circle
                cx="100"
                cy="25"
                r="3"
                fill="#b6f04a"
                className="animate-pulse"
              />
              <circle
                cx="175"
                cy="100"
                r="3"
                fill="#b6f04a"
                className="animate-pulse"
              />
              <circle
                cx="100"
                cy="175"
                r="3"
                fill="#b6f04a"
                className="animate-pulse"
              />
              <circle
                cx="25"
                cy="100"
                r="3"
                fill="#b6f04a"
                className="animate-pulse"
              />

              {/* Main green glowing shield group */}
              <g className="translate-y-[-2px] hover:scale-[1.03] transition-transform duration-300 origin-center cursor-pointer">
                <path
                  d="M 100 45 C 122 45 138 52 142 70 C 142 108 116 135 100 152 C 84 135 58 108 58 70 C 62 52 78 45 100 45 Z"
                  fill="#b6f04a"
                  fillOpacity="0.1"
                  stroke="#b6f04a"
                  strokeWidth="4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="drop-shadow-[0_0_8px_rgba(182,240,74,0.4)]"
                />

                {/* Inner shield accent */}
                <path
                  d="M 100 55 C 116 55 128 60 131 73 C 131 100 112 122 100 137 C 88 122 69 100 69 73 C 72 60 84 55 100 55 Z"
                  fill="#b6f04a"
                  fillOpacity="0.15"
                  stroke="#b6f04a"
                  strokeWidth="1.5"
                  strokeDasharray="4,4"
                  opacity="0.8"
                />

                {/* Keyhole icon in center */}
                <path
                  d="M 100 82 A 9 9 0 0 0 91 91 C 91 96 94 99.5 98 100.5 L 98 114 L 102 114 L 102 100.5 C 106 99.5 109 96 109 91 A 9 9 0 0 0 100 82 Z M 100 87 A 4 4 0 1 1 96 91 A 4 4 0 0 1 100 87 Z"
                  fill="#ffffff"
                  className="drop-shadow-[0_2px_4px_rgba(0,0,0,0.15)]"
                />
              </g>
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
