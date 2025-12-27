"use client";

import React from "react";

const ideaContent = {
  headline: "Architecting the Future: Your Idea, Engineered for Scale.",
  subHeadline:
    "From concept sketch to market domination, we build the roadmaps that others only dream of.",
  paragraph1:
    "Every groundbreaking digital product starts with a single, brilliant insight. Our unique process, the 'Blueprint Framework,' is designed to rapidly transform your raw idea into a validated, minimum viable product (MVP).",
  paragraph2:
    "We recognize that the journey from 'Dreamer' to 'Builder' is not a single path. It is a fusion of creative vision and technical precision. We're here to provide the expert guidance and development muscle you need to reach your destination with confidence, ensuring a codebase that is clean, scalable, and ready for global expansion.",
};

export default function IdeaHeroSection() {
  return (
    <section className="py-3 bg-white" id="idea-hero">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 mb-3" >
        <div className="bg-white rounded-3xl  transition-all duration-300 hover:shadow-3xl">
          <div className="text-center max-w-4xl mx-auto mb-0">
            <div className="flex justify-center mb-4">
              <video
                src="./videos/compass.mp4"
                className="w-[150px] h-[150px] object-contain"
                autoPlay
                loop
                muted
                playsInline
              />
            </div>
            <h1 className="text-3xl md:text-7xl lg:text-[50px] font-serif font-light text-black leading-tight mb-10 text-center">
              {ideaContent.headline}
            </h1>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start pt-2">
            <div className="lg:col-span-6 order-2 lg:order-1">
              <div className="text-lg text-gray-700 space-y-4">
                <p>{ideaContent.paragraph1}</p>
                <p>{ideaContent.paragraph2}</p>
              </div>
            </div>

            <div className="lg:col-span-6 order-1 lg:order-2">
              <div className="relative w-full aspect-video rounded-xl overflow-hidden shadow-lg">
                <video
                  src="./videos/Courageshapes.mp4" 
                  autoPlay
                  loop
                  muted
                  playsInline
                  className=" relative w-full h-20px object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
