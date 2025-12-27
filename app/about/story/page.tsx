"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { FiFlag, FiGlobe, FiUsers, FiCpu } from "react-icons/fi";
import { FiArrowRight } from "react-icons/fi";

export default function OurStoryPage() {
  const milestones = [
    {
      year: "2018",
      title: "Founded",
      desc: "Dreamer-Builder started with a vision to empower businesses online.",
      media: "/images/founded.jpg",
      type: "image",
      icon: <FiFlag size={24} color="white" />,
    },
    {
      year: "2019",
      title: "First 50 Clients",
      desc: "We helped startups launch and scale their digital presence.",
      media: "/videos/clients.mp4",
      type: "video",
      icon: <FiUsers size={24} color="white" />,
    },
    {
      year: "2021",
      title: "Global Expansion",
      desc: "We expanded our services internationally.",
      media: "/images/global.jpg",
      type: "image",
      icon: <FiGlobe size={24} color="white" />,
    },
    {
      year: "2023",
      title: "Innovation Hub",
      desc: "Opened a new innovation center to experiment with cutting-edge tech.",
      media: "/videos/innovation.mp4",
      type: "video",
      icon: <FiCpu size={24} color="white" />,
    },
  ];

  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <section className="relative w-full min-h-screen bg-white overflow-x-hidden">
      <div className="max-w-6xl mx-auto py-16 px-6">
        {/* ================= HEADING ================= */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-5xl md:text-6xl font-serif font-light text-center mb-12 text-black"
        >
          Our Story & Vision
        </motion.h1>

        {/* ================= INTRO / MISSION ================= */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-16 items-center">
          <div>
            <h2 className="text-4xl font-serif font-medium mb-4 text-black">
              Our Mission
            </h2>
            <p className="text-gray-900 font-sans text-lg mb-6">
              Dreamer-Builder was founded to create innovative web solutions
              that empower businesses to grow online.
            </p>
            <h2 className="text-4xl font-serif font-medium mb-4 text-black">
              Our Vision
            </h2>
            <p className="text-gray-900 font-sans text-lg">
              To be a global leader in delivering exceptional digital
              experiences, fostering creativity, and inspiring growth for all
              our clients.
            </p>
          </div>

          {/* Video */}
          <div>
            <video
              src="/videos/our-mission.mp4"
              autoPlay
              loop
              muted
              playsInline
              className="w-full h-auto  object-cover"
            />
          </div>
        </div>

        {/* ================= UNIQUE FEATURES ================= */}
        <section className="mb-20 relative">
          <h2 className="text-4xl md:text-5xl font-serif font-light text-center mb-12 text-black">
            Our Project Resources
          </h2>
          <div className="flex gap-6 px-4 py-6 overflow-x-auto no-scrollbar">
            {[
              {
                title: "Design Guidelines",
                media: "/images/1.pdf",
                type: "pdf",
              },
              {
                title: "Project Proposal",
                media: "/images/3.pdf",
                type: "pdf",
              },
              {
                title: "Client Case Study",
                media: "/images/2.pdf",
                type: "pdf",
              },
              {
                title: "Feature Documentation",
                media: "/images/4.pdf",
                type: "pdf",
              },
            ].map((feature, idx) => (
              <motion.div
                key={idx}
                className="min-w-[250px] bg-white rounded-2xl shadow-2xl cursor-pointer transform transition-all duration-300 hover:scale-105 hover:rotate-1"
                style={{ rotate: `${(idx - 1) * 2}deg` }}
                whileHover={{ scale: 1.08, rotate: 0 }}
              >
                <div className="w-full h-48 overflow-hidden rounded-t-2xl mb-4">
                  {feature.type === "pdf" ? (
                    <object
                      data={feature.media}
                      type="application/pdf"
                      className="w-full h-full object-cover"
                    >
                      <p className="text-center text-gray-700 mt-4">
                        PDF cannot be displayed. <br />
                        <a
                          href={feature.media}
                          target="_blank"
                          className="text-pink-500 underline"
                        >
                          Download PDF
                        </a>
                      </p>
                    </object>
                  ) : feature.type === "image" ? (
                    <img
                      src={feature.media}
                      alt={feature.title}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <video
                      src={feature.media}
                      autoPlay
                      loop
                      muted
                      playsInline
                      className="w-full h-full object-cover"
                    />
                  )}
                </div>

                <h3 className="text-2xl font-serif font-medium mb-2 text-black text-center">
                  {feature.title}
                </h3>
              </motion.div>
            ))}
          </div>
        </section>

        {/* ================= TIMELINE ================= */}
        <div className="relative border-l-2 border-gray-300 ml-4 md:ml-16 mb-20">
          {milestones.map((m, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: idx % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              whileHover={{ scale: 1.05, zIndex: 10 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.2 }}
              onMouseEnter={() => setHovered(idx)}
              onMouseLeave={() => setHovered(null)}
              className={`mb-16 relative font-sans flex flex-col md:flex-row md:items-center cursor-pointer ${
                idx % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
              }`}
            >
              {/* Icon Circle */}
              <motion.div
                className="flex-shrink-0 w-12 h-12 bg-black rounded-full flex items-center justify-center absolute -left-8 md:-left-8 md:top-1"
                animate={{
                  scale: hovered === idx ? 1.5 : 1,
                  rotate: hovered === idx ? 15 : 0,
                }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                {m.icon}
              </motion.div>

              {/* Content Card */}
              <motion.div
                className="md:w-2/3 bg-white p-6 md:p-8 rounded-2xl shadow-xl md:mx-6 transition-all duration-300 relative z-0"
                animate={{
                  scale: hovered === idx ? 1.05 : 1,
                  backgroundColor: hovered === idx ? "#ffe4e6" : "#ffffff",
                  zIndex: hovered === idx ? 20 : 0,
                }}
              >
                <h3 className="text-2xl font-serif font-medium mb-2 text-black">
                  {m.title}
                </h3>
                <p className="text-gray-700">{m.desc}</p>

                {/* Media appears on hover */}
                {hovered === idx && (
                  <motion.div
                    className="mt-4 rounded-lg overflow-hidden"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                  ></motion.div>
                )}
              </motion.div>
            </motion.div>
          ))}
        </div>

        <section className="py-20 bg-[#FFFFFF] ">
                   <div className="max-w-6xl mx-auto ">
                     {/* INNER CARD */}
                     <div
                       className="p-6 flex items-center gap-10 transition-all duration-300 hover:shadow-2xl hover:-translate-y-1"
                       style={{
                         backgroundColor: "#faebc4ff",
                       }}
                     >
                       {/* LEFT SIDE – Video */}
                       <div className="w-1/2">
                         <video
                           src="/videos/aeroplane.mp4"
                           autoPlay
                           loop
                           muted
                           playsInline
                           className="w-full h-max object-cover rounded-2xl "
                         />
                       </div>
             
                       {/* RIGHT SIDE – Content */}
                       <div className="w-1/2">
                         <h1 className="mt-0 text-4xl font-serif font-light leading-tight mb-4 text-black">
                        Share Your Story with Us
                         </h1>
             
                     <p className="text-lg text-black font-sans mb-6">
        Inspire others by sharing your journey, experiences, and achievements. Let’s celebrate your success together.
      </p>
                         <div className="flex items-center gap-6">
                           <button
                             className="group flex items-center text-black font-sans text-sm font-medium py-2 px-4 rounded-full transition-all duration-200"
                             style={{
                               backgroundColor: "#63CFBF",
                               boxShadow: "4px 4px 0px 0px rgba(0,0,0,1)",
                             }}
                           >
                             <span className="transition-transform duration-200 group-hover:-translate-y-1 group-hover:translate-x-1">
                               Share Your Story
                             </span>
                             <FiArrowRight className="ml-3 h-5 w-5 transition-transform duration-200 group-hover:translate-x-1" />
                           </button>
             
                           <button
                             className="group flex items-center text-black font-sans text-sm font-medium py-2 px-4 rounded-full transition-all duration-200"
                             style={{
                               backgroundColor: "#63CFBF",
                               boxShadow: "4px 4px 0px 0px rgba(0,0,0,1)",
                             }}
                           >
                             <span className="transition-transform duration-200 group-hover:-translate-y-1 group-hover:translate-x-1">
                               Contact
                             </span>
                           </button>
                         </div>
                       </div>
                     </div>
                   </div>
                   
                 </section>
      </div>
    </section>
  );
}
