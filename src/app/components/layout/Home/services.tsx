"use client";

import React from "react";
import Image from "next/image";

interface Service {
  id: string;
  title: string;
  description: string;
  imageSrc: string;
  hasHerRide: boolean;
}

const SERVICES: Service[] = [
  {
    id: "two-wheeler",
    title: "Two-wheeled vehicle",
    description:
      "Beat the traffic, save time, and travel affordably with instant bike rides. Ideal for quick trips across the city.",
    imageSrc: "/home/bike.png",
    hasHerRide: true,
  },
  {
    id: "auto",
    title: "Auto",
    description:
      "Classic comfort with modern convenience.\nBook autos instantly — no waiting, no bargaining.",
    imageSrc: "/home/auto.png",
    hasHerRide: true,
  },
  {
    id: "cab",
    title: "Cab",
    description:
      "Comfort meets convenience — premium and budget cabs for every trip. Perfect for office commutes, airport runs, or weekend getaways.",
    imageSrc: "/home/car1.png",
    hasHerRide: true,
  },
  {
    id: "parcel",
    title: "Parcel Delivery",
    description:
      "Send anything, anytime — quick, safe, and trackable deliveries for your essentials or business needs.",
    imageSrc: "/home/box.png",
    hasHerRide: false,
  },
];

export default function ServicesSection() {
  return (
    <section id="services" className="w-full mb-20">
      {/* ── Section heading ── */}
      <div className="pt-12 sm:pt-16 pb-6 sm:pb-8 text-center flex flex-col items-center bg-[#f5f5f7]">
        <h2 className="text-3xl sm:text-[34px] font-bold text-gray-900 tracking-tight">
          Our Services
        </h2>
        <div className="mt-2 w-28 h-1 rounded-full bg-[#a3e635]" />
      </div>

      {/* ── Card rows ── */}
      <div className="flex flex-col">
        {SERVICES.map((service, idx) => (
          <ServiceRow
            key={service.id}
            service={service}
            isEven={idx % 2 === 0}
          />
        ))}
      </div>
    </section>
  );
}

function ServiceRow({
  service,
  isEven,
}: {
  service: Service;
  isEven: boolean;
}) {
  return (
    <div
      className={[
        "w-full py-10 sm:py-12 md:py-14 lg:py-16 px-4 sm:px-8 md:px-12 lg:px-16 xl:px-20 border-b border-gray-100/30 last:border-b-0",
        isEven ? "bg-[#f5f5f7]" : "bg-white",
      ].join(" ")}
    >
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-8 md:gap-12 lg:gap-16 xl:gap-20">
        {/* 🔵 CIRCLE IMAGE CONTAINER */}
        <div className="shrink-0 w-32 h-32 sm:w-40 sm:h-40 md:w-44 md:h-44 lg:w-48 lg:h-48 rounded-full bg-white flex items-center justify-center shadow-[inset_2px_2px_6px_rgba(0,0,0,0.08),_inset_-2px_-2px_6px_rgba(255,255,255,0.8),_6px_6px_12px_rgba(0,0,0,0.05),_-6px_-6px_12px_rgba(255,255,255,0.9)] hover:scale-[1.03] transition-transform duration-300 ease-out">
          <ServiceImage service={service} />
        </div>

        {/* 📝 TEXT CONTENT */}
        <div className="flex-1 text-center md:text-left max-w-2xl w-full">
          <h3 className="text-xl sm:text-2xl md:text-[26px] lg:text-[28px] font-bold text-gray-900 tracking-tight mb-2 sm:mb-3">
            {service.title}
          </h3>

          <p className="text-sm md:text-[15px] text-gray-600 leading-relaxed mb-5 sm:mb-6 whitespace-pre-line">
            {service.description}
          </p>

          {/* BUTTONS & READ MORE */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mt-6">
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 sm:gap-4">
              <ActionBtn
                label="Start Ride"
                isEven={isEven}
                isFirstStart={service.id === "two-wheeler"}
              />
              {service.hasHerRide && (
                <ActionBtn label="Her Ride" isEven={isEven} />
              )}
            </div>

            <button className="group flex items-center justify-center gap-1.5 text-xs sm:text-sm font-semibold text-gray-500 hover:text-gray-950 transition-colors duration-200 py-2 sm:py-2.5">
              Read More
              <span className="text-gray-400 group-hover:text-gray-950 group-hover:translate-x-0.5 transition-all duration-200">
                &gt;
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function ActionBtn({
  label,
  isEven,
  isFirstStart,
}: {
  label: string;
  isEven: boolean;
  isFirstStart?: boolean;
}) {
  return (
    <button
      className={[
        "h-10 sm:h-11 px-5 sm:px-7 rounded-xl text-xs sm:text-sm font-bold tracking-wide transition-all duration-200 active:scale-[0.97] whitespace-nowrap border",
        isEven
          ? isFirstStart
            ? "bg-white text-gray-900 border-gray-100 shadow-[0_4px_12px_rgba(0,0,0,0.04)] hover:shadow-[0_0_15px_rgba(163,230,53,0.5)] hover:border-[#a3e635] hover:bg-white"
            : "bg-white text-gray-900 border-gray-100 shadow-[0_4px_12px_rgba(0,0,0,0.04)] hover:shadow-[0_0_15px_rgba(163,230,53,0.5)] hover:border-[#a3e635] hover:bg-white"
          : "bg-[#ededee] text-gray-900 border-transparent hover:bg-white hover:border-[#a3e635] hover:shadow-[0_0_15px_rgba(163,230,53,0.5)]",
      ].join(" ")}
    >
      {label}
    </button>
  );
}

function ServiceImage({ service }: { service: Service }) {
  const [failed, setFailed] = React.useState(false);

  return (
    <Image
      src={service.imageSrc}
      alt={service.title}
      width={320}
      height={320}
      onError={() => setFailed(true)}
      className="w-[85%] h-[85%] object-contain"
    />
  );
}
