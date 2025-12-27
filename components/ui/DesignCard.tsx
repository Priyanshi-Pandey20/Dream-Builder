"use client";

import { useState } from "react";
import { FiArrowRight } from "react-icons/fi";

interface DesignCardProps {
  title: string;
  image: string;
  desc: string;
  videoSrc: string; // video path
}

export default function DesignCard({ title, image, desc, videoSrc }: DesignCardProps) {
  const [isVideoOpen, setIsVideoOpen] = useState(false);

  const openVideo = () => setIsVideoOpen(true);
  const closeVideo = () => setIsVideoOpen(false);

  return (
    <>
      {/* Card */}
      <div className="w-full md:w-[450px] rounded-[2.5rem] overflow-hidden flex-shrink-0 relative group cursor-pointer
                      transform transition-transform duration-300 hover:scale-105 hover:-translate-y-3">

        {/* Image */}
        <img
          src={image}
          alt={title}
          className="w-full h-[500px] object-cover"
        />

        {/* Overlay */}
        <div className="absolute bottom-0 left-0 right-0 bg-black/50 p-5 flex flex-col justify-end h-full
                        opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <h3 className="text-3xl font-serif font-light text-white mb-2">{title}</h3>
          <p className="text-white text-lg mb-4">{desc}</p>

          {/* Explore Button */}
          <button
            onClick={openVideo}
            className="bg-[#63CFBF] font-sans font-bold text-black px-6 py-2 rounded-full w-max shadow-md
                       transition-transform duration-150 hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-sm flex items-center"
          >
            Explore this style <FiArrowRight className="ml-2 h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Video Modal */}
      {isVideoOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm"
        >
          <div className="relative w-full max-w-4xl mx-4">
            <video
              src={videoSrc}
              controls
              autoPlay
              muted
              playsInline
              className="w-full rounded-3xl"
            />
            {/* Close Button */}
            <button
              onClick={closeVideo}
              className="absolute top-3 right-3 text-black text-3xl font-bold"
            >
              ×
            </button>
          </div>
        </div>
      )}
    </>
  );
}
