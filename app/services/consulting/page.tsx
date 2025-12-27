"use client";

import { FiPenTool, FiUsers, FiLayout, FiTrendingUp, FiArrowRight } from "react-icons/fi";
import DesignCard from "@/components/ui/DesignCard";
import { designExperiences } from "@/data/designExperiences";

export default function UIUXConsultingPage() {
  const primaryButtonColor = "#63CFBF";
  const customShadow = "4px 4px 0px 0px rgba(0, 0, 0, 1)";

  return (
    <section className="relative w-full bg-white py-12">
      <div className="max-w-7xl mx-auto px-10 relative z-20">
        {/* HEADING */}
        <h1 className="text-center text-black text-5xl md:text-6xl font-serif font-light mb-12">
          UI/UX Consulting
        </h1>

        {/* INTRO CARD */}
        <div className="bg-white rounded-3xl shadow-2xl p-12 mb-24">
          <h2 className="text-center text-4xl md:text-5xl font-serif font-light text-black mb-10">
            Beautiful Interfaces. Better Experiences.
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div className="space-y-6 px-4 md:px-0">
              <p className="text-xl font-sans text-gray-900 leading-relaxed">
                Great design goes beyond aesthetics — it builds trust, tells a story, and guides users effortlessly. Our UI/UX consulting focuses on creating digital experiences that feel natural, intuitive, and emotionally engaging.
              </p>
              <p className="text-xl font-sans text-gray-900 leading-relaxed">
                Our goal is simple: to blend beauty with functionality — creating experiences that convert, retain, and make users fall in love with your brand.
              </p>
            </div>
            <div className="px-4 md:px-0">
              <video
                src="/videos/uiphone.mp4"
                loop
                muted
                autoPlay
                playsInline
                className="w-full h-auto rounded-2xl shadow-lg"
              />
            </div>
          </div>
        </div>

        {/* SERVICES */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-32">
          <div className="bg-[#fdecef] p-10 rounded-3xl shadow-xl">
            <FiUsers className="text-4xl mb-5 text-black" />
            <h3 className="text-2xl font-serif font-light mb-4 text-black">User Research</h3>
            <p className="text-gray-900 font-sans">Understand your users deeply.</p>
          </div>
          <div className="bg-[#fdecef] p-10 rounded-3xl shadow-xl">
            <FiPenTool className="text-4xl mb-5 text-black" />
            <h3 className="text-2xl font-serif font-light mb-4 text-black">UI Design</h3>
            <p className="text-gray-900 font-sans">Modern, clean interface systems.</p>
          </div>
          <div className="bg-[#fdecef] p-10 rounded-3xl shadow-xl">
            <FiLayout className="text-4xl mb-5 text-black" />
            <h3 className="text-2xl font-serif font-light mb-4 text-black">UX Strategy</h3>
            <p className="text-gray-900 font-sans">Smooth user journeys.</p>
          </div>
          <div className="bg-[#fdecef] p-10 rounded-3xl shadow-xl">
            <FiTrendingUp className="text-4xl mb-5 text-black" />
            <h3 className="text-2xl font-serif font-light mb-4 text-black">Optimization</h3>
            <p className="text-gray-900 font-sans">Higher engagement results.</p>
          </div>
        </div>

        {/* DESIGN GALLERY */}
        <section>
          <h2 className="text-center text-6xl font-serif font-light text-black mb-16">
            Explore Design Experiences
          </h2>
          <div className="flex gap-10 overflow-x-auto snap-x snap-mandatory pb-10 scrollbar-hide">
            {designExperiences.map((item, index) => (
              <DesignCard key={index} {...item} videoSrc="/videos/uiphone.mp4" />
            ))}
          </div>
        </section>

      </div>
    </section>
  );
}
