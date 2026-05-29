"use client";

import Image from "next/image";
import { Lightbulb, Users, Sprout, UserCheck, Sparkles } from "lucide-react";

export default function CareersPage() {
  return (
    <section className="w-full bg-transparent space-y-4">
      {/* 🔹 SECTION 1: JOIN THE RIDE (Hero Card) */}
      <div className="bg-[#f2f4f7] rounded-b-[40px] py-20 px-6 md:px-12 relative overflow-hidden shadow-[0_4px_25px_rgba(0,0,0,0.015)] border-b border-gray-100/50 w-full">
        {/* FLOATING NEON LIME ACCENT DOTS (Pin-to-pin mockup borders) */}
        <div className="absolute -left-6 top-6 w-12 h-12 bg-[#c5ff2a] rounded-full pointer-events-none z-0 opacity-90" />
        <div className="absolute right-6 bottom-6 w-5 h-5 bg-[#c5ff2a] rounded-full pointer-events-none z-0 opacity-90" />

        {/* CROP CIRCLE AVATARS (Pin-to-pin placements & glowing halos) */}
        {/* Top-Left Avatar (Girl) */}
        <div className="absolute top-[12%] left-[10%] w-20 h-20 rounded-full border-[3px] border-white shadow-[0_0_20px_#c5ff2a] overflow-hidden hover:scale-[1.03] transition-transform duration-300 z-10">
          <Image
            src="/career/c2.jpg"
            alt="Chaufy Team"
            fill
            className="object-cover object-center"
            priority
          />
        </div>
        {/* Top-Left Sparkles */}
        <Sparkles className="absolute top-[6%] left-[18%] text-gray-900 w-7 h-7 animate-pulse pointer-events-none z-10" />

        {/* Top-Right Avatar (Boy with glasses) */}
        <div className="absolute top-[10%] right-[10%] w-24 h-24 rounded-full border-[3px] border-white shadow-[0_0_20px_#c5ff2a] overflow-hidden hover:scale-[1.03] transition-transform duration-300 z-10">
          <Image
            src="/career/c3.jpg"
            alt="Chaufy Team"
            fill
            className="object-cover object-center"
            priority
          />
        </div>
        {/* Top-Right Sparkles */}
        <Sparkles className="absolute top-[5%] right-[22%] text-gray-900 w-8 h-8 animate-pulse pointer-events-none z-10" />

        {/* Middle-Left Avatar (Grayscale boy with sweeping crescent) */}
        <div className="absolute top-[48%] left-[4%] w-14 h-14 rounded-full border border-black p-0.5 z-10 hover:scale-[1.03] transition-transform duration-300">
          <div className="w-full h-full rounded-full overflow-hidden relative">
            <Image
              src="/career/c1.jpg"
              alt="Chaufy Team"
              fill
              className="object-cover object-center grayscale"
            />
          </div>
          {/* Crescent sweeping outer border line */}
          <div className="absolute -inset-1 border-t-2 border-r-2 border-black rounded-full pointer-events-none" />
        </div>

        {/* Middle-Right Avatar (Girl with thin border & sparkles) */}
        <div className="absolute bottom-[18%] right-[12%] w-14 h-14 rounded-full border border-white shadow-[0_0_12px_rgba(197,255,42,0.5)] overflow-hidden hover:scale-[1.03] transition-transform duration-300 z-10">
          <Image
            src="/career/c4.jpg"
            alt="Chaufy Team"
            fill
            className="object-cover object-center"
          />
        </div>
        {/* Middle-Right Sparkles */}
        <Sparkles className="absolute bottom-[28%] right-[8%] text-gray-900 w-6 h-6 animate-pulse pointer-events-none z-10" />

        {/* CONTENT */}
        <div className="text-center max-w-2xl mx-auto relative z-10">
          <h1 className="text-3xl md:text-4xl lg:text-[38px] font-extrabold text-gray-900 mb-4 tracking-tight leading-tight">
            Join the Ride with{" "}
            <span
              style={{ fontFamily: "Pondar, sans-serif" }}
              className="uppercase text-black tracking-normal"
            >
              CHAUFY
            </span>
          </h1>

          <p className="text-gray-700 font-medium mb-8 text-sm md:text-base max-w-lg mx-auto leading-relaxed">
            Be a part of our journey to make city travel smarter, faster, and
            safer.
          </p>

          <button
            onClick={() =>
              document
                .getElementById("open-positions")
                ?.scrollIntoView({ behavior: "smooth" })
            }
            className="bg-black text-white px-12 py-3.5 rounded-full mb-8 text-sm font-extrabold shadow-md hover:bg-neutral-800 transition-all duration-200 active:scale-[0.97] cursor-pointer"
          >
            View Open Positions
          </button>

          <p className="text-gray-600 text-xs sm:text-sm font-semibold max-w-xl mx-auto leading-relaxed">
            At Chaufy, we’re not just moving people we’re moving cities forward.
            If you’re passionate about innovation, technology, and impact, your
            journey starts here.
          </p>
        </div>
      </div>

      {/* 🔹 SECTION 2: WORK. LEARN. GROW. (Bottom Card) */}
      <div className="bg-[#f2f4f7] rounded-t-[40px] py-20 px-8 md:px-14 relative overflow-hidden shadow-[0_4px_25px_rgba(0,0,0,0.015)] border-t border-gray-100/50 w-full">
        <div className="max-w-5xl mx-auto w-full relative z-10">
          {/* DIAGONAL PULSING PAPER PLANES SVG */}
          <svg
            viewBox="0 0 240 180"
            className="w-48 h-36 md:w-56 md:h-44 absolute right-0 top-0 pointer-events-none select-none drop-shadow-[0_0_15px_rgba(197,255,42,0.25)] z-0"
          >
            {/* Plane 1 (Large main plane) */}
            <g className="translate-x-[40px] translate-y-[-10px] animate-pulse">
              <path
                d="M 50 120 L 150 40 L 110 130 L 95 110 L 80 125 L 83 105 Z"
                fill="#c5ff2a"
                stroke="#a3e635"
                strokeWidth="1.5"
              />
              <path
                d="M 150 40 L 95 110 L 50 120 Z"
                fill="#b5f63b"
                opacity="0.8"
              />
              {/* Speed lines */}
              <line
                x1="30"
                y1="130"
                x2="45"
                y2="122"
                stroke="#9ca3af"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <line
                x1="38"
                y1="140"
                x2="53"
                y2="132"
                stroke="#9ca3af"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </g>

            {/* Plane 2 (Top Left, medium) */}
            <g className="translate-x-[-10px] translate-y-[30px] scale-[0.7] opacity-90">
              <path
                d="M 50 120 L 150 40 L 110 130 L 95 110 L 80 125 L 83 105 Z"
                fill="#c5ff2a"
                stroke="#a3e635"
                strokeWidth="1.5"
              />
              <path
                d="M 150 40 L 95 110 L 50 120 Z"
                fill="#b5f63b"
                opacity="0.8"
              />
              <line
                x1="30"
                y1="130"
                x2="45"
                y2="122"
                stroke="#9ca3af"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </g>

            {/* Plane 3 (Bottom Right, small) */}
            <g className="translate-x-[90px] translate-y-[80px] scale-[0.5] opacity-80">
              <path
                d="M 50 120 L 150 40 L 110 130 L 95 110 L 80 125 L 83 105 Z"
                fill="#c5ff2a"
                stroke="#a3e635"
                strokeWidth="1.5"
              />
              <path
                d="M 150 40 L 95 110 L 50 120 Z"
                fill="#b5f63b"
                opacity="0.8"
              />
              <line
                x1="30"
                y1="130"
                x2="45"
                y2="122"
                stroke="#9ca3af"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </g>
          </svg>

          {/* TEXT DETAILS */}
          <div className="relative z-10 max-w-2xl text-left">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-4 tracking-tight">
              Work. <span className="font-extrabold text-black">Learn.</span>{" "}
              Grow.
            </h2>

            <p className="text-gray-700 font-semibold max-w-xl mb-12 text-sm sm:text-[15px] leading-relaxed">
              We believe in empowering our team with creativity, collaboration,
              and continuous learning. At Chaufy, every role contributes to
              shaping the future of mobility from product design to on road
              excellence.
            </p>
          </div>

          {/* ICON GRID */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-10 text-center relative z-10">
            {/* ITEM 1: INNOVATION */}
            <div className="group cursor-pointer">
              <div className="w-16 h-16 bg-[#c5ff2a] rounded-full flex items-center justify-center mx-auto mb-3 shadow-[0_4px_14px_rgba(197,255,42,0.25)] group-hover:scale-105 transition-transform duration-200">
                <Lightbulb className="text-black w-6.5 h-6.5" />
              </div>
              <p className="text-xs sm:text-sm font-bold text-gray-900">
                Innovation drives us
              </p>
            </div>

            {/* ITEM 2: TEAMWORK */}
            <div className="group cursor-pointer">
              <div className="w-16 h-16 bg-[#c5ff2a] rounded-full flex items-center justify-center mx-auto mb-3 shadow-[0_4px_14px_rgba(197,255,42,0.25)] group-hover:scale-105 transition-transform duration-200">
                <Users className="text-black w-6.5 h-6.5" />
              </div>
              <p className="text-xs sm:text-sm font-bold text-gray-900">
                Teamwork builds us
              </p>
            </div>

            {/* ITEM 3: GROWTH */}
            <div className="group cursor-pointer">
              <div className="w-16 h-16 bg-[#c5ff2a] rounded-full flex items-center justify-center mx-auto mb-3 shadow-[0_4px_14px_rgba(197,255,42,0.25)] group-hover:scale-105 transition-transform duration-200">
                <Sprout className="text-black w-6.5 h-6.5" strokeWidth={1.8} />
              </div>
              <p className="text-xs sm:text-sm font-bold text-gray-900">
                Growth inspires us
              </p>
            </div>

            {/* ITEM 4: INTEGRITY */}
            <div className="group cursor-pointer">
              <div className="w-16 h-16 bg-[#c5ff2a] rounded-full flex items-center justify-center mx-auto mb-3 shadow-[0_4px_14px_rgba(197,255,42,0.25)] group-hover:scale-105 transition-transform duration-200">
                <UserCheck className="text-black w-6.5 h-6.5" />
              </div>
              <p className="text-xs sm:text-sm font-bold text-gray-900">
                Integrity guides us
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
