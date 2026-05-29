"use client";

import Image from "next/image";
import { FaFacebookF, FaInstagram, FaLinkedinIn } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

export default function ContactFormSection() {
  return (
    <section className="w-full bg-white px-6 md:px-16 lg:px-24 py-16 relative overflow-hidden">
      {/* 🔹 FLOATING DECORATIVE ACCENTS */}
      <div className="absolute -left-4 top-[70%] w-8 h-8 bg-[#c5ff2a] rounded-full pointer-events-none opacity-85" />
      <div className="absolute -right-8 top-[35%] w-16 h-16 bg-[#c5ff2a] rounded-full pointer-events-none opacity-85" />
      <div className="absolute right-[15%] bottom-4 w-3.5 h-3.5 bg-[#c5ff2a] rounded-full pointer-events-none opacity-85" />

      {/* 🔹 FORM CARD CONTAINER */}
      <div className="max-w-6xl mx-auto rounded-[32px] overflow-hidden grid grid-cols-1 lg:grid-cols-2 shadow-[0_10px_35px_rgba(0,0,0,0.015)] border border-gray-100/50 bg-[#f2f4f7] mb-20 relative z-10">
        {/* LEFT: FORM FIELDS */}
        <form
          onSubmit={(e) => e.preventDefault()}
          className="p-8 md:p-12 lg:p-14 flex flex-col justify-center gap-5"
        >
          <div className="space-y-1.5">
            <label className="block text-gray-900 font-semibold text-[15px] sm:text-base mb-1">
              Name
            </label>
            <input
              type="text"
              className="w-full border border-gray-300 rounded-[16px] px-5 py-3.5 bg-[#f8f9fa] text-gray-900 placeholder:text-gray-400 focus:border-black focus:bg-white transition-all duration-200 outline-none text-sm font-medium shadow-sm"
              placeholder="Enter Your Full Name"
            />
          </div>

          <div className="space-y-1.5">
            <label className="block text-gray-900 font-semibold text-[15px] sm:text-base mb-1">
              Email
            </label>
            <input
              type="email"
              className="w-full border border-gray-300 rounded-[16px] px-5 py-3.5 bg-[#f8f9fa] text-gray-900 placeholder:text-gray-400 focus:border-black focus:bg-white transition-all duration-200 outline-none text-sm font-medium shadow-sm"
              placeholder="Enter Your Email ID"
            />
          </div>

          <div className="space-y-1.5">
            <label className="block text-gray-900 font-semibold text-[15px] sm:text-base mb-1">
              Phone Number
            </label>
            <input
              type="tel"
              className="w-full border border-gray-300 rounded-[16px] px-5 py-3.5 bg-[#f8f9fa] text-gray-900 placeholder:text-gray-400 focus:border-black focus:bg-white transition-all duration-200 outline-none text-sm font-medium shadow-sm"
              placeholder="Enter Your Phone Number"
            />
          </div>

          <div className="space-y-1.5">
            <label className="block text-gray-900 font-semibold text-[15px] sm:text-base mb-1">
              Message
            </label>
            <textarea
              rows={4}
              className="w-full border border-gray-300 rounded-[16px] px-5 py-3.5 bg-[#f8f9fa] text-gray-900 placeholder:text-gray-400 focus:border-black focus:bg-white transition-all duration-200 outline-none text-sm font-medium resize-none shadow-sm"
              placeholder="Enter Your Message"
            />
          </div>

          <button
            type="submit"
            className="self-center bg-[#b6f04a] text-black font-bold text-base py-3.5 px-20 rounded-[18px] hover:shadow-[0_4px_15px_rgba(182,240,74,0.35)] hover:bg-[#a5e03b] transition-all duration-200 active:scale-[0.98] mt-3 shadow-sm cursor-pointer text-center"
          >
            Submit
          </button>
        </form>

        {/* RIGHT: PHOTO PANEL */}
        <div className="relative min-h-[360px] lg:min-h-full w-full overflow-hidden">
          <Image
            src="/contact/phone.jpg"
            alt="Contact us"
            fill
            className="object-cover object-left"
            sizes="(max-w-1024px) 100vw, 50vw"
            priority
          />
        </div>
      </div>

      {/* 🔹 CONNECT WITH US SECTION */}
      <div className="text-center relative z-10">
        <h2 className="text-3xl sm:text-[36px] font-extrabold text-gray-900 mb-12 tracking-tight">
          Connect With Us
        </h2>

        <div className="flex justify-center gap-10 md:gap-14 flex-wrap items-center">
          {/* FACEBOOK */}
          <div className="flex flex-col items-center group cursor-pointer">
            <div className="w-16 h-16 bg-[#1877f2] rounded-full flex items-center justify-center shadow-[0_4px_12px_rgba(24,119,242,0.2)] group-hover:scale-105 transition-transform duration-250">
              <FaFacebookF className="text-white text-[22px]" />
            </div>
            <p className="mt-3 text-xs sm:text-sm font-bold text-gray-700 tracking-tight group-hover:text-black transition-colors">
              @chaufy
            </p>
          </div>

          {/* INSTAGRAM */}
          <div className="flex flex-col items-center group cursor-pointer">
            <div className="w-16 h-16 bg-gradient-to-tr from-[#f9ce34] via-[#ee2a7b] to-[#6228d7] rounded-[18px] flex items-center justify-center shadow-[0_4px_12px_rgba(238,42,123,0.2)] group-hover:scale-105 transition-transform duration-250">
              <FaInstagram className="text-white text-[24px]" />
            </div>
            <p className="mt-3 text-xs sm:text-sm font-bold text-gray-700 tracking-tight group-hover:text-black transition-colors">
              @chaufy
            </p>
          </div>

          {/* X (TWITTER) */}
          <div className="flex flex-col items-center group cursor-pointer">
            <div className="w-16 h-16 flex items-center justify-center group-hover:scale-105 transition-transform duration-250">
              <FaXTwitter className="text-black text-[44px]" />
            </div>
            <p className="mt-3 text-xs sm:text-sm font-bold text-gray-700 tracking-tight group-hover:text-black transition-colors">
              @chaufy_official
            </p>
          </div>

          {/* LINKEDIN */}
          <div className="flex flex-col items-center group cursor-pointer">
            <div className="w-16 h-16 bg-[#0a66c2] rounded-[18px] flex items-center justify-center shadow-[0_4px_12px_rgba(10,102,194,0.2)] group-hover:scale-105 transition-transform duration-250">
              <FaLinkedinIn className="text-white text-[24px]" />
            </div>
            <p className="mt-3 text-xs sm:text-sm font-bold text-gray-700 tracking-tight group-hover:text-black transition-colors">
              chaufy
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
