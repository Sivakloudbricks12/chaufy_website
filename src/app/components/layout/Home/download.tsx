"use client";

import Image from "next/image";
import { FaFacebookF, FaInstagram } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

export default function DownloadSection() {
  return (
    <section className="w-full bg-[#f4f4f6] px-4 md:px-10 py-10">

      {/* 🔹 MAIN CARD */}
      <div className="bg-white rounded-[32px] shadow-[0_8px_30px_rgba(0,0,0,0.035)] border border-gray-100/50 p-6 sm:p-10 flex flex-col lg:flex-row items-center justify-between gap-8 sm:gap-12 max-w-6xl mx-auto">

        {/* LEFT: LOGO BOX & DOWNLOAD NOW BUTTON */}
        <div className="flex flex-col items-center gap-4 w-full max-w-[150px] sm:max-w-[160px] shrink-0">
          <div className="w-full aspect-square bg-black rounded-[24px] flex items-center justify-center shadow-lg">
            <span className="text-[#a3e635] font-extrabold text-sm sm:text-base tracking-[0.25em] uppercase">
              CHAUFY
            </span>
          </div>
          <button className="bg-[#ccff00] text-black font-extrabold text-sm py-3 px-6 rounded-2xl hover:shadow-[0_0_15px_rgba(163,230,53,0.5)] hover:bg-[#b5f63b] transition-all duration-200 w-full active:scale-[0.97] shadow-sm">
            Download Now
          </button>
        </div>

        {/* CENTER: DESCRIPTION TEXT */}
        <div className="text-center flex-1 max-w-xl">
          <h2 className="text-xl sm:text-[22px] font-bold text-gray-900 mb-2.5 tracking-tight">
            Download the Chaufy App
          </h2>
          <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
            Ride smarter with Chaufy — book bikes, cabs, autos, or send parcels in just a few taps.
          </p>
          <p className="text-gray-500 text-sm mt-1.5 font-medium">
            Available now on Google Play and App Store.
          </p>
        </div>

        {/* RIGHT: STORE BADGES */}
        <div className="flex flex-row items-center justify-center lg:justify-end gap-4 shrink-0 mt-2 lg:mt-0">
          <Image
            src="/home/appstore.png"
            alt="App Store"
            width={130}
            height={42}
            className="object-contain hover:scale-105 transition-transform duration-200 cursor-pointer"
          />
          <Image
            src="/home/gplay.png"
            alt="Google Play"
            width={130}
            height={42}
            className="object-contain hover:scale-105 transition-transform duration-200 cursor-pointer"
          />
        </div>

      </div>

      {/* 🔹 FOLLOW SECTION */}
      <div className="mt-8 border-t border-gray-200/80 pt-6 flex flex-row items-center justify-center gap-6">
        <span className="text-gray-700 text-sm sm:text-base font-bold tracking-wide">
          Follow us on
        </span>

        {/* ICONS */}
        <div className="flex items-center gap-6">
          <a
            href="#"
            aria-label="X"
            className="text-gray-900 hover:text-[#a3e635] hover:scale-115 transition-all duration-200"
          >
            <FaXTwitter className="w-5 h-5" />
          </a>
          <a
            href="#"
            aria-label="Instagram"
            className="text-gray-900 hover:text-[#a3e635] hover:scale-115 transition-all duration-200"
          >
            <FaInstagram className="w-5 h-5" />
          </a>
          <a
            href="#"
            aria-label="Facebook"
            className="text-gray-900 hover:text-[#a3e635] hover:scale-115 transition-all duration-200"
          >
            <FaFacebookF className="w-5 h-5" />
          </a>
        </div>
      </div>
    </section>
  );
}