"use client";

import Image from "next/image";

export default function PricingHero() {
  const cards = [
    {
      title: "Bike Ride",
      image: "/home/bike.png",
      prices: [
        { label: "Base Fare", value: "₹20" },
        { label: "Per Km", value: "₹6/km" },
        { label: "Per Min", value: "₹1/min" },
        { label: "Minimum Fare", value: "₹35" },
      ],
    },
    {
      title: "Auto Ride",
      image: "/home/auto.png",
      prices: [
        { label: "Base Fare", value: "₹30" },
        { label: "Per Km", value: "₹9/km" },
        { label: "Per Min", value: "₹1.5/min" },
        { label: "Minimum Fare", value: "₹60" },
      ],
    },
    {
      title: "Cab Ride",
      image: "/home/car1.png",
      prices: [
        { label: "Base Fare", value: "₹50" },
        { label: "Per Km", value: "₹12/km" },
        { label: "Per Min", value: "₹2/min" },
        { label: "Minimum Fare", value: "₹100" },
      ],
    },
    {
      title: "Parcel Delivery",
      image: "/home/box.png",
      prices: [
        { label: "Base Fare", value: "₹40" },
        { label: "Per Km", value: "₹10/km" },
        { label: "Weight", value: "upto 5kgs", isWeight: true },
        { label: "Minimum Fare", value: "₹70" },
      ],
    },
  ];

  return (
    <section className="w-full bg-white pb-20">
      {/* 🔹 VIBRANT HERO BANNER */}
      <div className="bg-[#c5ff2a] text-center pt-16 pb-36 rounded-b-[48px] md:rounded-b-[60px] relative z-10 px-6">
        <h1 className="text-3xl sm:text-[36px] font-extrabold text-gray-900 tracking-tight mb-4 max-w-2xl mx-auto leading-tight">
          Simple. Transparent. Affordable.
        </h1>

        <p className="text-sm sm:text-base text-gray-800 max-w-xl mx-auto leading-relaxed">
          Whether it’s a quick bike ride or a comfy cab trip pay only for what
          you ride.
          <br />
          No hidden charges, no surprises.
        </p>
      </div>

      {/* 🔹 CARDS (GRID THAT OVERLAPS THE HERO) */}
      <div className="max-w-3xl mx-auto -mt-24 grid grid-cols-1 sm:grid-cols-2 gap-8 sm:gap-10 px-6 relative z-20">
        {cards.map((card, i) => (
          <div
            key={i}
            className="group flex flex-col w-full rounded-[32px] shadow-none hover:scale-[1.01] group-hover:shadow-[0_12px_40px_rgba(197,255,42,0.45)] transition-all duration-300 overflow-hidden"
          >
            {/* TOP CARD: White background, rounded bottom curve for exact screenshot match */}
            <div className="bg-white rounded-t-[32px] rounded-b-[36px] flex items-center justify-center shadow-sm relative z-10 w-full h-[140px] border-t-[3px] border-l-[3px] border-r-[3px] border-transparent group-hover:border-[#c5ff2a] transition-all duration-300">
              <div className="relative w-36 h-20 sm:w-44 sm:h-28 transition-transform duration-300 group-hover:scale-105">
                <Image
                  src={card.image}
                  alt={card.title}
                  fill
                  className="object-contain"
                />
              </div>
            </div>

            {/* BOTTOM CARD: Soft grey background holding title and price items */}
            <div className="bg-[#f4f5f7] group-hover:bg-[#c5ff2a] px-5 sm:px-6 pb-6 pt-11 rounded-b-[32px] -mt-9 relative z-0 flex flex-col items-center w-full border-b-[3px] border-l-[3px] border-r-[3px] border-transparent group-hover:border-[#c5ff2a] transition-all duration-300">
              <h3 className="text-base sm:text-lg font-bold text-gray-900 mb-4 tracking-tight">
                {card.title}
              </h3>

              {/* Price items grid */}
              <div className="grid grid-cols-2 gap-3 w-full">
                {card.prices.map((price, idx) => (
                  <div
                    key={idx}
                    className="bg-white rounded-2xl p-3 flex flex-col shadow-[0_2px_8px_rgba(0,0,0,0.02)] min-h-[64px] w-full"
                  >
                    <span className="text-[8px] sm:text-[9px] text-gray-400 font-bold uppercase tracking-wider select-none text-left mb-1">
                      {price.label}
                    </span>
                    <div className="flex-1 flex items-center justify-center text-center">
                      {price.isWeight ? (
                        <span className="text-xs sm:text-sm text-gray-900 font-extrabold leading-none">
                          upto{" "}
                          <span className="text-sm sm:text-base font-black">
                            5
                          </span>
                          kgs
                        </span>
                      ) : (
                        <span className="text-sm sm:text-[15px] text-gray-900 font-black leading-none">
                          {price.value}
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* 🔹 BOTTOM NOTE */}
      <p className="text-center text-xs sm:text-sm text-gray-500 mt-16 max-w-lg mx-auto px-6 font-medium">
        Note: Fares may vary slightly based on city, traffic, and time of day.
      </p>
    </section>
  );
}
