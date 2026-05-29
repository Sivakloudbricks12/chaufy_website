"use client";

import React from "react";
import { Smartphone, MapPin, ShieldCheck, Headphones } from "lucide-react";

export default function WhyChoose() {
  const features = [
    {
      title: "Multiple ride options all in one app",
      iconType: "mobile",
    },
    {
      title: "Transparent, affordable pricing",
      iconType: "rupee",
    },
    {
      title: "Real-time tracking and instant updates",
      iconType: "map",
    },
    {
      title: "Verified drivers and safe rides",
      iconType: "shield",
    },
    {
      title: "24/7 availability and customer support",
      iconType: "support",
    },
  ];

  return (
    <>
      <section className="relative w-full bg-[#f5f5f5] rounded-t-[32px] md:rounded-t-[48px] rounded-b-none py-20 px-6 sm:px-12 md:px-16 lg:px-24 overflow-hidden z-10">
        
        {/* 🟢 Backdrop Decorative Lime Shapes matching the screenshot */}
        <div className="absolute -left-12 top-[10%] w-28 h-28 bg-[#b6f04a] rounded-full pointer-events-none z-0" />
        <div className="absolute left-8 bottom-8 w-6 h-6 bg-[#b6f04a] rounded-full pointer-events-none z-0" />
        <div className="absolute -right-6 top-[68%] w-14 h-14 bg-[#b6f04a] rounded-full pointer-events-none z-0" />
        <div className="absolute -bottom-16 -right-16 w-36 h-36 bg-[#b6f04a] rounded-full pointer-events-none z-0" />

        {/* 🔹 SECTION TITLE */}
        <h2 className="text-3xl sm:text-[38px] font-semibold text-black mb-16 tracking-tight text-center relative z-10 flex items-center justify-center flex-wrap gap-x-2.5 leading-none">
          Why Choose{" "}
          <span
            style={{ fontFamily: "Pondar, sans-serif" }}
            className="font-medium tracking-normal text-black text-2xl sm:text-4xl inline-block align-baseline"
          >
            CHAUFY
          </span>{" "}
          for All Your Needs?
        </h2>

        {/* 🔹 CENTERING FLEX CONTAINER */}
        <div className="relative z-10 flex flex-wrap justify-center gap-8 sm:gap-10 lg:gap-12 max-w-5xl mx-auto">
          {features.map((item, i) => (
            <div
              key={i}
              className="relative bg-[#b6f04a] w-full sm:w-[270px] h-[250px] rounded-[32px] flex flex-col items-center justify-center text-center p-6 shadow-[0_4px_20px_rgba(0,0,0,0.01)] transition-all duration-300 hover:scale-105 hover:shadow-[0_12px_30px_rgba(182,240,74,0.3)] cursor-pointer"
            >
              {/* SMALL WHITE DOT (Top-Right) */}
              <div className="absolute top-5 right-5 w-3.5 h-3.5 bg-white rounded-full" />

              {/* WHITE ICON CONTAINER (with white radial glow) */}
              <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mb-5 shadow-[0_0_20px_rgba(255,255,255,0.9)]">
                <IconRenderer type={item.iconType} />
              </div>

              {/* CARD TITLE */}
              <p className="text-gray-900 text-[15px] font-semibold tracking-tight leading-snug px-2">
                {item.title}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 🔹 CTA SECTION (Full Width, BG White) */}
      <section className="relative w-full bg-white py-20 px-6 sm:px-12 md:px-16 lg:px-24 border-t border-gray-100 z-10">
        <div className="max-w-5xl mx-auto grid lg:grid-cols-12 gap-8 sm:gap-10 items-center">
          {/* Left Side: Bold Title */}
          <div className="lg:col-span-5 text-center lg:text-left">
            <h3 className="text-3xl sm:text-[36px] font-extrabold text-gray-900 tracking-tight leading-tight">
              Book Your Ride or Delivery Now!
            </h3>
          </div>

          {/* Right Side: Paragraph and Download Button */}
          <div className="lg:col-span-7 flex flex-col items-center gap-6 lg:items-end">
            <p className="text-gray-600 text-sm sm:text-base leading-relaxed text-center lg:text-right max-w-lg">
              Experience fast, reliable, and affordable mobility with Chaufy.
              Download the app and get started today!
            </p>

            <button className="bg-[#b6f04a] text-black font-extrabold text-sm py-3.5 px-10 rounded-2xl hover:shadow-[0_0_15px_rgba(182,240,74,0.5)] hover:bg-[#a5e03b] transition-all duration-200 active:scale-[0.97] shadow-sm">
              Download Now
            </button>
          </div>
        </div>
      </section>
    </>
  );
}

function IconRenderer({ type }: { type: string }) {
  switch (type) {
    case "mobile":
      return (
        <div className="relative flex items-center justify-center">
          <Smartphone className="w-8 h-8 text-black stroke-[1.8]" />
          <span className="absolute -top-1 -right-1 w-4 h-4 bg-black text-white text-[9px] font-black rounded-full flex items-center justify-center border border-white">
            1
          </span>
        </div>
      );
    case "rupee":
      return (
        <span className="text-[32px] font-bold text-black font-sans leading-none">
          ₹
        </span>
      );
    case "map":
      return (
        <div className="relative flex items-center justify-center">
          <svg
            className="w-8 h-8 text-black stroke-[1.8]"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M9 6.75V15m6-6v8.25m.503 3.446 1.202-.832a2.25 2.25 0 0 0 .896-1.58V5.88a2.25 2.25 0 0 0-.9-1.723l-3.375-2.53a2.25 2.25 0 0 0-2.7 0L7.02 4.157a2.25 2.25 0 0 0-.9 1.722v11.732a2.25 2.25 0 0 0 .9 1.722l3.375 2.53a2.25 2.25 0 0 0 2.7 0l1.202-.832Z"
            />
          </svg>
          <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-black rounded-full border-2 border-white"></span>
        </div>
      );
    case "shield":
      return (
        <svg
          className="w-9 h-9 text-black stroke-[1.8]"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M9 12.75 11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 0 1-1.043 3.296 3.745 3.745 0 0 1-3.296 1.043A3.745 3.745 0 0 1 12 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 0 1-3.296-1.043 3.745 3.745 0 0 1-1.043-3.296A3.745 3.745 0 0 1 3 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 0 1 1.043-3.296 3.746 3.746 0 0 1 3.296-1.043A3.746 3.746 0 0 1 12 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 0 1 3.296 1.043 3.746 3.746 0 0 1 1.043 3.296A3.745 3.745 0 0 1 21 12Z"
          />
        </svg>
      );
    case "support":
      return (
        <div className="relative flex items-center justify-center">
          <Headphones className="w-8 h-8 text-black stroke-[1.8]" />
          <span className="absolute text-[8px] font-black text-white bg-black px-1 py-0.5 rounded-full border border-white translate-y-2">
            24/7
          </span>
        </div>
      );
    default:
      return null;
  }
}
