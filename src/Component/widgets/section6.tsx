import Image from "next/image";

const benefits = [
  {
    title: "Enhanced Online Presence:",
    desc: "Caryaati's CMS-based websites are designed to captivate and engage your target audience, making your Rent-a-Car business stand out in the digital landscape.",
  },
  {
    title: "Streamlined Operations:",
    desc: "Our solution seamlessly integrates with your back-end ERP system, allowing you to effortlessly manage leads, bookings, and customer interactions in one unified platform.",
  },
  {
    title: "Increased Bookings:",
    desc: "The user-friendly design of your website, coupled with efficient lead conversion through the integrated ERP, translates to more bookings and revenue for your Rent-A-Car business.",
  },
  {
    title: "Cost-Efficiency:",
    desc: "By centralizing operations and streamlining processes, Caryaati's solution helps you save time and resources, allowing your business to thrive.",
  },
  {
    title: "Exceptional Customer Experience:",
    desc: "With a professionally designed website and efficient lead conversion, your customers will enjoy a seamless and hassle-free rental experience.",
  },
];

export default function CaryaatiCMSSection() {
  return (
    <main className="w-full bg-white py-12 overflow-hidden">
      <div className="max-w-[1200px] mx-auto px-5">

        {/* ── HEADING ── */}
        <h1 className="text-center text-[31px] md:text-[52px] leading-[1.15] font-[600] text-[#1f2937] tracking-[-0.5px] max-w-[1100px] mx-auto mb-14">
          Enhance Your Rent a Car Business with Caryaati CMS Based{" "}
          <span className="text-[#f4c430]">
            Car Rental Business Software Solution
          </span>
        </h1>

        {/* ── TWO COLUMN SECTION ── */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">

          {/* LEFT CONTENT */}
          <div className="text-left">
            <p className="text-[15px] md:text-[16px] leading-[1.9] text-[#5f5f5f] mb-8">
              Caryaati is here to empower Rent a Car companies with a
              game-changing CMS-based website solution. We want to highlight
              the critical benefits for Rent a Car businesses, showing them how
              our service can make a significant difference:
            </p>

            <div className="space-y-5">
              {benefits.map((item, i) => (
                <p
                  key={i}
                  className="text-[15px] md:text-[16px] leading-[1.9] text-[#5f5f5f]"
                >
                  <span className="font-[700] text-[#f4c430]">
                    {item.title}
                  </span>{" "}
                  {item.desc}
                </p>
              ))}
            </div>
          </div>

          {/* RIGHT IMAGE */}
          <div className="flex justify-center lg:justify-end">
            <Image
              src="/section6img.webp"
              alt="Caryaati CMS Business Growth"
              width={520}
              height={520}
              priority
              className="object-contain w-full h-auto max-w-[500px]"
            />
          </div>

        </div>

        {/* ── BOTTOM TEXT ── */}
        <div className="mt-14 text-center">
          <p className="text-[15px] md:text-[17px] leading-[1.9] text-[#5f5f5f] max-w-[1100px] mx-auto">
            <span className="font-[700] text-[#1f2937]">
              Caryaati is your partner in unlocking the full potential of your
              Rent a Car business.
            </span>{" "}
            With our CMS-based website solution, you&apos;re not just building
            a website; you&apos;re creating a powerful tool for growth,
            customer satisfaction, and operational excellence. Get ready to
            elevate your Rent a Car business with Caryaati today!
          </p>
        </div>

      </div>
    </main>
  );
}