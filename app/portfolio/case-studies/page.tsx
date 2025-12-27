"use client";

import React from "react";
import Image from "next/image";

const HeroVideo: React.FC = () => {
  return (
    <>
      {/* HERO SECTION */}
      <div className="relative w-full h-[120vh] overflow-hidden">
        <video
          src="/videos/portfolio3.mp4"
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover"
        />

        <div className="absolute top-20 left-1/2 -translate-x-1/2 text-center text-black">
          <h1 className="text-3xl md:text-5xl font-serif">
            50+ Projects Delivered Across Multiple Industries
          </h1>
          <p className="mt-10 text-sm md:text-lg font-sans">
            Innovative solutions crafted for every client’s unique challenge
          </p>
        </div>
      </div>

      {/* CASE STUDIES */}
      <section className="w-full bg-[#FAF9F6] px-6 md:px-20 py-32">
        <div className="max-w-6xl mx-auto">
          <p className="uppercase tracking-widest text-5xl font-serif font-light text-black mb-12 text-center">
            Case Studies
          </p>

          <div className="bg-white p-6 md:p-10 shadow-[0_25px_80px_rgba(0,0,0,0.18)]">
            <div className="overflow-hidden">
              <video
                src="/videos/abouthero.mp4"
                autoPlay
                loop
                muted
                playsInline
                className="w-full max-w-6xl mx-auto h-auto"
              />
            </div>

            <div className="mt-10 text-center">
              <h2 className="text-3xl md:text-5xl text-black font-serif mb-10">
                Decisions Backed by Strategy
              </h2>

              <p className="max-w-3xl mx-auto text-xl font-sans text-gray-900 leading-relaxed">
                A visual snapshot of how research, design, and execution align to
                solve real business challenges with clarity and measurable impact.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CLIENT RELATIONS */}
      <section className="w-full bg-[#FAF9F6] px-6 md:px-20 py-32">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-center text-5xl md:text-6xl font-serif font-light text-black mb-6">
            Client Relations
          </h2>

          <p className="text-center max-w-2xl mx-auto text-gray-700 mb-20">
            Always here to help with a smile. The perfect complement to your
            journey.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-24">
            {[
              {
                name: "Julia Barnes",
                role: "Manager of Client Services",
                image: "/images/card1.webp",
              },
              {
                name: "Jessica Williamson",
                role: "Manager of Agent Services",
                image: "/images/card2.1.webp",
              },
            ].map((member, i) => (
              <div key={i} className="flex flex-col items-center text-center">
                <div className="w-full max-w-[340px] rounded-2xl overflow-hidden bg-white shadow-[0_30px_90px_rgba(0,0,0,0.18)] transition-transform duration-500 hover:-translate-y-3">
                  <div className="relative w-full h-[420px]">
                    <Image
                      src={member.image}
                      alt={member.name}
                      fill
                      className="object-cover transition-transform duration-700 hover:scale-105"
                    />
                  </div>
                </div>

                <h3 className="mt-8 text-2xl font-serif text-black">
                  {member.name}
                </h3>
                <p className="mt-1 text-sm tracking-wide text-gray-700">
                  {member.role}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* STORIES */}
      <section className="w-full bg-[#F5F5F5] px-6 md:px-20 py-25">
        <div className="max-w-6xl mx-auto">
          <p className=" tracking-widest text-6xl font-serif font-light text-black mb-15 text-center">
            Our Stories
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-24">
            {[
              {
                title: "Innovative Design",
                desc: "Redesigning experiences to boost engagement and clarity.",
                image: "/images/story1.webp",
              },
              {
                title: "Data-Driven Decisions",
                desc: "Leveraging insights to unlock scalable growth.",
                image: "/images/story2.webp",
              },
              {
                title: "Creative Campaigns",
                desc: "Building meaningful connections across platforms.",
                image: "/images/story3.webp",
              },
              {
                title: "Product Strategy",
                desc: "Aligning vision with execution for impact.",
                image: "/images/story4.webp",
              },
              {
                title: "Brand Evolution",
                desc: "Reimagining brands for modern audiences.",
                image: "/images/story5.webp",
              },
              {
                title: "Global Reach",
                desc: "Expanding presence through smart storytelling.",
                image: "/images/story6.webp",
              },
            ].map((story, i) => (
              <div key={i} className="flex flex-col items-center text-center">
                <div className="w-full max-w-[340px] rounded-2xl overflow-hidden bg-white shadow-[0_30px_90px_rgba(0,0,0,0.18)] transition-transform duration-500 hover:-translate-y-3">
                  <div className="relative w-full h-[420px]">
                    <Image
                      src={story.image}
                      alt={story.title}
                      fill
                      className="object-cover transition-transform duration-700 hover:scale-105"
                    />
                  </div>
                </div>

                <h3 className="mt-8 text-2xl font-serif text-black">
                  {story.title}
                </h3>
                <p className="mt-2 text-sm tracking-wide text-gray-700 max-w-xs">
                  {story.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default HeroVideo;
