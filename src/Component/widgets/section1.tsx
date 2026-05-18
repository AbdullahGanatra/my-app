import React from "react";

const OfferSection = () => {
  return (
    <section className="w-full  py-16 px-6 lg:px-20 rounded-b-[30px] overflow-hidden">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-14 items-center">
        {/* LEFT IMAGE */}
        <div className="flex justify-center">
          <img
            src="./section_leftimg.webp"
            alt="ERP Dashboard"
            className="w-full max-w-[520px] object-contain"
          />
        </div>

        {/* RIGHT CONTENT */}
        <div className="text-center lg:text-center">
          <p className="text-[#f4b223] text-xl font-medium mb-6">
            CARYAATI ERP iii
          </p>

          <h3 className="text-[28px] font-bold text-[#222] line-through mb-4">
            Normal Price: $1500/Yearly
          </h3>

          <p className="text-[#f4b223] text-[22px] font-medium mb-5">
            24% DISCOUNT - Upto 50 Cars
          </p>

          <h1 className="text-[70px] lg:text-[86px] leading-none font-extrabold text-[#f4b223] mb-8">
            ONLY $1,140
          </h1>

          <p className="text-gray-600 text-lg leading-8 max-w-xl mx-auto">
            Streamlined, Integrated apps Trusted by{" "}
            <span className="text-[#f4b223] font-semibold">
              Thousands of Delighted Users.
            </span>
          </p>

          {/* BUTTON */}
          <div className="mt-10">
            <button className="bg-gradient-to-r from-[#f4b223] to-black hover:scale-105 transition duration-300 text-white text-2xl font-bold px-14 py-5 rounded-full shadow-xl">
              SUBSCRIBE NOW
            </button>
          </div>

          {/* PAYMENT */}
          <div className="mt-10">
            <p className="text-3xl font-bold text-black mb-6">
              Powered by Stripe
            </p>

            <div className="flex justify-center gap-5">
              <div className="px-6 py-3">
                <img
                  src="https://caryaati.ai/founders-special-o/assets/images/pay-icon02.svg"
                  alt="Visa"
                  className="h-8"
                />
              </div>

              <div className="px-6 py-3">
                <img
                  src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg"
                  alt="Mastercard"
                  className="h-8"
                />
              </div>
            </div>
          </div>

          {/* OS SUPPORT */}
          <div className="flex justify-center gap-5 mt-10 flex-wrap">
            <img src="./apple.png" alt="" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default OfferSection;
