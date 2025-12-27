"use client";

import { FiArrowRight } from "react-icons/fi";
import React from "react";
import Chatbot from "../ui/ChatBot";

export default function HeroSection() {
  const primaryButtonColor = "#63CFBF";
  const customShadow = "4px 4px 0px 0px rgba(0, 0, 0, 1)";
  const videoPath = "/videos/hero-background(1).mp4";
  const baseBgColor = "rgb(255, 250, 245)";

  return (
    <section
      className="pt-20 pb-96 relative overflow-hidden flex flex-col items-center justify-center"
      style={{ backgroundColor: baseBgColor }}
    >
      <div className="absolute w-full h-[calc(100%-5rem)] top-20 z-0 opacity-100">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="
 absolute bottom-0 left-1/2 transform -translate-x-1/2 
max-w-none w-auto h-auto min-w-full min-h-full 
 object-contain
"
          src={videoPath}
        >
          Your browser does not support the video tag.{" "}
        </video>
        <div
          className="absolute inset-0 z-10"
          style={{
            // Gradient starts fully transparent at 60% down, then fades to the base background color (baseBgColor)
            backgroundImage: `linear-gradient(to bottom, ${baseBgColor}AA 0%, transparent 60%, transparent 100%)`,
          }}
        ></div>{" "}
      </div>{" "}
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-20 flex-grow flex items-center justify-center">
        <div className="text-center">
          <h1
            className="
text-5xl md:text-7xl lg:text-[48px] font-serif font-light text-black leading-tight mb-6
 animate-[fadeInUp_1s_ease-out_forwards]
"
          >
            Building the digital world <br /> you imagine.{" "}
          </h1>
          <p
            className="
 text-xl md:text-2xl text-gray-900 font-sans mb-10 animate-[fadeInUp_1s_ease-out_forwards] [animation-delay:0.3s]
 "
          >
            From concept to code, we bring ambitious ideas to life.{" "}
          </p>{" "}
          {/* --- Main Call to Action Button (Animated with Delay) --- */}     {" "}
          <button
            className={`
group inline-flex items-center text-black font-sans text-base font-medium 
 py-3 px-8 rounded-full shadow-lg transition-all duration-200 
 hover:translate-x-0.5 hover:-translate-y-0.5 
 hover:shadow-none
 animate-[fadeInUp_1s_ease-out_forwards] [animation-delay:0.6s] 
 `}
            style={
              {
                backgroundColor: primaryButtonColor,
                boxShadow: customShadow,
              } as React.CSSProperties
            }
          >
            <span  className="transition-transform duration-200 group-hover:-translate-y-1 group-hover:translate-x-1">
              Schedule Meeting
              </span>
            <FiArrowRight className="ml-3 h-5 w-5 transition-transform duration-200 group-hover:translate-x-1" />{" "}
          </button>{" "}
        </div>{" "}
      </div>
      {/* Chat with Angie Box... (fixed bottom right) */}
      <Chatbot />
    </section>
  );
}
