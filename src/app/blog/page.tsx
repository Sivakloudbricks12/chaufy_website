"use client";

import Image from "next/image";

export default function BlogPage() {
  const features = [
    {
      img: "/blog/blog2.jpg",
      title: "How Chaufy Keeps You Protected",
      desc: "Your safety is our top priority. Dive into the safety measures, driver background checks, and real-time support systems that ensure peace of mind with every trip.",
    },
    {
      img: "/blog/blog3.jpg",
      title: "Empowering Local Drivers",
      desc: "Discover how Chaufy blends technology and convenience to make every ride smoother. From quick bookings to real-time tracking, learn how we’re making your daily travel simpler and more reliable.",
    },
    {
      img: "/blog/blog4.jpg",
      title: "Go Green with Chaufy",
      desc: "Join our journey towards a sustainable future. Learn about Chaufy’s eco-friendly initiatives and how choosing shared or electric rides can help reduce your carbon footprint.",
    },
  ];

  return (
    <section className="w-full bg-[#f3f3f3] px-6 md:px-16 lg:px-24 py-12">
      {/* 🔹 HERO IMAGE */}
      <div className="rounded-3xl overflow-hidden mb-10">
        <Image
          src="/blog/blog1.jpg"
          alt="hero"
          width={1200}
          height={500}
          className="w-full object-cover"
        />
      </div>

      {/* 🔹 BLOG CONTENT */}
      <div className="max-w-4xl mx-auto mb-12">
        <h1 className="text-2xl md:text-3xl font-semibold mb-4">
          Digital Marketing Trends & Insights
        </h1>

        <p className="text-gray-700 text-sm mb-4">
          The digital landscape evolves at a relentless pace—and your strategy
          needs to evolve with it. At Thryvex Media Pvt Ltd, we bring you
          in-depth insights, expert analysis, and actionable strategies to help
          you stay ahead in an increasingly competitive online world.
        </p>

        <p className="text-gray-700 text-sm mb-4">
          From major search engine algorithm updates to the rise of new social
          media platforms and AI-driven tools, our blog covers everything that
          shapes modern digital marketing. We don’t just report trends—we decode
          them, simplify them, and show you exactly how to apply them to your
          business for real, measurable results.
        </p>

        <p className="text-gray-700 text-sm mb-6">
          Our content is designed for business owners, marketers, and brands who
          want to grow smarter. Whether it’s improving your search rankings,
          creating high-performing ad campaigns, or building a stronger brand
          presence online, we provide practical guidance backed by data and
          industry expertise.
        </p>

        {/* 🔹 WHAT YOU'LL DISCOVER */}
        <h2 className="font-semibold mb-2">What You’ll Discover</h2>

        <ul className="text-sm text-gray-700 space-y-2 mb-6">
          <li>
            • SEO & Google Updates: Stay informed about the latest algorithm
            changes and how they impact your rankings
          </li>
          <li>
            • Social Media Strategies: Learn how to leverage platforms like
            Instagram, LinkedIn, and emerging channels effectively
          </li>
          <li>
            • Paid Advertising Trends: Maximize ROI with smarter ad targeting,
            creatives, and performance optimization
          </li>
          <li>
            • Content & Branding: Create compelling content that connects,
            converts, and builds long-term trust
          </li>
          <li>
            • AI & Automation: Explore how artificial intelligence is
            transforming marketing workflows and customer engagement
          </li>
        </ul>

        <p className="text-gray-700 text-sm mb-4">
          We believe that successful digital marketing isn’t about chasing every
          trend—it’s about understanding what matters and applying it
          strategically. Our goal is to equip you with the knowledge and tools
          needed to make confident decisions, adapt quickly, and consistently
          outperform your competition.
        </p>

        <p className="text-gray-700 text-sm">
          Stay informed. Stay relevant. Grow with confidence—powered by insights
          from Thryvex Media Pvt Ltd.
        </p>
      </div>

      {/* 🔹 FEATURE CARDS */}
      <div className="grid md:grid-cols-3 gap-6 mb-16">
        {features.map((item, i) => (
          <div
            key={i}
            className="bg-white rounded-2xl shadow-md overflow-hidden"
          >
            <Image
              src={item.img}
              alt=""
              width={400}
              height={250}
              className="w-full h-50 object-cover"
            />

            <div className="p-4 text-center">
              <h3 className="font-semibold mb-2 text-sm">{item.title}</h3>
              <p className="text-xs text-gray-600">{item.desc}</p>
            </div>
          </div>
        ))}
      </div>

      {/* 🔹 BOTTOM CTA */}
      <div className="text-center py-16 px-4 border-t border-gray-200/50 mt-16">
        <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 mb-4 tracking-tight">
          At Chaufy, we don’t just move people we move ideas.
        </h2>

        <p className="text-xs sm:text-sm text-gray-500 max-w-xl mx-auto mb-12 font-medium leading-relaxed">
          Follow our stories, stay informed, and ride into the future with confidence.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-12 md:gap-16 flex-wrap mt-8">
          <span className="text-3xl sm:text-4xl md:text-[44px] lg:text-[48px] font-black text-gray-900 tracking-tight select-none">
            Ride Smart.
          </span>
          <span className="text-3xl sm:text-4xl md:text-[44px] lg:text-[48px] font-black text-[#c5ff2a] tracking-tight select-none drop-shadow-[0_2px_8px_rgba(197,255,42,0.15)]">
            Ride Safe.
          </span>
          <span className="text-3xl sm:text-4xl md:text-[44px] lg:text-[48px] font-black text-gray-900 tracking-tight select-none">
            Ride Chaufy.
          </span>
        </div>
      </div>
    </section>
  );
}
