"use client";
import React from "react";
import { FiArrowRight } from "react-icons/fi";
import { FaLightbulb, FaBook, FaChartLine, FaUsers } from "react-icons/fa";

export default function GuidanceSection() {
  return (
    <section className="py-20 bg-[#E9F8F5]/80 overflow-x-hidden">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-3 gap-10">
        <div className="text-left">
          <h1 className="text-4xl md:text-6xl lg:text-[50px] font-serif font-light text-black leading-tight mb-6">
            It’s ok to pause
            <br />
            and find clarity.
          </h1>

          <p className="mt-0 text-xl text-gray-900 leading-relaxed ml-1">
            Instead of rushing decisions, you deserve a plan that guides your
            journey. Clear, simple, and built for where you want to go — not
            where others expect you to be.
          </p>
        </div>

        {/* RIGHT SIDE CARDS */}
        <div className="lg:col-span-2 grid md:grid-cols-2 gap-8">
          {/* CARD 1 */}
          <div className="bg-white p-8 rounded-3xl border transition group">
            <FaLightbulb className="text-2xl mb-4 text-black" />
            <h2 className="text-xl font-serif font-light text-black mb-4">
              Idea Planning
            </h2>
            <p className="text-gray-900 leading-relaxed">
              Idea Planning helps you turn scattered thoughts into structured,
              meaningful concepts. It shapes the purpose, defines boundaries,
              identifies the problem, and reveals the real value behind your
              idea — guiding you toward a clearer direction.
            </p>

            <div className="mt-4 flex items-center text-black font-medium">
              <FiArrowRight className="ml-2 transition-transform duration-300 group-hover:translate-x-2" />
            </div>
          </div>

          {/* CARD 2 */}
          <div className="bg-white p-8 rounded-3xl border transition group">
            <FaBook className="text-2xl mb-4 text-black" />
            <h2 className="text-xl font-serif font-light text-black mb-4">
              Knowledge Building
            </h2>
            <p className="text-gray-900 leading-relaxed">
              Knowledge Building gives you the right information at the right
              time through a guided learning path. Each topic is simplified with
              context, relevance, and examples — so learning becomes purposeful,
              not overwhelming.
            </p>

            <div className="mt-4 flex items-center text-black font-medium">
              <FiArrowRight className="ml-2 transition-transform duration-300 group-hover:translate-x-2" />
            </div>
          </div>

          {/* CARD 3 */}
          <div className="bg-white p-8 rounded-3xl border transition group">
            <FaChartLine className="text-2xl mb-4 text-black" />
            <h2 className="text-xl font-serif font-light text-black mb-4">
              Growth Strategy
            </h2>
            <p className="text-gray-900 leading-relaxed">
              Growth Strategy lays out how your idea evolves over time — phases,
              timelines, strengths, opportunities, and scalable directions. It
              helps you make informed decisions that support sustainable
              long-term success.
            </p>

            <div className="mt-4 flex items-center text-black font-medium">
              <FiArrowRight className="ml-2 transition-transform duration-300 group-hover:translate-x-2" />
            </div>
          </div>

          {/* CARD 4 */}
          <div className="bg-white p-8 rounded-3xl border transition group">
            <FaUsers className="text-2xl mb-4 text-black" />
            <h2 className="text-xl font-serif font-light text-black mb-4">
              Personal Guidance
            </h2>
            <p className="text-gray-900 leading-relaxed">
              Personal Guidance adapts entirely to you — your pace, strengths,
              gaps, and goals. You receive actionable advice, next steps, and
              tailored support to stay aligned with your bigger purpose while
              improving your decision-making.
            </p>

            <div className="mt-4 flex items-center text-black font-medium">
              <FiArrowRight className="ml-2 transition-transform duration-300 group-hover:translate-x-2" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
