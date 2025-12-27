"use client";
import React from "react";

export default function InfoDoubleCardSection() {
  const primaryButtonColor = "#63CFBF";
  const customShadow = "4px 4px 0px 0px rgba(0, 0, 0, 1)";

  return (
    <section className="py-20 bg-[#FDECEF]">
      <div className="max-w-6xl mx-auto px-4">

        {/* OUTER BIG CARD – REMOVED BLACK BORDER */}
        <div className="bg-white rounded-xl p-10 flex flex-col md:flex-row">

          {/* LEFT SECTION */}
          <div className="w-full md:w-1/2 pr-0 md:pr-10 text-center">
            <h3 className="text-[18px] font-serif font-light text-black mb-4 text-center">
              <i>Your Space</i>
            </h3>

            <video
              src="/videos/girlworking.mp4"
              autoPlay
              muted
              playsInline
              
              className="mx-auto mb-6 mt-10 h-35 w-auto rounded-2xl object-cover"
            ></video>

            <h2 className="text-3xl font-serif font-light text-black mb-4 text-center">
              A calm space to
              <br /> slow down and think.
            </h2>

            <p className="text-gray-900 leading-relaxed mb-6 text-center">
              When your mind feels crowded, you need a place that helps you pause
              without pressure. Here, your thoughts become clearer, your ideas
              settle, and you finally understand what direction feels right for
              you.
            </p>

            <div className="flex justify-center">
              <button
                className="group flex items-center text-black font-sans text-sm font-medium py-2 px-4 rounded-full transition-all duration-200 hover:translate-x-0.5 hover:-translate-y-0.5 hover:shadow-none"
                style={{ backgroundColor: primaryButtonColor, boxShadow: customShadow }}
              >
                <span className="transition-transform duration-200 group-hover:-translate-y-1 group-hover:translate-x-1">
                  Enter your space
                </span>
              </button>
            </div>
          </div>

          {/* VERTICAL PARTITION LINE */}
          <div className="hidden lg:block  w-[2px] bg-black mx-10"></div>

          {/* RIGHT SECTION */}
          <div className="w-full md:w-1/2 pl-0 md:pl-10 mt-10 md:mt-0 text-center">
            <h3 className="text-[18px] font-serif font-light text-black mb-4 text-center">
              <i>Personal Guidance</i>
            </h3>

            <video
              src="/videos/personalguidance.mp4"
              autoPlay
              muted
            
              playsInline
              className="mx-auto mb-6 h-40 w-auto rounded-2xl object-cover"
            ></video>

            <h2 className="text-3xl font-serif font-light text-black mb-4 text-center">
              Support that adapts
              <br /> to your journey.
            </h2>

            <p className="text-gray-900 leading-relaxed mb-6 mt-4 text-center">
              You’re not handed generic advice — you receive guidance shaped
              around your pace, personality, and goals. Step by step, we help you
              make decisions that align with who you are becoming, not who you
              were told to be.
            </p>

            <div className="flex justify-center">
              <button
                className="group flex items-center text-black font-sans text-sm font-medium py-2 px-4 rounded-full transition-all duration-200 hover:translate-x-0.5 hover:-translate-y-0.5 hover:shadow-none"
                style={{ backgroundColor: primaryButtonColor, boxShadow: customShadow }}
              >
                <span className="transition-transform duration-200 group-hover:-translate-y-1 group-hover:translate-x-1">
                  Meet the time
                </span>
              </button>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
