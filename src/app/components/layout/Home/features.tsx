"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

export default function SafetyPage() {
  const safetyImages = [
    "/home/safety1.jpg",
    "/home/autodriver.jpg",
    "/home/parcel.jpg",
    "/home/rideshare.jpg",
  ];

  const features = [
    {
      img: "/home/safety2.jpg",
      title: "Verified Drivers",
      desc: "Every driver on Chaufy is verified through ID checks, license validation, and background screening. Only trusted professionals get behind the wheel.",
      icon: "🛡️",
    },
    {
      img: "/home/map.jpg",
      title: "Live GPS Tracking",
      desc: "Track your ride in real-time. Share your ride status and location with family and loved ones for extra safety and reassurance.",
      icon: "📍",
    },
    {
      img: "/home/safety3.jpg",
      title: "Emergency SOS Button",
      desc: "Instant access to local emergency services and Chaufy's 24/7 security response team with a single tap in the app.",
      icon: "🆘",
    },
    {
      img: "/home/car.jpg",
      title: "Safety Audited Vehicles",
      desc: "Every vehicle undergoes strict routine inspections, maintenance checkups, and safety compliance audits to guarantee a safe journey.",
      icon: "🚗",
    },
    {
      img: "/home/driving.jpg",
      title: "Clean & Sanitized Rides",
      desc: "We ensure every vehicle is cleaned, sanitized, and ready for a comfortable, worry-free experience.",
      icon: "✨",
    },
    {
      img: "/home/work.jpg",
      title: "24/7 Safety Support",
      desc: "Our dedicated safety and support specialists are always online to monitor rides, handle alerts, and assist you anytime, anywhere.",
      icon: "🎧",
    },
  ];

  const taglines = [
    {
      keyword: " RideEasy.",
      baseColor: "text-black",
      activeColor: "text-[#b6f04a]",
    },
    {
      keyword: "RideSafe.",
      baseColor: "text-[#b6f04a]",
      activeColor: "text-black",
    },
    {
      keyword: "RideChaufy.",
      baseColor: "text-black",
      activeColor: "text-[#b6f04a]",
    },
  ];

  const keywordRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const activeIndexRef = useRef(0);

  useEffect(() => {
    const els = keywordRefs.current.filter(Boolean) as HTMLSpanElement[];

    function pulse() {
      els.forEach((el, idx) => {
        el.classList.remove("kw-active");
        // reset to base color
        el.dataset.state = "idle";
      });
      const current = els[activeIndexRef.current];
      if (current) {
        current.classList.add("kw-active");
        current.dataset.state = "active";
      }
      activeIndexRef.current = (activeIndexRef.current + 1) % els.length;
    }

    pulse();
    const interval = setInterval(pulse, 950);
    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <style>{`
        /* ── Feature card — green panel behind image, slides down to overlap bottom ── */

        /* outer wrapper */
        .feature-card-outer {
          position: relative;
          cursor: pointer;
        }
        /* clip container — hides green panel above the image, allows peek below */
        .feature-card-clip {
          position: relative;
          overflow: hidden;
          border-radius: 1.5rem;
          padding-bottom: 100px;
          margin-bottom: -100px;
        }

        /* image card — sits on top, fixed, rounded, never moves */
        .feature-card {
          position: relative;
          z-index: 2;
          border-radius: 1.5rem;
          overflow: hidden;
          height: 280px;
          box-shadow: 0 8px 32px rgba(0,0,0,0.14);
          transition: box-shadow 0.4s ease, transform 0.4s ease;
        }
        .feature-card-outer:hover .feature-card {
          box-shadow: 0 20px 52px rgba(0,0,0,0.22);
        }
        .feature-card-img-wrap {
          position: absolute;
          inset: 0;
          overflow: hidden;
        }
        .feature-card-img-wrap img {
          transition: transform 0.55s ease;
        }
        .feature-card-outer:hover .feature-card-img-wrap img {
          transform: scale(1.04);
        }

        /* green panel — sits behind (z-index 1), anchored to top of outer,
           starts flush with image top (translateY(0)), slides DOWN on hover
           so its bottom peeks out below the image */
        .feature-card-body {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          z-index: 1;
          background: #b6f04a;
          border-radius: 1.5rem;
          height: 380px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: flex-end;
          padding-bottom: 1.6rem;
          padding-top: 2rem;
          transform: translateY(-100px);
          transition: transform 0.52s cubic-bezier(0.34, 1.1, 0.64, 1);
          will-change: transform;
          box-shadow: 0 12px 36px rgba(0,0,0,0.13);
        }
        .feature-card-outer:hover .feature-card-body {
          transform: translateY(0px);
        }

        .feature-card-title {
          color: #1a2e00;
          font-size: 1.1rem;
          font-weight: 800;
          letter-spacing: -0.02em;
          text-align: center;
          padding: 0 1.4rem;
          margin-bottom: 0.35rem;
          opacity: 0;
          transform: translateY(10px);
          transition: opacity 0.3s ease 0.22s, transform 0.3s ease 0.22s;
        }
        .feature-card-outer:hover .feature-card-title {
          opacity: 1;
          transform: translateY(0);
        }
        .feature-card-desc {
          color: #2d4a00;
          font-size: 12.5px;
          line-height: 1.6;
          font-weight: 500;
          text-align: center;
          margin: 0;
          padding: 0 1.4rem;
          opacity: 0;
          transform: translateY(10px);
          transition: opacity 0.3s ease 0.32s, transform 0.3s ease 0.32s;
        }
        .feature-card-outer:hover .feature-card-desc {
          opacity: 1;
          transform: translateY(0);
        }

        /* ── Tagline animation ── */
        .kw-group {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 2rem;
          flex-wrap: nowrap;
          white-space: nowrap;
        }
        .kw-pair {
          display: inline-flex;
          align-items: baseline;
          gap: 0.28em;
          flex-shrink: 0;
        }
        .kw-prefix {
          font-size: clamp(1.6rem, 3vw, 2.5rem);
          font-weight: 800;
          letter-spacing: -0.03em;
          transition: color 0.45s ease;
          will-change: color;
        }
        .kw-word {
          display: inline-block;
          font-size: clamp(1.6rem, 3vw, 2.5rem);
          font-weight: 800;
          letter-spacing: -0.03em;
          transform-origin: center bottom;
          transition:
            color 0.45s ease,
            transform 0.5s cubic-bezier(0.34, 1.4, 0.64, 1);
          will-change: color, transform;
        }
        .kw-word.kw-active {
          transform: scale(1.28);
        }

        /* color: idle state */
        .kw-0, .kw-prefix-0 { color: #111111; }
        .kw-1, .kw-prefix-1 { color: #b6f04a; }
        .kw-2, .kw-prefix-2 { color: #111111; }

        /* color: active state */
        .kw-0.kw-active     { color: #b6f04a; }
        .kw-1.kw-active     { color: #111111; }
        .kw-2.kw-active     { color: #b6f04a; }

        /* prefix mirrors keyword color on active */
        .kw-group:has(.kw-0.kw-active) .kw-prefix-0 { color: #b6f04a; }
        .kw-group:has(.kw-1.kw-active) .kw-prefix-1 { color: #111111; }
        .kw-group:has(.kw-2.kw-active) .kw-prefix-2 { color: #b6f04a; }
      `}</style>

      <section className="relative w-full bg-[#fafafa] py-20 px-6 sm:px-12 md:px-20 lg:px-28 overflow-hidden">
        {/* Decorative blobs */}
        <div className="absolute left-0 top-[20%] -translate-x-[40%] w-[160px] h-[320px] sm:w-[240px] sm:h-[480px] rounded-r-full bg-[#ccff00]/15 blur-3xl pointer-events-none" />
        <div className="absolute right-0 top-[55%] translate-x-[40%] w-[160px] h-[320px] sm:w-[240px] sm:h-[480px] rounded-l-full bg-[#ccff00]/15 blur-3xl pointer-events-none" />

        {/* ── SECTION 1 ── */}
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center mb-24 relative z-10">
          <div className="text-center md:text-left">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight mb-4 sm:mb-5">
              Safety at Every Step
            </h2>
            <p className="text-gray-600 text-sm sm:text-base leading-relaxed max-w-xl mx-auto md:mx-0">
              At Chaufy, every ride is built on one promise — your safety comes
              first. From the moment you book to the time you reach your
              destination, we make sure you ride with confidence and peace of
              mind.
            </p>
            <div className="flex flex-row items-center justify-between mt-8 max-w-[380px] sm:max-w-[400px] mx-auto md:mx-0">
              <button className="h-11 px-8 rounded-xl bg-white text-gray-900 text-xs sm:text-sm font-bold border border-gray-100 shadow-[0_4px_12px_rgba(0,0,0,0.04)] hover:shadow-[0_0_15px_rgba(163,230,53,0.5)] hover:border-[#a3e635] hover:bg-white transition-all duration-200 active:scale-[0.97] whitespace-nowrap">
                Start Ride
              </button>
              <button className="group flex items-center justify-center gap-1.5 text-xs sm:text-sm font-semibold text-gray-500 hover:text-gray-950 transition-colors duration-200">
                Read More
                <span className="text-gray-400 group-hover:text-gray-950 group-hover:translate-x-0.5 transition-all duration-200">
                  &gt;
                </span>
              </button>
            </div>
          </div>

          {/* Right image grid */}
          <div className="w-full max-w-[520px] mx-auto mt-8 md:mt-0">
            <div className="grid grid-cols-2 gap-3 mb-3">
              {[safetyImages[0], safetyImages[2]].map((src, i) => (
                <div
                  key={i}
                  className="relative aspect-[4/3] rounded-2xl overflow-hidden border-2 border-[#b6f04a] shadow-md hover:scale-[1.02] transition-transform duration-300"
                >
                  <Image src={src} alt="Safety" fill className="object-cover" />
                </div>
              ))}
            </div>
            <div className="grid grid-cols-[58%_1fr] gap-3">
              {[safetyImages[3], safetyImages[1]].map((src, i) => (
                <div
                  key={i}
                  className="relative aspect-[4/3] rounded-2xl overflow-hidden border-2 border-[#b6f04a] shadow-md hover:scale-[1.02] transition-transform duration-300"
                >
                  <Image src={src} alt="Safety" fill className="object-cover" />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ── SECTION 2 ── */}
        <div className="text-center mb-24 relative z-10 max-w-6xl mx-auto">
          <h2 className="text-3xl sm:text-[38px] font-semibold text-black mb-16 tracking-tight flex items-center justify-center flex-wrap gap-x-2.5 leading-none">
            What Makes Every{" "}
            <span
              style={{ fontFamily: "Pondar, sans-serif" }}
              className="font-medium tracking-normal text-black text-2xl sm:text-4xl inline-block align-baseline"
            >
              CHAUFY
            </span>{" "}
            Ride Safe
          </h2>

          <div className="grid md:grid-cols-2 gap-x-16 gap-y-36">
            {features.map((item, i) => (
              <div key={i} className="feature-card-outer">
                {/* Clip wrapper: hides green above image, allows peek below */}
                <div className="feature-card-clip">
                  {/* Green panel behind — starts hidden above, slides down on hover */}
                  <div className="feature-card-body">
                    <h4 className="feature-card-title">{item.title}</h4>
                    <p className="feature-card-desc">{item.desc}</p>
                  </div>
                  {/* Image card on top — never moves */}
                  <div className="feature-card">
                    <div className="feature-card-img-wrap">
                      <Image
                        src={item.img}
                        alt={item.title}
                        fill
                        className="object-cover"
                      />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── SECTION 3 ── */}
        <div className="text-center relative z-10 max-w-3xl mx-auto     py-2">
          <h2 className="text-2xl sm:text-[28px] font-bold text-gray-900 tracking-tight mb-4">
            Your Trust Drives Us
          </h2>
          <p className="text-gray-600 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto">
            We understand that every ride matters. That&apos;s why we go beyond
            convenience — to deliver safety, reliability, and care in every
            trip.
          </p>

          {/* Animated taglines */}
          <div className="kw-group mt-10 sm:mt-14 ml-10 ">
            {taglines.map((item, i) => (
              <span key={i} className="kw-pair ml-10">
                <span
                  ref={(el) => {
                    keywordRefs.current[i] = el;
                  }}
                  className={`kw-word kw-${i}`}
                >
                  {item.keyword}
                </span>
              </span>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
