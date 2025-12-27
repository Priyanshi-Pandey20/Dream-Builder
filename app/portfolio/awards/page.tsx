"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  FiAward,
  FiStar,
  FiTrendingUp,
  FiGlobe,
  FiUsers,
  FiZap,
  FiShield,
} from "react-icons/fi";

const awards = [
  {
    title: "Best Startup 2024",
    organization: "Global Startup Awards",
    year: "2024",
    icon: FiAward,
    points: [
      "Exceptional growth trajectory",
      "Disruptive innovation",
      "Community-driven impact",
    ],
  },
  {
    title: "Innovation Excellence",
    organization: "Tech Innovators",
    year: "2023",
    icon: FiTrendingUp,
    points: [
      "Engineering-first solutions",
      "Future-ready technology",
      "Industry-wide recognition",
    ],
  },
  {
    title: "Design Leadership",
    organization: "UX Design Awards",
    year: "2023",
    icon: FiStar,
    points: [
      "User-centric design systems",
      "Elegant interfaces",
      "High usability benchmarks",
    ],
  },
  {
    title: "Global Product Launch",
    organization: "International Tech Forum",
    year: "2023",
    icon: FiGlobe,
    points: [
      "Successfully launched across 10+ regions",
      "Localized UX & performance optimization",
      "Strong global adoption",
    ],
  },
  {
    title: "Trusted by Industry Leaders",
    organization: "Enterprise Partnerships",
    year: "2022",
    icon: FiUsers,
    points: [
      "Long-term enterprise collaborations",
      "High client retention",
      "Strategic product alignment",
    ],
  },
  {
    title: "High-Performance Systems",
    organization: "Engineering Excellence",
    year: "2022",
    icon: FiZap,
    points: [
      "Optimized performance at scale",
      "Low-latency architecture",
      "Production-grade reliability",
    ],
  },
  {
    title: "Security & Compliance Excellence",
    organization: "Independent Audits",
    year: "2021",
    icon: FiShield,
    points: [
      "Secure-by-design approach",
      "Compliance with modern standards",
      "Proactive risk management",
    ],
  },
];

export default function AwardsPage() {
  return (
    <main className=" overflow-hidden">
      {/* HERO VIDEO */}
      <section className="relative w-full h-[60vh] lg:h-[130vh] overflow-hidden">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover object-center"
          src="/videos/awardhero.mp4"
        />

        {/* LEFT ALIGNED HEADING */}
        <div className="absolute inset-0 flex items-center">
          <div className="px-6 lg:px-24">
            <h1 className="text-6xl lg:text-6xl font-serif text-black leading-tight">
              Awards <br /> & Recognition
            </h1>
          </div>
        </div>
      </section>

      {/* AWARDS LIST */}
      <section className="py-24 px-6 lg:px-24 bg-[#FBF6EE]">
        <h2 className="text-5xl font-serif text-black text-center mb-16">
          Our Achievements
        </h2>

        <div className="flex flex-col gap-14 max-w-5xl mx-auto">
          {awards.map((award, index) => {
            const Icon = award.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="flex gap-8 items-start"
              >
                {/* ICON */}
                <div className="flex-shrink-0 w-14 h-14 rounded-full border border-black flex items-center justify-center">
                  <Icon className="w-6 h-6 text-black" />
                </div>

                {/* TEXT */}
                <div className="flex-1">
                  <h3 className="flex items-center gap-4 text-3xl font-serif text-black mb-2">
                    {award.title}
                    <span className="flex-1 font-serif h-px bg-black/70" />
                  </h3>

                  <p className="text-sm text-gray-700 mb-3">
                    {award.organization} • {award.year}
                  </p>

                  <ul className="list-disc list-inside space-y-1 text-gray-900 font-sans text-sm">
                    {award.points.map((point, i) => (
                      <li key={i}>{point}</li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>
      {/* FINAL CTA SECTION */}
      <section className="bg-[#FBF6EE] py-14 px-6 lg:px-24 justify-center">
        <div className="max-w-6xl mx-auto justify-center ml-35 mr-20">
          <div
            className="
        flex flex-col lg:flex-row
        items-start
        gap-14
        bg-white
        border border-black/10
        rounded-3xl
        px-10 py-10
      "
          >
            {/* LEFT CONTENT */}
            <div className="max-w-md pt-2">
              <h2 className="font-serif text-4xl lg:text-5xl text-black leading-tight mb-4">
                Recognition is earned,
                <br />
                not claimed.
              </h2>

              <p className="text-black/80 font-sans text-base mb-6">
                Every award reflects intentional thinking, disciplined
                execution, and long-term vision — not shortcuts.
              </p>

              <button
                className="
            inline-flex items-center gap-3
            border border-black
            px-7 py-3.5
            rounded-full
            font-sans
            text-black
            bg-[#63CFBF]
            transition-all duration-200 ease-out
            hover:-translate-y-[2px]
            hover:bg-[#57BFAF]
            active:translate-y-[1px]
            active:scale-[0.97]
          "
              >
                Work with Dreamer-Builder
              </button>
            </div>

            {/* RIGHT IMAGE — UNCHANGED SIZE */}
            <div className="shrink-0">
              <img
                src="/images/awardcard1.png"
                alt="Award"
                className="w-[280px] h-auto rounded-[32px]"
              />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
