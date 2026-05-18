import Image from "next/image";

export default function Section2() {
  return (
    <>
      {/* TOP SECTION */}
      <section className="w-full py-[34px]">
        <div className="max-w-[1331px] mx-auto text-center px-4">

          {/* Top Icon */}
          <div className="flex justify-center mb-[22px]">
            <Image
              src="/section2-h-img.png"
              alt="Watch Icon"
              width={72}
              height={72}
              className="object-contain"
            />
          </div>

          {/* Heading */}
          <h1 className="text-[31px] leading-[1.15] font-[500] text-[#1f2937] tracking-[-0.5px] max-w-[1240px] mx-auto">
            Organize, Manage & Digitize Every Booking with Caryaati Car
            Rental Booking Software
            <br />
            in just under{" "}
            <span className="text-[#E6A400] font-[700]">
              60 Seconds
            </span>
          </h1>

          {/* Paragraph */}
          <p className="mt-[26px] text-[20px] leading-[1.9] font-[400] text-[#4b5563] max-w-[1280px] mx-auto">
            Effortlessly attract and secure renters with our all-in-one car rental
            booking software. Streamline discovery, engagement, and
            <br />
            rental agreements all from one powerful dashboard.
          </p>

        </div>
      </section>

      {/* STEPS SECTION */}
      <section className="w-full rounded-[32px] py-10 px-6 mt-10">
        <div className="max-w-7xl mx-auto">

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative">

            {/* Dotted Line */}
            <div className="hidden md:block absolute top-[110px] left-[24%] w-[52%] border-t-2 border-dashed border-gray-300 z-0"></div>

            {/* STEP 1 */}
            <div className="relative z-10 bg-[#f4f4f4] rounded-[32px] px-10 pt-8 pb-12 text-center min-h-[610px]">

              {/* Image (FIXED PATH) */}
              <div className="flex justify-center">
                <Image
                  src="/1.webp"
                  alt="Step 1"
                  width={100}
                  height={100}
                  className="object-contain"
                />
              </div>

              {/* Heading */}
              <h2 className="text-[28px] leading-[1.3] font-[600] text-[#1e293b] mt-8">
                Unleash the Power of
                <br />
                <span className="text-[#f4b000]">ERP-III</span> in Under 20 Min!
              </h2>

              {/* Paragraph */}
              <p className="mt-10 text-[17px] leading-[2] text-[#6b7280] font-[500]">
                From the moment you join, your personalized{" "}
                <span className="text-[#f4b000] font-bold">ERP-III</span>{" "}
                Dashboard springs to life. All that's left to do is effortlessly
                create user profiles and assign controls to them.
              </p>

              {/* Step Text */}
              <div className="mt-10 text-[#9ca3af] text-[60px] leading-none font-[800]">
                Step 1
              </div>
            </div>

            {/* STEP 2 */}
            <div className="relative z-10 bg-[#f4f4f4] rounded-[32px] px-10 pt-8 pb-12 text-center min-h-[610px]">

              {/* Image (FIXED PATH) */}
              <div className="flex justify-center">
                <Image
                  src="/2.webp"
                  alt="Step 2"
                  width={100}
                  height={100}
                  className="object-contain"
                />
              </div>

              {/* Heading */}
              <h2 className="text-[28px] leading-[1.3] font-[600] text-[#1e293b] mt-8">
                Tailoring to Your
                <br />
                Company’s Vision
              </h2>

              {/* Paragraph */}
              <p className="mt-10 text-[17px] leading-[2] text-[#6b7280] font-[500]">
                Our dedicated admin ensures that a one-time configuration aligns
                perfectly with your company's unique policies. With Smart
                Integrations at your disposal, smooth operations are just a
                configuration away.
              </p>

              {/* Step Text */}
              <div className="mt-10 text-[#9ca3af] text-[60px] leading-none font-[800]">
                Step 2
              </div>
            </div>

            {/* STEP 3 */}
            <div className="relative z-10 bg-[#f4f4f4] rounded-[32px] px-10 pt-8 pb-12 text-center min-h-[610px]">

              {/* Image (FIXED PATH) */}
              <div className="flex justify-center">
                <Image
                  src="/3.webp"
                  alt="Step 3"
                  width={100}
                  height={100}
                  className="object-contain"
                />
              </div>

              {/* Heading */}
              <h2 className="text-[28px] leading-[1.3] font-[600] text-[#1e293b] mt-8">
                Convert your Leads,
                <br />
                Transform into
                <br />
                Customers
              </h2>

              {/* Paragraph */}
              <p className="mt-10 text-[17px] leading-[2] text-[#6b7280] font-[500]">
                Witness the magic of real-time updates on{" "}
                <span className="text-[#f4b000] font-bold">
                  caryaati.com
                </span>{" "}
                . Begin your journey of customer conversion with our dynamic Leads
                Management Dashboard.
              </p>

              {/* Step Text */}
              <div className="mt-10 text-[#9ca3af] text-[60px] leading-none font-[800]">
                Step 3
              </div>
            </div>

          </div>
        </div>
      </section>
    </>
  );
}