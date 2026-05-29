"use client";

import { useState } from "react";
import Image from "next/image";

export default function ServicesFeatures() {
  const services = [
    {
      title: "Bike Taxi – Beat the Traffic, Save Time",
      desc: `Get there faster with Chaufy Bike Rides.
Perfect for quick city commutes, college runs, and short-distance travel — all at budget-friendly fares.`,
      icon: "/home/bike.png",
      features: [
        "Instant booking, quick pickups",
        "Affordable pricing with zero surge",
        "GPS-tracked rides for safety",
        "Ideal for solo travelers and students",
      ],
    },
    {
      title: "Cab Rides – Comfort Meets Convenience",
      desc: `Book a Chaufy Cab and enjoy clean, comfortable, and reliable rides — anytime, anywhere.
From airport transfers to long drives, we make every trip smooth and secure.`,
      icon: "/home/car1.png",
      features: [
        "Air-conditioned and well-maintained cars",
        "Verified, professional drivers",
        "Transparent pricing — no hidden costs",
        "Real-time tracking and easy payment options",
      ],
    },
    {
      title: "Auto Rides – Classic Comfort, Modern Booking",
      desc: `Say goodbye to waiting and bargaining!
With Chaufy Auto, get quick, affordable, and reliable auto rides in just a tap`,
      icon: "/home/auto.png",
      features: [
        "Instant booking with upfront fares",
        "Verified auto drivers for safe rides",
        "24/7 availability across the city",
        "Cashless and easy payment options",
      ],
    },
    {
      title: "Parcel Delivery – Fast. Safe. Trackable.",
      desc: `Deliver anything, anytime with Chaufy Parcel.
From important documents to essential goods, we ensure secure, on-time delivery every time.`,
      icon: "/home/box.png",
      features: [
        "Live tracking for full transparency",
        "Safe handling and quick drop-offs",
        "Affordable delivery charges",
        "Ideal for individuals and small businesses",
      ],
    },
  ];

  // Track the open state for all accordion items individually (allows multiple expanded items)
  const [openStates, setOpenStates] = useState<boolean[]>([false, false, false, false]);

  const toggleIndex = (index: number) => {
    setOpenStates((prev) => {
      const next = [...prev];
      next[index] = !next[index];
      return next;
    });
  };

  return (
    <section className="w-full bg-white px-6 md:px-16 lg:px-24 py-20 relative">
      <div className="max-w-4xl mx-auto space-y-12">
        {services.map((item, i) => (
          <div key={i} className="flex items-start justify-between gap-6 group">
            {/* LEFT */}
            <div className="flex gap-6 items-start w-full">
              {/* ICON BOX */}
              <div className="w-28 h-28 min-w-[112px] rounded-[28px] border-2 border-black flex items-center justify-center bg-white shadow-sm flex-shrink-0 overflow-hidden">
                <div className="relative w-16 h-16">
                  <Image
                    src={item.icon}
                    alt={item.title}
                    fill
                    className="object-contain scale-[2.3] transition-transform duration-300 group-hover:scale-[2.5]"
                  />
                </div>
              </div>

              {/* TEXT AREA */}
              <div className="pt-1 flex-grow">
                <h3 
                  onClick={() => toggleIndex(i)} 
                  className="text-[19px] font-bold text-black mb-2 tracking-tight leading-tight cursor-pointer hover:text-neutral-800 transition-colors"
                >
                  {item.title}
                </h3>
                
                <p className="text-gray-600 text-sm md:text-[15px] leading-relaxed whitespace-pre-line font-medium mb-4">
                  {item.desc}
                </p>

                {/* EXPANDED ACCORDION FEATURES BOX */}
                {openStates[i] && (
                  <div className="mt-4 bg-[#b6f04a] rounded-t-none rounded-b-[20px] p-6 text-black relative z-10 transition-all duration-300 ease-out animate-[fadeIn_0.25s_ease-out]">
                    <p className="font-bold text-[15px] md:text-[16px] mb-2">Features:</p>
                    <ul className="list-disc list-inside space-y-1 text-gray-900 text-sm md:text-[15px] font-semibold">
                      {item.features.map((feature, fIdx) => (
                        <li key={fIdx} className="pl-1">
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>

            {/* RIGHT ACCORDION TOGGLE BUTTON (+/-) */}
            <div 
              onClick={() => toggleIndex(i)} 
              className="text-2xl font-bold text-black mt-1.5 cursor-pointer transition-transform duration-200 hover:scale-110 pr-2 select-none"
            >
              {openStates[i] ? "−" : "+"}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
