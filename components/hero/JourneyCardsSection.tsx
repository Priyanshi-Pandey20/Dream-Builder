"use client";

import React, { useRef } from "react";
import { FiArrowRight } from "react-icons/fi";
import { ChevronLeft, ChevronRight } from "lucide-react";

const primaryColor = "#63CFBF";
const secondaryColor = "#000000";

const testimonials = [
  {
    quote:
      "This platform has completely transformed the way I approach my projects. The intuitive interface and powerful tools helped me visualize and execute my ideas seamlessly. Truly a game-changer!",
    signature: "Allen Mitchell",
    stars: 5,
    city: "Los Angeles",
  },
  {
    quote:
      "The team provided us excellent financial services. Their customized care and expertise put us in an advanced position for future wealth and security.",
    signature: "Reiko Bennett",
    stars: 5,
    city: "New York",
  },
  {
    quote:
      "This tool is not just a platform—it’s a complete experience. From brainstorming to execution, it supports every step of the creative process. Definitely a must-have!",
    signature: "Maria Sanchez",
    stars: 5,
    city: "Chicago",
  },
  {
    quote:
      "I’ve tried many solutions, but this stands out with its ease of use and professional-grade functionality. It truly helped me bring my vision to life effortlessly.",
    signature: "Luanne Keller",
    stars: 5,
    city: "Dallas",
  },
  {
    quote:
      "The way it streamlines project management and idea development is simply amazing. It has become an indispensable part of my workflow.",
    signature: "Thomas Carter",
    stars: 4,
    city: "Sydney",
  },
  {
    quote:
      "Using this platform has made my work more organized and productive. I can focus on creativity without worrying about technical hurdles.",
    signature: "Sophia Reynolds",
    stars: 4,
    city: ". Berlin",
  },
  {
    quote:
      "The approach it offers is so innovative. It allows for quick experimentation and helps bring even the most ambitious ideas to reality.",
    signature: "David Lawson",
    stars: 4,
    city: "San Francisco",
  },
  {
    quote:
      "A perfect blend of simplicity and power. The tools provided make planning and execution a smooth and enjoyable process.",
    signature: "Michael Thompson",
    stars: 4,
    city: "Toronto",
  },
];

const Card = ({
  quote,
  city,
  signature,
}: {
  quote: string;
  signature: string;
  stars: number;
  city: string;
}) => (
  <div
    className="
      flex-shrink-0 
      w-[550px] 
      h-[325px] 
      p-5 
      bg-white 
      rounded-lg shadow-lg 
      border border-black 
      snap-center
      flex flex-col justify-between
    "
  >
    <div>
      <div className="flex justify-between items-start mb-2">
        <span className="text-7xl font-serif text-gray-900">“</span>
        <div className="flex items-center gap-1 text-[11px] font-semibold text-black border border-black px-3 py-1 rounded-full">
          <span className="w-1.5 h-1.5 bg-black rounded-full"></span>
          {city}
        </div>
      </div>

      <p className="text-base text-gray-800 leading-relaxed line-clamp-5">
        {quote}
      </p>
    </div>
    <div className="mt-4 flex items-center gap-2">
      <span className="text-sm font-semibold text-gray-900">{signature}</span>
    </div>

    <div className="pt-4  flex flex-col items-center ml-89">
      <div className="text-xs text-gray-600 flex items-center  mt-1 ">
        <img
          src="/images/ratinglogo.svg"
          alt="BBB"
          className="w-150 h-12 object-contain"
        />
      </div>
    </div>
  </div>
);

export default function JourneyCardsSection() {
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const scrollDistance = 350;
  const customShadow = "4px 4px 0px 0px rgba(0, 0, 0, 1)";

  const scroll = (direction: "left" | "right") => {
    if (scrollContainerRef.current) {
      const scrollAmount =
        direction === "left" ? -scrollDistance : scrollDistance;

      scrollContainerRef.current.scrollBy({
        left: scrollAmount,
        behavior: "smooth",
      });
    }
  };

  return (
    <section className="py-16 bg-gray-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-10">
          <h2 className="text-5xl md:text-7xl lg:text-[20px] font-serif font-light text-black leading-tight mb-6">
            <i>Journeys from the Past</i>
          </h2>
          <p className="text-gray-600 text-sm">Real stories from real people</p>
        </div>

        {/* Carousel */}
        <div className="relative flex items-center justify-center">
          {/* Left */}
          <button
            onClick={() => scroll("left")}
            className="absolute left-0 z-10 p-2 bg-white rounded-full shadow-md hidden md:block -translate-x-1/2"
            style={{ color: secondaryColor }}
          >
            <ChevronLeft size={22} />
          </button>

          {/* Cards */}
          <div
            ref={scrollContainerRef}
            className="flex overflow-x-scroll snap-x snap-mandatory gap-6 px-10 hide-scrollbar"
          >
            {testimonials.map((item, index) => (
              <Card key={index} {...item} />
            ))}
          </div>

          {/* Right */}
          <button
            onClick={() => scroll("right")}
            className="absolute right-0 z-10 p-2 bg-white rounded-full shadow-md hidden md:block -translate-x-1/2"
            style={{ color: secondaryColor }}
          >
            <ChevronRight size={22} />
          </button>
        </div>
        <button
          onClick={() => console.log("Schedule a meeting clicked")}
          className="group flex items-center text-black font-sans text-sm font-medium py-2 px-4 rounded-full transition-all duration-200 hover:translate-x-0.5 hover:-translate-y-0.5 hover:shadow-none mx-auto mt-8"
          style={
            {
              backgroundColor: primaryColor,
              boxShadow: customShadow,
              "--tw-shadow": "none",
            } as React.CSSProperties
          }
        >
        <span  className="transition-transform duration-200 group-hover:-translate-y-1 group-hover:translate-x-1">
             More journeys
              </span>
          <FiArrowRight className="ml-2 h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
        </button>
        {/* Mobile hint */}
        <p className="text-center text-xs text-gray-500 mt-4 md:hidden">
          Swipe left or right
        </p>
      </div>

      <style jsx>{`
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </section>
  );
}
