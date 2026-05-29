"use client";

import Image from "next/image";
import Link from "next/link";

export default function CareersExtra() {
  const jobs = [
    {
      role: "UI/UX Designer",
      slug: "ui-ux-designer",
      location: "Vijayawada / Remote",
      type: "Full-Time",
      action: "[Apply Now]",
    },
    {
      role: "Marketing Executive",
      slug: "marketing-executive",
      location: "Guntur",
      type: "Full-Time",
      action: "[Apply Now]",
    },
    {
      role: "Customer Support Associate",
      slug: "customer-support-associate",
      location: "Remote",
      type: "Full-Time",
      action: "[Apply Now]",
    },
    {
      role: "Driver Partner",
      slug: "driver-partner",
      location: "All Cities",
      type: "Full-Time",
      action: "[Join as Driver]",
    },
  ];

  return (
    <section id="open-positions" className="w-full bg-white">
      
      {/* 🔹 SECTION 1: CURRENT OPENINGS (Openings Table) */}
      <div className="px-6 md:px-16 lg:px-24 py-16 max-w-5xl mx-auto relative z-10">
        <h2 className="text-xl sm:text-2xl font-extrabold text-gray-900 mb-8 tracking-tight text-left">
          Current Openings
        </h2>

        {/* TABLE HEADERS (Pills with neon bg and gaps) */}
        <div className="grid grid-cols-4 gap-4 sm:gap-6 mb-6">
          {["Role", "Location", "Type", "Apply"].map((item, i) => (
            <div 
              key={i} 
              className="bg-[#c5ff2a] py-3 rounded-[16px] text-center font-extrabold text-gray-900 text-xs sm:text-sm shadow-sm select-none"
            >
              {item}
            </div>
          ))}
        </div>

        {/* JOB ROW LIST */}
        <div className="space-y-4">
          {jobs.map((job, i) => (
            <div
              key={i}
              className="grid grid-cols-4 gap-4 sm:gap-6 items-center"
            >
              {/* Columns 1-3: Role, Location, Type */}
              <div className="col-span-3 grid grid-cols-3 items-center bg-[#f2f4f7] rounded-[18px] px-3 sm:px-4 py-3.5 border border-gray-100/10">
                <p className="text-center font-bold text-gray-900 text-xs sm:text-sm leading-tight">
                  {job.role}
                </p>
                
                <p className="text-center font-semibold text-gray-700 text-xs sm:text-sm">
                  {job.location}
                </p>
                
                <p className="text-center font-semibold text-gray-700 text-xs sm:text-sm">
                  {job.type}
                </p>
              </div>

              {/* Column 4: Apply Button */}
              <div className="col-span-1 flex justify-center w-full">
                <Link href={`/careers/apply/${job.slug}`} className="w-full">
                  <button className="w-full bg-[#c5ff2a] text-black font-extrabold text-xs sm:text-sm py-3.5 rounded-[16px] hover:bg-[#b5f63b] active:scale-[0.97] transition-all duration-200 cursor-pointer shadow-sm text-center select-none">
                    {job.action}
                  </button>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 🔹 SECTION 2: EXPERIENCE THE CHAUFY CULTURE */}
      <div className="w-full bg-[#f2f4f7] py-16 border-t-[6px] border-b-[6px] border-black relative z-10">
        <div className="max-w-5xl mx-auto px-6 flex flex-col lg:flex-row items-center justify-between gap-8 relative">
          
          {/* Left half-circle edge dot */}
          <div className="absolute -left-10 top-[40%] w-8 h-8 bg-[#c5ff2a] rounded-full pointer-events-none z-0" />

          {/* Left Text Column */}
          <div className="flex flex-col text-left space-y-3 relative z-10 max-w-xl">
            <h2 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-gray-900 tracking-tight leading-tight">
              Experience the <span style={{ fontFamily: "Pondar, sans-serif" }} className="uppercase text-black tracking-normal">CHAUFY</span> Culture
            </h2>

            <p className="text-gray-700 font-semibold text-xs sm:text-sm leading-relaxed">
              Our team isn't just about work it's about shared goals, fun Fridays, and impactful projects.
              Join a group of dreamers and doers redefining urban mobility.
            </p>
          </div>

          {/* Right Circular Photo Column */}
          <div className="flex justify-center relative z-10 flex-shrink-0">
            <div className="relative w-36 h-36 sm:w-44 sm:h-44 md:w-48 md:h-48 rounded-full border-[5px] border-white shadow-xl overflow-hidden group hover:scale-[1.02] transition-transform duration-300">
              <Image
                src="/home/work.jpg"
                alt="Chaufy Culture Workspace"
                fill
                className="object-cover object-center"
              />
            </div>
            
            {/* Floating neon accent circles */}
            <div className="absolute -right-4 top-[15%] w-8 h-8 bg-[#c5ff2a] rounded-full pointer-events-none z-0" />
            <div className="absolute -right-5 bottom-[-10px] w-12 h-12 bg-[#c5ff2a] rounded-full pointer-events-none z-0" />
          </div>

        </div>
      </div>

      {/* 🔹 SECTION 3: READY TO DRIVE THE CHANGE? */}
      <div className="w-full bg-[#f2f4f7] py-16 pb-20 border-b-[6px] border-black relative z-10">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 mb-3 tracking-tight">
            Ready to Drive the Change?
          </h2>

          <p className="text-gray-600 text-xs sm:text-sm font-semibold mb-8 max-w-xl mx-auto leading-relaxed">
            Join Chaufy and be part of something bigger building the future of everyday travel.
          </p>

          {/* Centered side-by-side Lime action buttons */}
          <div className="flex flex-wrap justify-center gap-6">
            <button className="bg-[#c5ff2a] text-black font-extrabold text-xs sm:text-sm py-3.5 px-10 rounded-2xl hover:shadow-[0_0_15px_rgba(197,255,42,0.5)] hover:bg-[#b5f63b] active:scale-[0.97] transition-all duration-200 shadow-sm cursor-pointer select-none">
              Explore Careers
            </button>
            
            <button className="bg-[#c5ff2a] text-black font-extrabold text-xs sm:text-sm py-3.5 px-10 rounded-2xl hover:shadow-[0_0_15px_rgba(197,255,42,0.5)] hover:bg-[#b5f63b] active:scale-[0.97] transition-all duration-200 shadow-sm cursor-pointer select-none">
              Send Resume
            </button>
          </div>
        </div>
      </div>

      {/* 🔹 FOOTER TAGLINE */}
      <div className="w-full bg-white py-12 relative z-10">
        <div className="max-w-4xl mx-auto px-6">
          <p className="text-center italic font-bold text-gray-800 text-sm sm:text-base md:text-[17px] tracking-wide leading-relaxed">
            At Chaufy, every journey starts with a purpose yours could be next.
          </p>
        </div>
      </div>

    </section>
  );
}