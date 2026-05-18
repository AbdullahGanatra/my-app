import React from "react";
import { Check, PlayCircle } from "lucide-react";

const Hero = () => {
  return (
    <section
      className="w-full pt-16 pb-20 px-6 lg:px-20 overflow-hidden bg-cover bg-center bg-no-repeat"
      style={{
        backgroundImage: "url('/hero-background.jpg')",
      }}
    >
      <div className="max-w-7xl mx-auto grid lg:grid-cols-[45%_55%] gap-16 items-center">
        
        {/* LEFT CONTENT */}
        <div>
          <span className="inline-block bg-[#f4b223]/10 text-[#f4b223] text-sm font-semibold px-4 py-2 rounded-full mb-5 backdrop-blur-sm">
            Smart Car Rental Software
          </span>

          <h1 className="text-5xl lg:text-6xl font-bold text-white leading-[1.1] tracking-tight">
            Your Car Rental Platform with the Leading Car Rental System
          </h1>

          <p className="mt-6 text-lg text-gray-300 leading-8 max-w-xl">
            Launch your professional car rental business with a modern dashboard,
            booking management system, and mobile app in just 30 minutes.
          </p>

          {/* FEATURES */}
          <div className="mt-8 space-y-5">
            {[
              "Fast & Secure Cloud Server",
              "Online & On-Site Training",
              "24/7 Expert Support",
            ].map((item, index) => (
              <div key={index} className="flex items-center gap-4">
                <div className="w-11 h-11 rounded-full bg-[#f4b223] flex items-center justify-center text-white shadow-md">
                  <Check size={18} />
                </div>

                <p className="text-white text-[17px] font-medium">
                  {item}
                </p>
              </div>
            ))}
          </div>

          {/* BUTTONS */}
          <div className="mt-10 flex flex-wrap items-center gap-6">
            <button className="bg-[#f4b223] hover:bg-[#de9f16] text-white px-8 py-4 rounded-xl font-semibold text-lg shadow-lg transition duration-300">
              Get Demo
            </button>

            <button className="flex items-center gap-3 text-white font-semibold text-lg hover:text-[#f4b223] transition">
              <PlayCircle size={28} />
              Watch Video
            </button>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="relative flex justify-center items-center">
          
          {/* BACKGROUND GLOW */}
          <div className="absolute w-[90%] h-[90%] bg-[#f4b223]/20 rounded-[50px] blur-3xl"></div>

          {/* VIDEO CONTAINER */}
          <div className="relative w-full bg-black/40 backdrop-blur-md rounded-[32px] shadow-2xl p-3 border border-[#f4b223]/20 overflow-hidden">
            <video
              className="w-full h-[520px] object-cover rounded-[28px]"
              autoPlay
              muted
              loop
              playsInline
              controls
            >
              <source src="/videos/herovideo.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;