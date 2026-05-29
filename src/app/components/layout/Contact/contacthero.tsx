"use client";

import Image from "next/image";
import { MapPin, Globe, Phone, Clock } from "lucide-react";

export default function ContactPage() {
  const cards = [
    {
      title: "Head Office",
      desc: "Chaufy Mobility Pvt. Ltd., Madasu Nagamani Street, 48-11/3-6/8, Nagarjuna Nagar, currency nagar, Vijayawada, Andhra Pradesh 520008. INDIA.",
      icon: <MapPin className="w-6 h-6 text-black" />,
    },
    {
      title: "Website",
      desc: "chaufymobility.in",
      icon: <Globe className="w-6 h-6 text-black" />,
    },
    {
      title: "Phone",
      desc: "+91 79951 27788",
      icon: <Phone className="w-6 h-6 text-black" />,
    },
    {
      title: "Working Hours",
      desc: "24/7",
      icon: <Clock className="w-6 h-6 text-black" />,
    },
  ];

  return (
    <section className="w-full bg-white">
      {/* 🔹 VIBRANT HERO BANNER (Full Width, Square Edges, Exact Brand Green #b6f04a) */}
      <div className="bg-[#b6f04a] pt-20 pb-28 md:py-24 px-6 md:px-16 lg:px-24 relative overflow-hidden w-full min-h-[360px] flex flex-col justify-center">
        {/* PHONE IMAGE (Full Width, letting cord wire flow left naturally across the entire banner) */}
        <div className="absolute inset-0 w-full h-full pointer-events-none z-0">
          <Image
            src="/contact/phone1.png"
            alt="telephone handset"
            fill
            className="object-cover object-right"
            priority
          />
        </div>

        <div className="max-w-5xl mx-auto relative z-10">
          {/* Title & Subtitle - Centered on Top */}
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-[50px] font-bold text-black mb-4 tracking-tight leading-none">
              Contact Us
            </h1>
            <p className="text-base md:text-lg text-black font-semibold">
              We’re here to help you, anytime!
            </p>
          </div>

          {/* Left Aligned Description Text */}
          <div className="text-left space-y-3 max-w-lg md:max-w-xl">
            <p className="text-base md:text-[17px] text-black font-bold leading-relaxed">
              Have a question, feedback, or need support?
            </p>
            <p className="text-sm sm:text-[15px] text-gray-900 font-semibold leading-relaxed">
              Our team is ready to assist you whether it’s about your ride,
              driver support, or partnership.
            </p>
          </div>
        </div>
      </div>

      {/* 🔹 CARDS SECTION (Pure White Background) */}
      <div className="bg-white px-6 md:px-16 lg:px-24 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-16 max-w-5xl mx-auto">
          {cards.map((card, i) => (
            <div
              key={i}
              className="relative bg-[#f2f4f7] rounded-[28px] p-8 pt-12 flex flex-col items-center text-center shadow-[0_4px_20px_rgba(0,0,0,0.01)] border border-gray-100/30 min-h-[180px] justify-center transition-all duration-300 ease-out hover:bg-[#b6f04a] hover:-translate-y-1 hover:shadow-[0_12px_30px_rgba(182,240,74,0.35)] cursor-pointer group"
            >
              {/* Floating White Icon badge (changes color and merges with card on hover) */}
              <div className="absolute -top-7 left-1/2 -translate-x-1/2 w-14 h-14 bg-white rounded-full flex items-center justify-center shadow-[0_8px_20px_rgba(0,0,0,0.04)] border border-gray-100 transition-all duration-300 group-hover:scale-105 group-hover:bg-[#b6f04a] group-hover:border-transparent group-hover:shadow-none">
                {card.icon}
              </div>

              <h3 className="font-extrabold text-gray-900 text-base mb-2.5 tracking-tight mt-1">
                {card.title}
              </h3>

              <p className="text-[13px] sm:text-sm text-gray-700 leading-relaxed font-semibold max-w-sm">
                {card.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
