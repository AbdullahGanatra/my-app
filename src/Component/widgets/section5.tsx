"use client";
import { Video } from "lucide-react";
import Image from "next/image";
const features = [
  {
    icon: "⚙️",
    title: "Streamlined Operations",
    desc: "Our platform simplifies the complexities of car rental management, making it effortless to serve your customers.",
  },
  {
    icon: "💰",
    title: "Financial Management",
    desc: "Simplify your finances, track expenses, and ensure a profitable bottom line.",
  },
  {
    icon: "⚡",
    title: "Increased Efficiency",
    desc: "Optimize your workflow and enhance productivity to deliver a seamless experience to your clients.",
  },
  {
    icon: "🤝",
    title: "Customer Engagement",
    desc: "Engage with your customers through various touchpoints and build lasting relationships.",
  },
  {
    icon: "😊",
    title: "Customer Satisfaction",
    desc: "Caryaati ERP III ensures customers enjoy a hassle-free rental experience, leading to repeat business and positive referrals.",
  },
  {
    icon: "🚀",
    title: "Growth Opportunities",
    desc: "Unlock new avenues of growth and expand your Rent-a-Car business to reach more customers.",
  },
  {
    icon: "📊",
    title: "Data-Driven Insights",
    desc: "Utilize valuable data to make informed decisions, improve your services, and stay ahead of the competition.",
  },
];

export default function CaryaatiLanding() {
  return (
    <main className="bg-white text-gray-800 min-h-screen font-sans">
      {/* ── HERO SECTION ── */}
      <section className="text-center px-5 pt-12 pb-8 max-w-[1200px] mx-auto">
        <h1 className="text-[31px] md:text-[52px] leading-[1.15] font-[600] text-[#1f2937] tracking-[-0.5px] max-w-[1200px] mx-auto">
          Best Car Rental Software Powerful Car Rental ERP Solutions
          <br className="hidden md:block" /> Tailored for the Car Rental
          Industry
        </h1>
        <p className="mt-[18px] text-[17px] md:text-[20px] leading-[1.8] font-[400] text-[#5f5f5f] max-w-[980px] mx-auto">
          We are a leading provider of advanced software and Car Rental ERP
          systems designed to streamline operations, boost efficiency, and grow
          your car rental business.
        </p>
      </section>

      {/* ── VIDEO SECTION ── */}
      <section className="max-w-[620px] mx-auto px-4 mb-10">
        <div className="rounded-xl overflow-hidden shadow-md">
          <video
            src="/videos/section5.mp4"
            controls
            className="w-full rounded-xl"
          />
        </div>
      </section>

      {/* ── GOLDEN CTA BANNER ── */}
      <section className="bg-yellow-400 py-8 px-6 mb-10">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-[18px] sm:text-[22px] font-extrabold italic text-gray-900 leading-snug">
            Discover How Caryaati Car Rental ERP III Drives Success for Rent a
            Car Businesses
          </h2>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 py-16 flex flex-col md:flex-row items-center gap-12">
        {/* Left Content */}
        <div className="flex-1">
          <p className="text-[15px] text-gray-500 leading-[1.9] text-justify">
            We always strive to support and uplift Rent a Car businesses. We aim
            to empower you with the tools and solutions you need to thrive and
            provide exceptional customer service. In the dynamic car rental
            industry, there&apos;s a unique opportunity for Rent a Car agencies
            to embrace technology and gain a competitive edge. Many Rent a Car
            businesses, although aware of the potential, often need help with
            the day-to-day operations. Caryaati ERP III is your answer to
            overcoming these challenges and propelling your Rent-a-Car business
            to new heights.
          </p>
        </div>

        {/* Right Image */}
        <div className="flex-1 flex justify-center">
          <Image
            src="/section5img.webp"
            alt="Car Rental Business Growth"
            width={560}
            height={560}
            priority
            className="object-contain w-full max-w-[500px] h-auto"
          />
        </div>
      </section>

      {/* ── WIN-WIN FEATURES SECTION ── */}
      <section className="py-12 px-6">
        <div className="max-w-5xl mx-auto">
          {/* Heading */}
          <h3 className="text-yellow-500 font-extrabold text-[12px] uppercase tracking-widest border-b-2 border-yellow-400 inline-block pb-[6px] mb-8">
            Heres Why Its a Win-Win Situation for You:
          </h3>

          {/* Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {features.map((f, i) => (
              <div
                key={i}
                className="bg-white rounded-xl p-4 border border-gray-100 shadow-sm flex gap-4 items-start hover:shadow-md hover:-translate-y-1 transition-all duration-200 cursor-default"
              >
                {/* Icon */}
                <div className="min-w-[38px] h-9 rounded-lg bg-yellow-50 flex items-center justify-center text-lg flex-shrink-0">
                  {f.icon}
                </div>
                {/* Text */}
                <div>
                  <h4 className="text-gray-900 font-bold text-[13.5px] mb-1">
                    {f.title}
                  </h4>
                  <p className="text-gray-500 text-[12.5px] leading-relaxed">
                    {f.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
