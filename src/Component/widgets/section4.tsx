import Image from "next/image";

const issues = [
  {
    title: "Visibility Issues",
    desc: "Being a standout in the crowd is tough without a solid online presence.",
  },
  {
    title: "Brand Recognition",
    desc: "Building brand awareness proves to be a formidable task.",
  },
  {
    title: "Untapped Customer Base",
    desc: "Failing to maintain an email list and send promotions leaves sales on the table.",
  },
  {
    title: "Ignoring Negative Feedback",
    desc: "Not responding to negative reviews negatively impacts future business prospects.",
  },
  {
    title: "Mobile Missed Opportunities",
    desc: "With poor web design and mobile compatibility, businesses miss out on half their potential traffic.",
  },
  {
    title: "Outdated Advertising",
    desc: "Avoiding ad spending or using ancient advertising methods like Yellow Pages hinders growth.",
  },
];

export default function section4() {
  return (
    <main className="w-full  py-[60px] overflow-hidden">
      <div className="max-w-[1380px] mx-auto px-5">

        {/* ================= TOP HEADING ================= */}
        <div className="text-center">

          <h1 className="text-[31px] md:text-[52px] leading-[1.15] font-[600] text-[#1f2937] tracking-[-0.5px] max-w-[1200px] mx-auto">
            Unlock Your Car Rental Potential with Caryaati, a
            <br className="hidden md:block" />
            Leading Software and Car Rental Solution
          </h1>

          <p className="mt-[18px] text-[17px] md:text-[20px] leading-[1.8] font-[400] text-[#5f5f5f] max-w-[980px] mx-auto">
            At Caryaati, we know the challenges car rental businesses face.
            Our software car rental solution simplifies workflows,
            streamlines bookings, and scales operations.
          </p>

        </div>

        {/* ================= MAIN SECTION ================= */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mt-[75px]">

          {/* LEFT CONTENT */}
          <div className="space-y-[26px] lg:pr-10">

            {issues.map((item, index) => (
              <div key={index} className="flex items-start gap-4">

                {/* ICON */}
                <div className="min-w-[28px] h-[28px] rounded-full border-[2px] border-[#6c4cff] flex items-center justify-center text-[#6c4cff] text-[13px] font-bold mt-[4px]">
                  ✓
                </div>

                {/* TEXT */}
                <div className="max-w-[620px]">

                  <h3 className="inline text-[18px] md:text-[20px] leading-[1.7] font-[700] text-[#3f3f3f]">
                    {item.title}
                  </h3>

                  <span className="text-[18px] md:text-[20px] leading-[1.7] font-[400] text-[#5c5c5c]">
                    : {item.desc}
                  </span>

                </div>

              </div>
            ))}

          </div>

          {/* RIGHT IMAGE */}
          <div className="flex justify-center lg:justify-start lg:pl-10">

            <Image
             src="/section4rightimg.webp"
              alt="Car Rental Illustration"
              width={560}
              height={560}
              priority
              className="object-contain"
            />

          </div>

        </div>

        {/* ================= BOTTOM TEXT ================= */}
        <div className="mt-[60px] text-center">

          <p className="text-[17px] md:text-[20px] leading-[1.9] font-[400] text-[#5f5f5f] max-w-[1250px] mx-auto">
            That's where Caryaati ERP III steps in. Our comprehensive car rental
            solution is designed to address these challenges and empower your
            car rental business to thrive. Don't let opportunities slip through
            the cracks – claim your spot in the car rental industry with
            Caryaati ERP III today.
          </p>

        </div>

      </div>
    </main>
  );
}