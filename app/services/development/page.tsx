"use client";

import { RiCodeBoxLine, RiBrushLine, RiDatabase2Line, RiRocketLine } from "react-icons/ri";
import { FiArrowRight } from "react-icons/fi";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

export default function FullStackDevelopmentPage() {
  const primaryButtonColor = "#fdecef";

  const cards = [
    {
      icon:<RiCodeBoxLine className="w-10 h-10 text-black" />,
      title: "Requirement Analysis & Planning",
      text: `We start by understanding your business requirements, target audience, and technical needs. A clear plan is created outlining database design, tech stack selection, backend/frontend architecture, and workflow to ensure a solid foundation for your full-stack application.`,
      side: "left",
    },
    {
      icon:<RiBrushLine className="w-10 h-10 text-black" />,
      title: "Backend Development & APIs",
      text: `Using Node.js, Express, and other modern backend technologies, we build scalable and secure server-side logic. APIs are designed for performance and reliability, integrating seamlessly with your frontend and ensuring smooth data flow across your application.`,
      side: "right",
    },
    {
      icon:<RiDatabase2Line className="w-10 h-10 text-black" />,
      title: "Frontend Development & UI/UX",
      text: `We craft responsive, interactive, and visually appealing user interfaces using React, Next.js, and other modern frontend frameworks. Every component is optimized for usability, speed, and accessibility to provide an engaging user experience.`,
      side: "left",
    },
    {
      icon:<RiRocketLine className="w-10 h-10 text-black" />,
      title: "Testing, Deployment & Optimization",
      text: `After building the application, we perform thorough testing across devices and browsers, including unit, integration, and end-to-end testing. We then deploy your app on cloud platforms and optimize for performance, security, and maintainability.`,
      side: "right",
    },
  ];

  return (
    <div className="w-full">
      {/* FULL-WIDTH SOFT BACKGROUND */}
      <section className="w-full bg-[#fdecef] py-20">
        <div className="max-w-7xl mx-auto bg-white rounded-3xl shadow-xl p-10 md:p-16">
          {/* CENTER HEADING */}
          <h1 className="text-center text-black text-5xl md:text-6xl font-serif font-light mb-6">
            Full Stack Web Development
          </h1>

          <p className="text-center text-lg md:text-xl text-gray-700 font-sans max-w-3xl mx-auto mb-12">
            Building end-to-end web applications with seamless frontend, robust
            backend, and smooth deployment — tailored to your business needs.
          </p>

          {/* HERO CARD */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center ">
            {/* LEFT CONTENT */}
            <div>
              <p className="text-xl text-gray-900 mb-6 font-sans">
                We create full-stack applications that combine powerful backend
                logic with beautiful, responsive frontends. Every detail —
                architecture, scalability, and UI/UX — is crafted to deliver a
                reliable and engaging user experience.
              </p>

              <p className="text-xl text-gray-900 mb-6 font-sans">
                Using modern technologies and best practices, your application
                will be fast, secure, and optimized for real-world performance
                while perfectly aligning with your business goals.
              </p>

              {/* BUTTON */}
             <button
                className="
                  group flex items-center text-black font-sans text-base font-medium 
                  py-2 px-4 rounded-full shadow-[4px_4px_0px_#000] transition-all duration-200
                  hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none
                "
                style={{ backgroundColor: "#63CFBF" }}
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
                src="/videos/fullstackdevelopment.mp4"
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

      {/* ZIG-ZAG SECTION */}
      <section className="w-full bg-white py-20">
        <h1 className="text-center text-black text-2xl font-serif font-light mb-6 italic">
          Welcome
        </h1>
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-serif font-light text-black">
              How We Build Your Full Stack Application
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
                  className={`bg-[#fdecef] h-[350px] rounded-xl p-8 shadow-md w-full md:w-[45%] ${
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

      {/* BIG HEADING SECTION */}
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
             Start Your Full-Stack Web App Journey — <br />
  Built for Speed, Scalability, and Reliability.
            </h2>
          </motion.div>

          {/* BOTTOM LINE */}
          <div className="border-t border-black w-full"></div>

        </div>
      </section>
    </div>
  );
}



