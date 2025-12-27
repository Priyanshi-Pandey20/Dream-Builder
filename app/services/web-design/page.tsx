"use client";

import { 
  FiArrowRight, 
  FiCheckCircle, 
  FiLayers, 
  FiPenTool, 
  FiActivity 
} from "react-icons/fi";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

export default function WebDesignPage() {
  const primaryButtonColor = "#63CFBF";

  const cards = [
    {
      icon: <FiLayers className="text-4xl text-black mb-4" />,
      title: "Strategy & Planning",
      text: `Before anything is designed or developed, a detailed strategic
      foundation is created. This includes identifying your business
      goals, audience expectations, and brand messaging. We map user
      journeys, plan the full content structure, analyze competitors,
      and define the exact direction your website should take.`,
      side: "left",
    },
    {
      icon: <FiCheckCircle className="text-4xl text-black mb-4" />,
      title: "High-Performance Development",
      text: `Using Next.js and React, I build websites that are fast, secure,
      SEO-friendly, and optimized for real-world performance. From
      responsive layouts to optimized assets, every part of your site is
      engineered to load quickly, feel smooth, and deliver a flawless
      experience.`,
      side: "right",
    },
    {
      icon: <FiPenTool className="text-4xl text-black mb-4" />,
      title: "Creative UI/Visual Design",
      text: `Every section of your website is thoughtfully designed to feel
      premium, modern, and easy to navigate. This includes crafting
      color palettes, spacing systems, typography scales, and reusable
      components that reflect your brand identity. We focus on clean
      layouts, intuitive interactions, and pixel-perfect visuals that
      improve user experience and increase engagement.`,
      side: "left",
    },
    {
      icon: <FiActivity className="text-4xl text-black mb-4" />,
      title: "Launch, Testing & Optimization",
      text: `Your website goes through strict quality checks across all devices
      and browsers to ensure smooth performance everywhere. We test
      speed, accessibility, responsiveness, animations, and interactive
      components to guarantee flawless usability. After launch, SEO
      enhancements, analytics setup, and continuous performance
      optimization are applied so your site loads fast.`,
      side: "right",
    },
  ];

  return (
    <div className="w-full">
      {/* FULL-WIDTH SOFT BACKGROUND LIKE THE SAMPLE SITE */}
      <section className="w-full bg-[#E2F2EE] py-20">
        <div className="max-w-7xl mx-auto bg-white rounded-3xl shadow-xl p-10 md:p-16">
          {/* CENTER HEADING */}
          <h1 className="text-center text-black text-5xl md:text-6xl font-serif font-light mb-6">
            Bespoke Web Design
          </h1>

          <p className="text-center text-lg md:text-xl text-gray-700 font-sans max-w-3xl mx-auto mb-12">
            Modern, fast, beautifully crafted websites built uniquely for your
            brand — no templates, no pre-made components, only completely custom
            experiences.
          </p>

          {/* HERO CARD */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            {/* LEFT CONTENT */}
            <div>
              <p className="text-xl text-gray-900 mb-6 font-sans">
                We design custom, user-focused websites tailored to your brand’s
                personality. Every detail — spacing, typography, color,
                interaction — is crafted with purpose, ensuring a visually
                refined and intuitive digital experience.
              </p>

              <p className="text-xl text-gray-900 mb-6 font-sans">
                With modern UI principles and thoughtful layouts, your website
                not only looks premium but also performs efficiently, drives
                conversions, and reflects your brand identity beautifully.
              </p>

              {/* BUTTON */}
              <button
                className="
                  group flex items-center text-black font-sans text-base font-medium 
                  py-2 px-4 rounded-full shadow-[4px_4px_0px_#000] transition-all duration-200
                  hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none
                "
                style={{ backgroundColor: primaryButtonColor }}
              >
                <span className="transition-transform duration-200 group-hover:translate-x-[2px] group-hover:translate-y-[2px]">
                  Schedule Meeting
                </span>
                <FiArrowRight className="ml-2 h-5 w-5 transition-transform duration-200 group-hover:translate-x-2" />
              </button>
            </div>

            {/* RIGHT VIDEO */}
            <div className="w-full h-full rounded-2xl overflow-hidden">
              <video
                src="/videos/webspokeheroimg.mp4"
                className="w-full h-full object-contain"
                autoPlay
                loop
                muted
                playsInline
              />
            </div>
          </div>
        </div>
      </section>

      {/* ZIG-ZAG BESPOKE SECTION */}
      <section className="w-full bg-white py-20">
        <h1 className="text-center text-black text-2xl font-serif font-light mb-6 italic">
          Welcome
        </h1>
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-serif font-light text-black">
              How We Craft Your Bespoke Website
            </h2>
          </div>

          {/* Cards */}
          <div className="flex flex-col gap-12">
            {cards.map((card, idx) => {
              const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.2 });

              return (
                <motion.div
                  key={idx}
                  ref={ref}
                  initial={{ x: card.side === "left" ? -100 : 100, opacity: 0 }}
                  animate={inView ? { x: 0, opacity: 1 } : {}}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                  className={`bg-[#E8F6F8] h-[350px] rounded-xl p-8 shadow-md w-full md:w-[45%] ${
                    card.side === "right" ? "self-end" : ""
                  }`}
                >
                  <div>{card.icon}</div>
                  <h2 className="text-2xl font-serif font-light mb-3 text-black">
                    {card.title}
                  </h2>
                  <p className="text-gray-900 font-sans text-md leading-relaxed">
                    {card.text}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* AFTER 4-CARD SECTION — BIG BESPOKE HEADING */}
      <section className="w-full bg-white">
        <div className="max-w-8xl mx-auto ">
          {/* TOP LINE */}
          <div className="border-t border-black w-full"></div>

       <motion.div
  className="flex flex-col md:flex-row items-center justify-center gap-5"
  initial={{ y: 50, opacity: 0 }}
  whileInView={{ y: 0, opacity: 1 }}
  transition={{ duration: 0.8, ease: "easeOut" }}
  viewport={{ once: true }}
>
  {/* POINTING HAND IMAGE */}
  <motion.img
    src="/images/pointing.png"
    alt="pointing hand"
    className="w-60 h-60 object-contain"
    animate={{ x: [0, 10, -10, 0] }} 
    transition={{
      duration: 2, 
      repeat: Infinity,
      repeatType: "loop",
      ease: "easeInOut",
    }}
  />


  <h2 className="text-3xl md:text-5xl font-serif font-light text-black leading-tight text-center">
    Your custom website journey begins here- <br />
    designed with precision, creativity.
  </h2>
</motion.div>

          <div className="border-t border-black w-full"></div>
        </div>
      </section>
    </div>
  );
}
