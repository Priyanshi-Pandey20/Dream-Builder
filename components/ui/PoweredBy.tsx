"use client";
import React from "react";

const clientLogos = [
 
  { logo: "/images/allianz.png" },
  { logo: "/images/annexus.png" },
  { logo: "/images/athene.png" },
  { logo: "/images/corebridge.png" },
  { logo: "/images/fidelity.png" },
  { logo: "/images/nationwide.png" },
  { logo: "/images/north-america.png" },
 

   
  { logo: "/images/allianz.png" },
  { logo: "/images/annexus.png" },
  { logo: "/images/athene.png" },
  { logo: "/images/corebridge.png" },
  { logo: "/images/fidelity.png" },
  { logo: "/images/nationwide.png" },
  { logo: "/images/north-america.png" },
 
];

export default function PoweredByLogoScroller() {
  return (
    <div className="py-8 bg-white border-t border-b  relative" id="clients">
      
      {/* Heading */}
      <div className="max-w-7xl mx-auto px-4 text-center mb-6">
        <h2 className="text-[20px] font-serif font-light text-black">
          <i>Powered By</i>
        </h2>
      </div>

      {/* Scroller container */}
      <div className="logo-scroller overflow-hidden relative">
        <div className="flex whitespace-nowrap gap-6 animate-scroll">
          {clientLogos.map((client, index) => (
            <div
              key={index}
              className="inline-flex items-center justify-center min-w-[120px] px-4 py-2 hover:scale-105 transition duration-300"
            >
              <img
                src={client.logo}
                alt="Client logo"
                className="h-[25px] w-auto object-contain"
              />
            </div>
          ))}
        </div>

        {/* Fade Left */}
        <div className="fade-left absolute top-0 left-0 h-full w-24 pointer-events-none"></div>

        {/* Fade Right */}
        <div className="fade-right absolute top-0 right-0 h-full w-24 pointer-events-none"></div>
      </div>
    </div>
  );
}
