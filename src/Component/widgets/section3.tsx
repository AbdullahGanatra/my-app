// app/page.tsx

import Image from "next/image";

export default function Home() {
  const features = [
    {
      title: "Streamlined Operations",
      desc: "Effortlessly manage your car rental operations with a single, robust platform.",
      icon: "⚙️",
      color: "bg-[#FFF5D9] text-[#E6A400]",
    },
    {
      title: "Enhanced Efficiency",
      desc: "Optimize your workflow and boost productivity for your car rental business.",
      icon: "📊",
      color: "bg-[#F4EEFF] text-[#7C3AED]",
    },
    {
      title: "Customer Satisfaction",
      desc: "Deliver a seamless and exceptional rental experience for your customers.",
      icon: "😊",
      color: "bg-[#FFF0E8] text-[#F97316]",
    },
    {
      title: "Fleet Management",
      desc: "Take control of your car fleet, ensuring they are in top-notch condition.",
      icon: "🚗",
      color: "bg-[#EEF2FF] text-[#4F46E5]",
    },
    {
      title: "Data Insights",
      desc: "Harness valuable data to make informed decisions for your car rental business.",
      icon: "📈",
      color: "bg-[#FFF5D9] text-[#E6A400]",
    },
    {
      title: "Booking Convenience",
      desc: "Offer customers a user-friendly booking experience.",
      icon: "🔍",
      color: "bg-[#F4EEFF] text-[#7C3AED]",
    },
    {
      title: "Financial Management",
      desc: "Simplify your finances and ensure a healthy bottom line.",
      icon: "💰",
      color: "bg-[#FFF0E8] text-[#F97316]",
    },
    {
      title: "Maintenance Tracking",
      desc: "Keep your vehicles in optimal condition.",
      icon: "🛠️",
      color: "bg-[#EEF2FF] text-[#4F46E5]",
    },
    {
      title: "Customer Engagement",
      desc: "Engage with your customers and build lasting relationships.",
      icon: "🤝",
      color: "bg-[#F4EEFF] text-[#7C3AED]",
    },
    {
      title: "Growth Opportunities",
      desc: "Unlock growth potential and expand your business.",
      icon: "📌",
      color: "bg-[#FFF5D9] text-[#E6A400]",
    },
  ];

  return (
    <main className="w-full bg-white py-[70px] overflow-hidden">
      <div className="max-w-[1331px] mx-auto px-4">
        {/* TOP HEADING */}
        <div className="text-center">
          {/* Small Heading */}
          <h2 className="text-[34px] md:text-[42px] leading-[1.1] font-[700] text-[#E6A400] tracking-[-1px]">
            Caryaati ERP III
          </h2>

          {/* Main Heading */}
          <h1 className="text-[31px] leading-[1.15] font-[500] text-[#1f2937] tracking-[-0.5px] max-w-[1240px] mx-auto">
            The Ultimate Car Rental Software Solution & All-in-One Car Rental
            ERP
          </h1>

          {/* Paragraph */}
          <p className="mt-[26px] text-[20px] leading-[1.9] font-[400] text-[#4b5563] max-w-[1280px] mx-auto">
            <span className="text-[#E6A400] font-[700]">Caryaati ERP III</span>{" "}
            is the answer to all the challenges faced by car rental businesses,
            providing a comprehensive solution for every car rental agency and
            entrepreneur.
            <span className="text-[#E6A400] font-[700]">
              {" "}
              Caryaati ERP III
            </span>{" "}
            is your all-in-one solution for car rental success.
          </p>
        </div>

        {/* MAIN SECTION */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 mt-24 items-center">
          {/* LEFT IMAGE */}
          <div className="flex justify-center">
            <Image
              src="/section3book.webp"
              alt="Caryaati ERP"
              width={650}
              height={800}
              priority
              className="object-contain drop-shadow-[0_25px_60px_rgba(0,0,0,0.18)] hover:scale-[1.03] transition duration-500"
            />
          </div>

          {/* RIGHT FEATURES */}
          <div className="space-y-8">
            {features.map((item, index) => (
              <div
                key={index}
                className="flex items-start gap-5 group transition duration-300"
              >
                {/* ICON */}
                <div
                  className={`min-w-[52px] h-[52px] rounded-[16px] flex items-center justify-center text-[22px] shadow-sm ${item.color}`}
                >
                  {item.icon}
                </div>

                {/* CONTENT */}
                <div>
                  <h3 className="text-[24px] leading-[1.3] font-[600] text-[#1e293b]">
                    {item.title}
                  </h3>

                  <p className="mt-[8px] text-[17px] leading-[1.9] text-[#6b7280] font-[400] max-w-[650px]">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
