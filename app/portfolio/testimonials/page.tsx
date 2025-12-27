"use client";

import { motion } from "framer-motion";
import { FiGlobe, FiBox, FiCpu, FiShoppingCart, FiZap, FiMail } from "react-icons/fi";

const heroTestimonials = [
  {
    name: "Startup Founder",
    role: "Founder",
    quote:
      "Dreamer-Builder turned uncertainty into structure. The outcome felt intentional, not accidental.",
  },
  {
    name: "Product Manager",
    role: "Product Lead",
    quote:
      "Every decision balanced clarity, design, and engineering with remarkable precision.",
  },
  {
    name: "Tech Collaborator",
    role: "Engineer",
    quote:
      "Clean thinking, clean execution. Collaboration felt natural and focused.",
  },
];

const moreTestimonials = [
  {
    name: "Designer",
    role: "UI/UX Lead",
    quote:
      "Collaborating with Dreamer-Builder was seamless and highly productive.",
    avatar: "/images/profile1.png",
  },
  {
    name: "Entrepreneur",
    role: "Founder",
    quote:
      "Ideas turned into reality faster than expected. Highly recommend.",
    avatar: "/images/profile2.png",
  },
  {
    name: "Developer",
    role: "Full Stack",
    quote:
      "The process was smooth and well-structured. Learned a lot from the experience.",
    avatar: "/images/profile3.png",
  },
  {
    name: "Marketing Lead",
    role: "Growth",
    quote:
      "The attention to detail in every step made the results outstanding.",
    avatar: "/images/profile4.png",
  },
  {
    name: "Product Designer",
    role: "Creative Lead",
    quote:
      "The team’s vision translated perfectly into a seamless user experience.",
    avatar: "/images/profile5.png",
  },
  {
    name: "Tech Investor",
    role: "Venture Partner",
    quote:
      "I was impressed by the structured approach and clear communication.",
    avatar: "/images/profile6.png",
  },
  {
    name: "Content Strategist",
    role: "Marketing",
    quote:
      "Every idea was implemented thoughtfully, resulting in exceptional outcomes.",
    avatar: "/images/profile7.png",
  },
  {
    name: "Engineer",
    role: "Software Lead",
    quote:
      "The collaboration felt natural and the results exceeded expectations.",
    avatar: "/images/profile8.png",
  },
];

// Feather icons for clients
const clients = [
  { name: "Google", icon: FiGlobe },
  { name: "Microsoft", icon: FiBox },
  { name: "Apple", icon: FiCpu },
  { name: "Amazon", icon: FiShoppingCart },
  { name: "Tesla", icon: FiZap },
  { name: "Meta", icon: FiMail },
];

export default function TestimonialPage() {
  const baseBgColor = "rgb(255, 250, 245)";

  return (
    <main className="bg-black overflow-hidden">
      {/* HERO VIDEO */}
      <section className="relative w-full h-[100vh] lg:h-[150vh] mx-auto">
        <div className="absolute inset-0 z-0">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover object-center"
            src="/videos/testimonalhero.mp4"
          >
            Your browser does not support the video tag.
          </video>

          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `linear-gradient(to bottom, transparent 60%, ${baseBgColor}AA 100%)`,
            }}
          />
        </div>

        {/* HERO CONTENT */}
        <div className="absolute inset-0 z-10 flex px-6 lg:px-24 pt-10 lg:pt-20">
          <div className="flex-1" />

          <div className="flex-1 flex flex-col justify-between items-end pt-20 lg:pt-42">
            {/* Hero Cards */}
            <div className="space-y-8 w-full max-w-sm -mr-6">
              {heroTestimonials.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="rounded-2xl p-4 bg-white text-black border border-gray-600 shadow-lg"
                >
                  <p className="text-base font-sans leading-relaxed mb-3">
                    “{item.quote}”
                  </p>

                  <div className="text-sm">
                    <p className="font-medium font-sans text-sm mb-1">
                      {item.name}
                    </p>
                    <p className="uppercase tracking-wide font-serif text-black text-xs">
                      {item.role}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Bottom heading */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="font-serif text-6xl text-black mb-12 mt-5"
            >
              Built with intention.
            </motion.h1>
          </div>
        </div>
      </section>

      {/* MORE TESTIMONIALS SECTION */}
      <section className="bg-[#FBF6EE] py-24 px-6 lg:px-24">
        <h2 className="text-6xl font-serif text-black text-center mb-16">
          What Others Say
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {moreTestimonials.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white p-6 rounded-xl shadow-md flex flex-col items-center text-center"
            >
              <img
                src={item.avatar}
                alt={item.name}
                className="w-38 h-38 rounded-full mb-4 object-cover"
              />
              <p className="text-sm mb-4 italic text-black font-sans">
                “{item.quote}”
              </p>
              <p className="font-medium font-serif text-black">{item.name}</p>
              <p className="text-xs text-gray-700 font-sans uppercase">{item.role}</p>
            </motion.div>
          ))}
        </div>
      </section>



    </main>
  );
}
