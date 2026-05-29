"use client";

import Image from "next/image";
import Link from "next/link";

export default function ServicesSection() {
  return (
    <section className="w-full bg-[#f3f3f3] px-6 md:px-16 lg:px-24 py-20 relative overflow-hidden">
      {/* Background decoration dots/accents if needed */}
      <div className="absolute -top-24 -left-24 w-48 h-48 bg-[#b6f04a] rounded-full opacity-30 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto grid lg:grid-cols-[1.1fr_0.9fr] gap-16 items-center relative z-10">
        {/* 🔹 LEFT CONTENT */}
        <div>
          <h1 className="text-xl font-bold text-black tracking-wide uppercase mb-3 flex items-center gap-2">
            <span className="w-2 h-2 bg-[#b6f04a] rounded-full"></span>
            Our Services
          </h1>

          <h2 className="text-4xl md:text-[50px] font-bold text-black leading-tight tracking-tight mb-6">
            Smart Rides for Every Need
          </h2>

          <p className="text-gray-700 text-base md:text-lg leading-relaxed mb-8 max-w-lg">
            Whether you’re heading to work, running errands, or sending
            something important. Chaufy has the perfect ride for you.
            <br />
            <br />
            Choose from bikes, cabs, autos, or parcel delivery, and enjoy safe,
            affordable, and hassle free travel all in one app.
          </p>
          <Link href="/careers">
            <button className="bg-black text-white px-10 py-4 rounded-full text-sm md:text-base font-semibold hover:bg-neutral-900 transition shadow-lg">
              Work With Us
            </button>
          </Link>
        </div>

        {/* 🔹 RIGHT CIRCULAR DESIGN */}
        <div className="relative flex justify-center lg:justify-end w-full py-8 sm:py-0">
          {/* MAIN CIRCLE CONTAINER */}
          <div className="relative w-[280px] h-[280px] sm:w-[340px] sm:h-[340px] md:w-[380px] md:h-[380px] flex-shrink-0">
            {/* TOP LEFT */}
            <div className="absolute top-0 left-0 w-[calc(50%-3px)] h-[calc(50%-3px)] overflow-hidden rounded-tl-full bg-white shadow-sm">
              <Image
                src="/services/s1.jpg"
                alt="scooter"
                fill
                className="object-cover"
              />
            </div>

            {/* TOP RIGHT */}
            <div className="absolute top-0 right-0 w-[calc(50%-3px)] h-[calc(50%-3px)] overflow-hidden rounded-tr-full bg-white shadow-sm">
              <Image
                src="/services/s2.jpg"
                alt="auto"
                fill
                className="object-cover"
              />
            </div>

            {/* BOTTOM LEFT */}
            <div className="absolute bottom-0 left-0 w-[calc(50%-3px)] h-[calc(50%-3px)] overflow-hidden rounded-bl-full bg-white shadow-sm">
              <Image
                src="/services/s3.jpg"
                alt="taxi"
                fill
                className="object-cover"
              />
            </div>

            {/* BOTTOM RIGHT */}
            <div className="absolute bottom-0 right-0 w-[calc(50%-3px)] h-[calc(50%-3px)] overflow-hidden rounded-br-full bg-white shadow-sm">
              <Image
                src="/services/s4.jpg"
                alt="delivery"
                fill
                className="object-cover"
              />
            </div>

            {/* 🔹 TOP LEFT FLOATING AVATAR */}
            <div className="absolute left-[-28px] top-[14%] w-[68px] h-[68px] sm:w-[76px] sm:h-[76px] z-20">
              <div className="absolute inset-[-5px] border-[2.5px] border-b-[#b6f04a] border-l-[#b6f04a] border-t-transparent border-r-transparent rounded-full pointer-events-none rotate-6"></div>
              <div className="relative w-full h-full rounded-full overflow-hidden border-2 border-white shadow-md bg-white">
                <Image
                  src="/services/s5.jpg"
                  alt="avatar-left"
                  fill
                  className="object-cover"
                />
              </div>
            </div>

            {/* 🔹 BOTTOM RIGHT FLOATING AVATAR */}
            <div className="absolute right-[-28px] bottom-[14%] w-[68px] h-[68px] sm:w-[76px] sm:h-[76px] z-20">
              <div className="absolute inset-[-5px] border-[2.5px] border-t-[#b6f04a] border-r-[#b6f04a] border-b-transparent border-l-transparent rounded-full pointer-events-none rotate-6"></div>
              <div className="relative w-full h-full rounded-full overflow-hidden border-2 border-white shadow-md bg-white">
                <Image
                  src="/services/s6.jpg"
                  alt="avatar-right"
                  fill
                  className="object-cover"
                />
              </div>
            </div>

            {/* 🔹 DOUBLE GEAR ICONS (SVG for premium look) */}
            <div className="absolute top-4 right-4 sm:top-6 sm:right-6 flex items-start gap-1 pointer-events-none z-20">
              <svg
                className="w-10 h-10 text-[#b6f04a] animate-[spin_10s_linear_infinite]"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                strokeWidth="1.5"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                />
              </svg>
              <svg
                className="w-6 h-6 text-[#b6f04a] mt-4 -ml-2 animate-[spin_6s_linear_infinite_reverse]"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                strokeWidth="1.5"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
