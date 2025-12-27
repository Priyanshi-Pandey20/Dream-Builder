"use client";
import React from "react";

const clientLogos = [
  { logo: "/logos/aol.svg" },
  { logo: "/logos/arp.svg" },
  { logo: "/logos/bankingrates.png" },
  
  { logo: "/logos/msn.png" },
  { logo: "/logos/newsBreak.png" },
  { logo: "/logos/yahoofinance.svg" },
  { logo: "/logos/motorola.png" },
 

  // Repeat for smooth infinite scroll
  { logo: "/logos/aol.svg" },
  { logo: "/logos/arp.svg" },
  { logo: "/logos/bankingrates.png" },

  { logo: "/logos/msn.png" },
  { logo: "/logos/newsBreak.png" },
  { logo: "/logos/yahoofinance.svg" },
  { logo: "/logos/motorola.png" },
 
];

export default function ClientLogoScroller() {
  return (
    <div className="py-8 bg-white border-t border-b  relative" id="clients">
      
      {/* Heading */}
      <div className="max-w-7xl mx-auto px-4 text-center mb-6">
        <h2 className="text-[20px] font-serif font-light text-black">
          <i>Trusted by Innovators</i>
        </h2>
      </div>

      {/* Scroller container */}
      <div className="logo-scroller overflow-hidden relative w-full">
        <div className="flex whitespace-nowrap gap-6 animate-scroll w-max ">
          {clientLogos.map((client, index) => (
            <div
              key={index}
              className="inline-flex items-center justify-center min-w-[90px] px-4 py-2 hover:scale-105 transition duration-300"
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
