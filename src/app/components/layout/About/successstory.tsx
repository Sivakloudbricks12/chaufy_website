"use client";

import Image from "next/image";

export default function SuccessStory() {
  return (
    <section className="w-full bg-[#fffffff]">
      {/* 🔹 TOP CONTENT */}
      <div className="px-6 md:px-16 lg:px-24 py-16 relative">
        {/* GREEN CORNER SHAPES */}
        <div className="absolute top-0 left-0 w-6 h-6 bg-[#b6f04a] rounded-full"></div>

        <h1 className="text-3xl md:text-4xl font-semibold mb-6">
          Champions of Our Success Story
        </h1>

        <p className="text-gray-700 max-w-3xl leading-relaxed text-sm md:text-base">
          Behind every successful ride is a team that drives it forward.
          <br />
          Our Chaufy Champions from developers to drivers, designers to support
          teams are the heart of what makes Chaufy run smoothly.
        </p>
      </div>

      {/* 🔹 BOTTOM IMAGE SECTION */}
      <div className="relative w-full h-80 md:h-95 overflow-hidden">
        {/* BACKGROUND IMAGE */}
        <Image
          src="/about/join.jpg" // 👈 replace with your image
          alt="team"
          fill
          className="object-cover"
        />

        {/* GREEN OVERLAY (IMPORTANT FOR MATCHING UI) */}
        <div className="absolute inset-0 bg-[#b6f04a]/70"></div>

        {/* CONTENT OVER IMAGE */}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6 z-10">
          <h2 className="text-3xl md:text-4xl lg:text-[42px] font-medium text-black mb-4 leading-none flex items-center justify-center gap-3">
            Join @{" "}
            <span
              style={{ fontFamily: "Pondar, sans-serif" }}
              className="font-semibold tracking-normal text-black inline-block"
            >
              CHAUFY
            </span>
          </h2>

          <p className="text-gray-900 text-sm md:text-[17px] font-medium mb-8 max-w-2xl leading-relaxed">
            Join us in exploring a world of endless opportunities. Let’s find a
            spot for you.
          </p>

          {/* BUTTON */}
          <button className="bg-black text-white px-10 py-4 rounded-full text-sm md:text-base font-semibold hover:bg-neutral-900 transition shadow-lg">
            Work With Us
          </button>
        </div>
      </div>
    </section>
  );
}
