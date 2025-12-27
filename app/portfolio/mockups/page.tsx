"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import { useRef } from "react";

/* ---------- TYPES ---------- */
interface InnerCardProps {
  title: string;
  color: string;
  video: string;
}

/* ---------- INNER CARD ---------- */
const InnerCard = ({ title, color, video }: InnerCardProps) => {
  return (
    <div
      className="flex-shrink-0 w-[420px] rounded-3xl px-8 py-10 flex flex-col items-center text-center"
      style={{ backgroundColor: color }}
    >
      <h3 className="font-serif text-2xl mb-6 text-black">{title}</h3>

      {/* Square Video */}
      <div className="w-full aspect-square rounded-2xl overflow-hidden bg-white mb-6">
        <video
          src={video}
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-contain"
        />
      </div>

      <button className=" px-6 py-2
    border border-black
    rounded-full
    text-sm font-medium
    transition-all duration-200 ease-out

    bg-[#63CFBF] text-black font-sans hover:-translate-y-[1px] hover:shadow-md
    active:translate-y-[1px] active:shadow-inner">
        Explore
      </button>
    </div>
  );
};

/* ---------- MAIN PAGE ---------- */
export default function MyGuideOverview() {
  const scrollRef = useRef<HTMLDivElement | null>(null);

  const scroll = (direction: "left" | "right") => {
    if (!scrollRef.current) return;

    const scrollAmount = 460; // card width + gap
    scrollRef.current.scrollBy({
      left: direction === "left" ? -scrollAmount : scrollAmount,
      behavior: "smooth",
    });
  };

  const cards: InnerCardProps[] = [
    {
      title: "Income Planning",
      color: "#FFF7E6",
      video: "/videos/feature1.mp4",
    },
    {
      title: "Tax Planning",
      color: "#E9F8F5",
      video: "/videos/hero-background.mp4",
    },
    {
      title: "Legacy Planning",
      color: "#FFF1F3",
      video: "/videos/feature2.mp4",
    },
    {
      title: "Age Planning",
      color: "#FFF6DC",
      video: "/videos/abouthero.mp4",
    },
  ];

  return (
    <section className="min-h-screen bg-gray-50 flex justify-center items-center px-6 py-20">
      {/* OUTER CARD */}
      <div className="relative max-w-7xl w-full bg-white rounded-[32px] px-16 py-20 shadow-xl overflow-hidden">
        
        {/* Dashed Corners */}
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute top-6 left-6 w-40 h-40 border-t-2 border-l-2 border-dashed border-gray-400 opacity-40" />
          <div className="absolute bottom-6 right-6 w-40 h-40 border-b-2 border-r-2 border-dashed border-gray-400 opacity-40" />
        </div>

        {/* Heading */}
        <div className="text-center mb-16 relative z-10">
          <h1 className="text-6xl md:text-7xl font-serif font-light text-black">
            My Guide
          </h1>
          <p className="mt-4 text-lg text-gray-700 max-w-2xl mx-auto">
            Though all paths are important, which one do you have questions about today?
          </p>
        </div>

        {/* Cards + Arrows */}
        <div className="relative flex items-center">
          
          {/* LEFT ARROW */}
          <button
            onClick={() => scroll("left")}
            className="absolute -left-10 z-20 p-3 rounded-full bg-white shadow-md hover:scale-110 transition"
          >
            <ArrowLeft className="text-gray-600" />
          </button>

          {/* SCROLL AREA */}
          <div
            ref={scrollRef}
            className="flex gap-10 overflow-hidden px-2"
          >
            {cards.map((card, index) => (
              <InnerCard key={index} {...card} />
            ))}
          </div>

          {/* RIGHT ARROW */}
          <button
            onClick={() => scroll("right")}
            className="absolute -right-10 z-20 p-3 rounded-full bg-white shadow-md hover:scale-110 transition"
          >
            <ArrowRight className="text-gray-600" />
          </button>
        </div>
      </div>
      
    </section>
  );
}
