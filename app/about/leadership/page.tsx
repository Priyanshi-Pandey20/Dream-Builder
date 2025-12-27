"use client";
import { FiArrowRight } from "react-icons/fi";
import { motion } from "framer-motion";
import {
  FiTarget,
  FiUsers,
  FiFeather,
  FiSpeaker,
  FiClock,
  FiHeart,
} from "react-icons/fi";
import { useState } from "react";

export default function LeadershipPage() {
   const primaryButtonColor = "#63CFBF";
  const customShadow = "4px 4px 0px 0px rgba(0, 0, 0, 1)";
  // Note: videoSrc removed — Leadership in Action is images-only now
  const qualities = [
    { title: "Vision", desc: "A leader turns clarity into direction that others can walk behind.", icon: <FiTarget size={22} />, video: "/videos/vision.mp4" },
    { title: "Empathy", desc: "Leaders understand before they instruct. Connection creates trust.", icon: <FiFeather size={22} />, video: "/videos/empathy.mp4" },
    { title: "Integrity", desc: "People follow someone whose actions stay aligned with their words.", icon: <FiUsers size={22} />, video: "/videos/integrity.mp4" },
    { title: "Communication", desc: "Clear communication keeps teams aligned and confident.", icon: <FiSpeaker size={22} />, video: "/videos/communication.mp4" },
    { title: "Decisiveness", desc: "Great leaders move forward even through uncertainty.", icon: <FiClock size={22} />, video: "/videos/decisiveness.mp4" },
    { title: "Emotional Intelligence", desc: "Understanding emotions makes leadership human and relatable.", icon: <FiHeart size={22} />, video: "/videos/emotional.mp4" },
  ];

  // Images-only gallery (no videos)
  const gallery = [
    { title: "Real Moments of Leadership", image: "/images/leader 1.jpg" },
    { title: "How Leaders Make Decisions", image: "/images/leader2.jpg" },
    { title: "Inspiring Others by Action", image: "/images/leader3.jpg" },
    { title: "Simon Sinek – Lead with Purpose", image: "/images/leader4.jpg" },
    { title: "Bill Gates – Leading Innovation", image: "/images/leader5.jpg" },
    { title: "Leadership Through Action", image: "/images/leader6.jpg" },
  ];

  const PLACEHOLDER = "/images/placeholder.jpg";

  return (
    <div className="w-full min-h-screen bg-[#F8F8F8]">
      {/* HERO SECTION */}
      <section className="relative w-full h-screen overflow-hidden">
        <video src="/videos/abouthero.mp4" autoPlay loop muted playsInline className="absolute inset-0 w-full h-full object-cover [object-position:50%_20%]" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent"></div>
        <div className="relative z-10 h-full flex items-center px-10 md:px-20">
          <motion.div initial={{ opacity: 0, x: -80 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 1.2 }} className="border-l-4 border-white pl-6">
            <h1 className="text-5xl md:text-7xl font-serif text-white leading-tight">
              Leadership
              <span className="block text-4xl md:text-6xl text-gray-200 mt-2">That Shapes The Future</span>
            </h1>
            <p className="text-gray-300 mt-6 text-lg max-w-xl leading-relaxed">
              Leadership isn’t about authority — it’s about influence, emotional intelligence, courage, and the ability to create direction in chaos.
            </p>
          </motion.div>
        </div>
      </section>

      {/* LEADERSHIP QUALITIES */}
      <section className="max-w-6xl mx-auto mt-20 px-6 text-black font-serif font-light">
        <h2 className="text-4xl font-serif mb-10 text-center text-black">Core Leadership Qualities</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 font-sans">
          {qualities.map((q, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: i * 0.1 }} className="relative p-6 rounded-2xl backdrop-blur-xl bg-white/40 shadow-xl border border-white/20 hover:shadow-2xl transition cursor-pointer overflow-hidden group">
              {q.video && (
                <video src={q.video} muted loop autoPlay className="absolute inset-0 w-full h-full object-cover opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10" />
              )}
              <div className="relative z-20 flex flex-col items-start transition-opacity duration-500 group-hover:opacity-0">
                <div className="w-12 h-12 rounded-full bg-black text-white flex items-center justify-center mb-4">{q.icon}</div>
                <h3 className="text-xl font-semibold mb-2">{q.title}</h3>
                <p className="text-gray-600">{q.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* LEADERSHIP IN ACTION — IMAGES ONLY */}
      {/* LEADERSHIP IN ACTION — IMAGES ONLY */}
<section className="max-w-6xl mx-auto mt-24 px-6 mb-20">
  <h2 className="text-4xl font-serif mb-6 text-center text-black">Leadership in Action</h2>
  <p className="text-center font-sans text-gray-900 mb-10">
    Real-world moments that capture leadership at its best.
  </p>

  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
    {gallery.map((item, i) => (
      <motion.div
        key={i}
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: i * 0.05 }}
        className="relative overflow-hidden rounded-2xl shadow-lg group"
      >
        <img
          src={item.image ?? PLACEHOLDER}
          alt={item.title}
          loading="lazy"
          className="w-full h-80 md:h-96 object-cover block"
          onError={(e) => {
            (e.currentTarget as HTMLImageElement).src = PLACEHOLDER;
          }}
        />

        {/* Text overlay — hidden by default, visible on hover with slide-up effect */}
        <div className="absolute inset-0 flex items-end justify-center pb-6 bg-black/0 group-hover:bg-black/30 transition duration-300">
          <h3 className="text-white text-xl font-semibold opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition duration-300 text-center px-2">
            {item.title}
          </h3>
        </div>
      </motion.div>
    ))}
  </div>
</section>
 <section className="w-[450vh] h-[120vh] flex flex-col md:flex-row overflow-hidden">
          {/* LEFT SIDE */}
          <div className="md:w-1/2 w-full h-full relative">
             <video
          autoPlay
          loop
          muted
          playsInline
          className="
 absolute bottom-0 left-1/2 transform -translate-x-1/2 
max-w-none w-auto h-auto min-w-full min-h-full 
 object-contain
"
          src="/videos/hero-background(1).mp4"
        >
          Your browser does not support the video tag.{" "}
        </video>
         <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-20 flex-grow flex items-center justify-center">
                <div className="text-center">
                  <h1
                    className="
        text-5xl md:text-7xl lg:text-[48px] font-serif font-light text-black leading-tight mb-6
         animate-[fadeInUp_1s_ease-out_forwards]
        "
                  >
                    Building the digital world <br /> you imagine.{" "}
                  </h1>
                  <p
                    className="
         text-xl md:text-2xl text-gray-900 font-sans mb-10 animate-[fadeInUp_1s_ease-out_forwards] [animation-delay:0.3s]
         "
                  >
                    From concept to code, we bring ambitious ideas to life.{" "}
                  </p>{" "}
                  {/* --- Main Call to Action Button (Animated with Delay) --- */}     {" "}
                  <button
                    className={`
        group inline-flex items-center text-black font-sans text-base font-medium 
         py-3 px-8 rounded-full shadow-lg transition-all duration-200 
         hover:translate-x-0.5 hover:-translate-y-0.5 
         hover:shadow-none
         animate-[fadeInUp_1s_ease-out_forwards] [animation-delay:0.6s] 
         `}
                    style={
                      {
                        backgroundColor: primaryButtonColor,
                        boxShadow: customShadow,
                      } as React.CSSProperties
                    }
                  >
                    <span  className="transition-transform duration-200 group-hover:-translate-y-1 group-hover:translate-x-1">
                      Schedule Meeting
                      </span>
                    <FiArrowRight className="ml-3 h-5 w-5 transition-transform duration-200 group-hover:translate-x-1" />{" "}
                  </button>{" "}
                </div>{" "}
              </div>
          </div>
          
        </section>

    </div>
  );
}
