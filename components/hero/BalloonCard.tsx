"use client";
import React from "react";
import { FiArrowRight } from "react-icons/fi";

export default function BalloonCard() {
  return (
    <section className="py-20 bg-[#FFFFFF]">
      <div className="max-w-6xl mx-auto px-2">
        {/* INNER CARD */}
        <div
          className="p-6 flex items-center gap-10 transition-all duration-300 hover:shadow-2xl hover:-translate-y-1"
          style={{
            backgroundColor: "#faebc4ff",
          }}
        >
          {/* LEFT SIDE – Video */}
          <div className="w-1/2">
            <video
              src="/videos/aeroplane.mp4"
              autoPlay
              loop
              muted
              playsInline
              className="w-full h-full object-cover rounded-2xl"
            />
          </div>

          {/* RIGHT SIDE – Content */}
          <div className="w-1/2">
            <h1 className="mt-0 text-4xl font-serif font-light leading-tight mb-4 text-black">
              Empower Your Ideas
              <br />
              And Build a Future You Believe
            </h1>

            <p className="text-lg text-gray-800 mb-10 pr-4">
              Dreamer-Builder helps transform raw ideas into structured,
              actionable pathways. Start with clarity, move with confidence.
              Whether you’re a student, entrepreneur, or creative thinker, our
              platform provides tools to plan, organize, and execute your
              projects efficiently.
            </p>

            <div className="flex items-center gap-6">
              <button
                className="group flex items-center text-black font-sans text-sm font-medium py-2 px-4 rounded-full transition-all duration-200"
                style={{
                  backgroundColor: "#63CFBF",
                  boxShadow: "4px 4px 0px 0px rgba(0,0,0,1)",
                }}
              >
                <span className="transition-transform duration-200 group-hover:-translate-y-1 group-hover:translate-x-1">
                  Schedule a meeting
                </span>
                <FiArrowRight className="ml-3 h-5 w-5 transition-transform duration-200 group-hover:translate-x-1" />
              </button>

              <button
                className="group flex items-center text-black font-sans text-sm font-medium py-2 px-4 rounded-full transition-all duration-200"
                style={{
                  backgroundColor: "#63CFBF",
                  boxShadow: "4px 4px 0px 0px rgba(0,0,0,1)",
                }}
              >
                <span className="transition-transform duration-200 group-hover:-translate-y-1 group-hover:translate-x-1">
                  Contact
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
      
    </section>
  );
}
