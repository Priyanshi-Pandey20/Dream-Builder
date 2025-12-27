"use client";
import React from "react";
import { ChevronRight } from "lucide-react";
import { FiArrowRight } from "react-icons/fi";
import CurvedDottedPath from "./CurvedDottedPath";

const primaryColor = "#63CFBF"; // Teal color for consistency

export default function OurServicesSection() {
  const primaryButtonColor = "#63CFBF";
  const customShadow = "4px 4px 0px 0px rgba(0, 0, 0, 1)";
  return (
    <div className="bg-white">
      <section className="py-16 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4">
          {/* Section Header */}
          <div className="text-center mb-12">
            <div className="text-center mb-10">
              <h2 className="text-5xl md:text-7xl lg:text-[20px] font-serif font-light text-black leading-tight mb-6 ">
                <i>Our Services</i>
              </h2>
            </div>
            <h2 className="text-3xl md:text-7xl lg:text-[50px] font-serif font-light text-black leading-tight mb-10 text-center">
              Where structure meets imagination.
            </h2>
            <p className="max-w-3xl mx-auto text-lg text-gray-900 ">
              Turning complexity into clarity through intentional, thoughtful
              design. Built to help you plan smarter, create faster, and grow
              stronger:
              <span className="font-semibold text-gray-900 underline">
                {" "}
                Decomposition Engine , Mapping, Atomizer, Skill Gap Linker ,
                Review.
              </span>
            </p>
          </div>

          <div className="flex flex-col lg:flex-row items-center lg:space-x-12">
            {/* Left: The Compass/Mountain Video */}
            <div className="lg:w-1/2 mb-4 lg:mb-0 relative">
              <video
                src="/videos/Feature1.mp4" // put your video in /public/videos
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-auto  object-cover no-border-video"
              />
            </div>
            {/* Right: Service Details */}
            <div className="lg:w-1/2">
              {/* Card Title */}
              <h3 className="text-4xl md:text-2xl lg:text-[30px] font-serif font-light text-black leading-tight mb-5 mt-0 pt-0 text-left ml-20">
                Concept Decomposition
                <br></br> Engine
              </h3>

              {/* Card Content/Description */}
              <p className="text-md font-sans text-gray-800 ml-20 mb-6">
                The Concept Decomposition Engine breaks down your broad idea
                into a clear, structured foundation within seconds. Instead of
                struggling with what the project really is or where to begin,
                the system analyzes your concept and identifies the core
                purpose, audience, boundaries, and validation signals. It
                removes ambiguity and converts your raw vision into a practical,
                ready-to-build outline—saving time, eliminating confusion, and
                giving you a focused, strategic direction from the very first
                step.
              </p>

              {/* Learn More Button */}
              <button
                onClick={() => console.log("Schedule a meeting clicked")}
                className={`group flex items-center text-black font-sans text-sm font-medium py-2 px-4 ml-20 rounded-full transition-all duration-200 hover:translate-x-0.5 hover:-translate-y-0.5 hover:shadow-none`}
                style={
                  {
                    backgroundColor: primaryButtonColor,
                    boxShadow: customShadow,
                    "--tw-shadow": "none",
                  } as React.CSSProperties
                }
              >
               <span  className="transition-transform duration-200 group-hover:-translate-y-1 group-hover:translate-x-1">
              Learn More
              </span>
              </button>
            </div>
          </div>
        </div>
      </section>
      <CurvedDottedPath />

      <section className="py-10 bg-white" id="third-section">
        <div className="max-w-7xl mx-auto px-4 flex flex-col lg:flex-row items-center lg:space-x-12">
          {/* LEFT: TEXT CONTENT */}
          <div className="lg:w-1/2 mb-10 lg:mb-0">
            <h3 className="text-4xl md:text-2xl lg:text-[30px] font-serif font-light text-black leading-tight mb-5  text-left ml-30">
              Skill Gap Linker
            </h3>

            <p className="text-md font-sans text-gray-800 mb-6 ml-30 ">
              The Skill Gap Linker evaluates your current abilities and
              instantly matches them to the required skill tree of your dream
              goal. No more guessing what to learn next — the system identifies
              missing skills and auto-generates a structured roadmap with
              milestones, order of learning, and difficulty progression. Every
              skill gap is broken down into micro-skills, each placed in the
              correct order of learning — from foundation to mastery.
            </p>

            <button
              className="group flex items-center text-black font-sans text-sm font-medium py-2 px-4 rounded-full transition-all duration-200 ml-30  "
              style={{
                backgroundColor: "#63CFBF",
                boxShadow: "4px 4px 0px 0px rgba(0,0,0,1)",
              }}
            >
              <span  className="transition-transform duration-200 group-hover:-translate-y-1 group-hover:translate-x-1">
              Learn More
              </span>
            </button>
          </div>

          {/* RIGHT: IMAGE / VIDEO */}
          <div className="lg:w-1/2 mb-4 lg:mb-0 relative">
            <video
              src="/videos/Feature2.mp4"
              autoPlay
              loop
              muted
              playsInline
              className="w-full h-auto object-cover no-border-video"
            />
          </div>
        </div>
      </section>
      <div className="w-full flex justify-center py-10">
  <button
    className="group flex items-center text-black font-sans text-sm font-medium py-2 px-4 rounded-full transition-all duration-300 bg-white"
    style={{
      backgroundColor: "#63CFBF",
      boxShadow: "4px 4px 0px 0px rgba(0,0,0,1)",
    }}
  >
    <span className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1">
    Explore Other Services
 </span>
       <FiArrowRight className="ml-2 h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
  </button>
</div>
    </div>
  );
}
