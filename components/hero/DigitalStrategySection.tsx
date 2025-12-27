"use client";

import { useState, useRef, useEffect } from "react";
import { digitalStrategySteps } from "@/data/digitalStrategy";
import { motion } from "framer-motion";

export default function DigitalStrategySection() {
  const [expandedStepId, setExpandedStepId] = useState<number | null>(null);
  const [playingVideoId, setPlayingVideoId] = useState<number | null>(null);
   const primaryButtonColor = "#63CFBF";
  const customShadow = "4px 4px 0px 0px rgba(0, 0, 0, 1)";
  const videoPath = "/videos/hero-background(1).mp4";
  const baseBgColor = "rgb(255, 250, 245)";

  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);

  const toggleStep = (id: number) => {
    setExpandedStepId(expandedStepId === id ? null : id);
  };

  const baseColor = "#63CFBF";
  const stepOpacities = [0.1, 0.2, 0.3, 0.1, 0.2, 0.3, 0.1, 0.2];

  // Auto pause video when scrolled out of view
  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    videoRefs.current.forEach((video) => {
      if (!video) return;

      const observer = new IntersectionObserver(
        ([entry]) => {
          const stepId = Number(video.dataset.stepid);

          if (!entry.isIntersecting) {
            video.pause();
            if (playingVideoId === stepId) {
              setPlayingVideoId(null);
            }
          }
        },
        { threshold: 0.5 }
      );

      observer.observe(video);
      observers.push(observer);
    });

    return () => observers.forEach((obs) => obs.disconnect());
  }, [playingVideoId]);

  return (
    <div>
    <section className="w-full py-24 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-center text-black text-5xl md:text-6xl font-serif font-light mb-24">
          Our Digital Strategy Journey ✨
        </h2>

        <div className="flex flex-col gap-24">
          {digitalStrategySteps.map((step, index) => {
            const isExpanded = expandedStepId === step.id;
            const isLeft = index % 2 === 0;

            return (
              <motion.div
                key={step.id}
                className={`flex flex-col md:flex-row items-center gap-10 ${
                  isLeft ? "md:flex-row" : "md:flex-row-reverse"
                }`}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                {/* Video Section */}
                <div className="md:w-1/2">
                  {step.videoUrl ? (
                    <div className="relative w-full aspect-video rounded-xl overflow-hidden shadow-lg bg-black">
                      <video
                        ref={(el) => {
                          videoRefs.current[index] = el;
                        }}
                        data-stepid={step.id}
                        src={step.videoUrl}
                        muted
                        loop
                        playsInline
                        onClick={() => {
                          const video = videoRefs.current[index];
                          if (!video) return;

                          video.pause();
                          setPlayingVideoId(null);
                        }}
                        className="w-full h-full object-cover"
                      />

                      {/* Custom Play Button */}
                      {/* Custom Play / Pause Button */}
                      {/* Custom Play Button */}
                      {playingVideoId !== step.id && (
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            const video = videoRefs.current[index];
                            if (!video) return;

                            // Pause other videos
                            videoRefs.current.forEach((v, i) => {
                              if (v && i !== index) v.pause();
                            });

                            video.play().catch(() => {});
                            setPlayingVideoId(step.id);
                          }}
                          className="absolute inset-0 flex items-center justify-center"
                        >
                          <div
                            className="w-16 h-16 rounded-full flex items-center justify-center shadow-xl"
                            style={{ backgroundColor: baseColor }}
                          >
                            <svg
                              className="w-9 h-9 text-black translate-x-1"
                              viewBox="0 0 20 20"
                              fill="currentColor"
                            >
                              <path d="M6 4l10 6-10 6V4z" />
                            </svg>
                          </div>
                        </button>
                      )}
                    </div>
                  ) : (
                    <div className="w-full h-64 flex items-center justify-center rounded-xl shadow-lg bg-gray-100">
                      <span className="text-6xl">{step.icon || "🎯"}</span>
                    </div>
                  )}
                </div>

                {/* Step Details */}
                <div
                  className="md:w-1/2 p-10 md:p-12 rounded-xl shadow-lg cursor-pointer hover:shadow-2xl transition-shadow duration-300"
                  onClick={() => toggleStep(step.id)}
                  style={{
                    backgroundColor: `${baseColor}${Math.floor(
                      stepOpacities[index] * 255
                    )
                      .toString(16)
                      .padStart(2, "0")}`,
                  }}
                >
                  <div className="text-sm font-bold text-gray-500 mb-2">
                    Step {step.id}
                  </div>

                  <h3 className="text-3xl font-serif font-light text-black mb-6">
                    {step.title}
                  </h3>

                  <p className="text-lg text-gray-900 font-sans max-w-3xl mb-4">
                    {step.description}
                  </p>

                  {isExpanded && step.detailedContent && (
                    <div className="mt-6 border-t border-gray-200 pt-4">
                      <p className="text-gray-700">{step.detailedContent}</p>
                    </div>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

    </section>
   
      <section
            className="pt-20 pb-96 relative overflow-hidden flex flex-col items-center justify-center"
            style={{ backgroundColor: baseBgColor }}
          >
            <div className="absolute w-full h-[calc(100%-5rem)] top-20 z-0 opacity-100">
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
                src={videoPath}
              >
                Your browser does not support the video tag.{" "}
              </video>
              <div
                className="absolute inset-0 z-10"
                style={{
                  // Gradient starts fully transparent at 60% down, then fades to the base background color (baseBgColor)
                  backgroundImage: `linear-gradient(to bottom, ${baseBgColor}AA 0%, transparent 60%, transparent 100%)`,
                }}
              ></div>{" "}
            </div>{" "}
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
                
                >
    
                </button>{" "}
              </div>{" "}
            </div>
    </section>
    </div>
  );
}
