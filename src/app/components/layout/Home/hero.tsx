"use client";

import { MapPin } from "lucide-react";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative w-full h-screen overflow-hidden">
      {/* BACKGROUND */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: "url('/home/hero.jpg')" }}
      />

      {/* LIGHT OVERLAY */}
      <div className="absolute inset-0 bg-white/30 md:bg-white/20" />

      {/* RIGHT TOP CONTENT */}
      <div className="relative z-10 flex justify-center md:justify-end items-start min-h-screen px-4 sm:px-6 md:px-12 lg:px-20 pt-24">
        <div className="w-full max-w-sm sm:max-w-md md:max-w-lg space-y-6 text-center md:text-left">
          {/* TITLE */}
          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-black leading-tight">
            Your Journey, Our Drive
          </h1>

          {/* INPUTS */}
          <div className="space-y-4">
            {/* PICKUP */}
            <div className="flex items-center bg-white rounded-full px-5 py-3 shadow-sm border border-gray-200">
              <MapPin className="text-black w-5 h-5 mr-3" />
              <input
                type="text"
                placeholder="Enter Pickup Location"
                className="w-full bg-transparent outline-none text-gray-700 placeholder-gray-400"
              />
            </div>

            {/* DROP */}
            <div className="flex items-center bg-white rounded-full px-5 py-3 shadow-sm border border-gray-200">
              <MapPin className="text-black w-5 h-5 mr-3" />
              <input
                type="text"
                placeholder="Enter Drop Location"
                className="w-full bg-transparent outline-none text-gray-700 placeholder-gray-400"
              />
            </div>

            {/* BUTTON */}
            <button className="w-full bg-lime-400 hover:bg-lime-500 transition text-black font-semibold py-3 rounded-full">
              Start Ride
            </button>
          </div>
        </div>
      </div>

      {/* BOTTOM LEFT BUTTON */}
      <div className="absolute bottom-10 left-6 md:left-16 lg:left-20 z-10">
        <Link href="/careers">
          <button className="bg-white text-black px-10 py-3 rounded-full shadow-sm border border-gray-200 hover:bg-gray-100 transition">
            Join Us
          </button>
        </Link>
      </div>
    </section>
  );
}
