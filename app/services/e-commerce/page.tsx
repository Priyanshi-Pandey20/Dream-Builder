"use client";

import {
  Layers,
  ShoppingCart,
  Palette,
  Rocket,
} from "lucide-react";
import { FiArrowRight } from "react-icons/fi";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

export default function EcommercePage() {
  const primaryButtonColor = "#63CFBF";

  const cards = [
    {
    icon: <Layers className="text-4xl text-black mb-4" />,
      title: "Product Strategy & Store Architecture",
      text: `We define your product structure, user flows, catalog architecture,
      pricing models, inventory logic, and category mapping. A scalable blueprint
      ensures your store grows without needing redesigns or backend restructuring.`,
      side: "left",
    },
    {
      icon: <ShoppingCart className="text-4xl text-black mb-4" />,
      title: "High-Performance Store Development",
      text: `Using React, Next.js, and secure backend systems, we build a fast,
      SEO-optimized, mobile-ready e-commerce platform with seamless product pages,
      cart systems, and checkout flows designed for speed and conversion.`,
      side: "right",
    },
    {
     icon: <Palette className="text-4xl text-black mb-4" />,
      title: "Premium UI/UX for Higher Conversions",
      text: `Your e-commerce store is designed with a shopper-first experience —
      clean layouts, intuitive navigation, conversion-driven CTAs, optimized product
      displays, and modern visuals that keep users engaged and buying.`,
      side: "left",
    },
    {icon: <Rocket className="text-4xl text-black mb-4" />,
      title: "Payments, Launch & Growth Optimization",
      text: `We integrate secure payment gateways, test user flows across devices,
      optimize page speed, configure analytics, and ensure your store performs
      flawlessly under real-world traffic. Continuous improvements boost sales and
      long-term growth.`,
      side: "right",
    },
  ];

  return (
    <div className="w-full">

      {/* FULL-WIDTH BACKGROUND */}
      <section className="w-full bg-[#E2F2EE] py-20">
        <div className="max-w-7xl mx-auto bg-white rounded-3xl shadow-xl p-10 md:p-16">

          {/* MAIN HEADING */}
          <h1 className="text-center text-black text-5xl md:text-6xl font-serif font-light mb-6">
            Scalable E-Commerce Development
          </h1>

          {/* SUB-HEADING */}
          <p className="text-center text-lg md:text-xl text-gray-700 font-sans max-w-3xl mx-auto mb-12">
            High-performance, conversion-focused e-commerce stores built with speed,
            security, and scalability — designed to grow with your brand.
          </p>

          {/* HERO SECTION */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

            {/* LEFT SIDE CONTENT */}
            <div>
              <p className="text-xl text-gray-900 mb-6 font-sans">
                We build scalable e-commerce platforms that deliver fast performance,
                seamless shopping experiences, and flawless product management. Every
                flow — browsing, cart, checkout, payments — is crafted for maximum
                conversions.
              </p>

              <p className="text-xl text-gray-900 mb-6 font-sans">
                From intuitive UI/UX to secure backend systems, your store is engineered
                to handle growing traffic, high-volume sales, and real-world scalability
                without compromising user experience.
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
                src="/videos/ecommerce.mp4"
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

      {/* ZIG-ZAG CARD SECTION */}
      <section className="w-full bg-white py-20">
        <h1 className="text-center text-black text-2xl font-serif font-light mb-6 italic">
          Welcome
        </h1>

        <div className="max-w-7xl mx-auto px-4">

          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-serif font-light text-black">
              How We Build Your Scalable E-Commerce Platform
            </h2>
          </div>

          {/* Cards */}
          <div className="flex flex-col gap-12">
            {cards.map((card, idx) => {
              const [ref, inView] = useInView({
                triggerOnce: true,
                threshold: 0.2,
              });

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

      {/* FINAL BIG HEADING SECTION */}
      <section className="w-full bg-white">
        <div className="max-w-8xl mx-auto">

          {/* TOP LINE */}
          <div className="border-t border-black w-full"></div>

          <motion.div
            className="flex flex-col md:flex-row items-center justify-center gap-5 my-10"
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

            {/* FINAL HEADING */}
            <h2 className="text-3xl md:text-5xl font-serif font-light text-black leading-tight text-center">
              Your e-commerce growth journey begins here — <br />
              built for scale, speed, and seamless performance.
            </h2>
          </motion.div>

          {/* BOTTOM LINE */}
          <div className="border-t border-black w-full"></div>

        </div>
      </section>
    </div>
  );
}
