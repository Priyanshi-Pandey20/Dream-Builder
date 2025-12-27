"use client";
import Image from "next/image";

export default function LiveProjectsPage() {
  return (
    <>
      {/* HERO — VIDEO WITH HEADING */}
      <section className="relative w-full h-[130vh] overflow-hidden">
        <video
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          className="w-full h-full object-cover"
        >
          <source src="/videos/liveprojects.mp4" type="video/mp4" />
        </video>

        {/* Heading Overlay */}
        <div className="absolute inset-0 flex items-start justify-center pt-32 md:pt-40">
          <div className="text-center px-6">
            <h1 className="text-black font-serif text-4xl md:text-6xl lg:text-7xl tracking-tight">
              Live Projects
            </h1>

            <p className="mt-10 text-black/90 font-sans text-sm md:text-lg max-w-3xl mx-auto">
              Real-world solutions designed, built, and launched with purpose
            </p>
          </div>
        </div>

        {/* Subtle bottom fade */}
        <div className="pointer-events-none absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-black/20 to-transparent" />
      </section>

      {/* ===== FIRST CARD SECTION ===== */}
      <section className="w-full bg-white px-6 md:px-20 py-24">
        <div className="max-w-7xl mx-auto">
          {/* Small Intro Line */}
           <h2 className="text-5xl md:text-7xl lg:text-[20px] text-center font-serif font-light text-black leading-tight mb-6">
                 <i>Innovating in Action</i>
          </h2>

          {/* Big Heading */}
          <h2 className="text-center font-serif text-3xl md:text-5xl text-black mb-2">
            Showcasing Our Most Impactful Projects
          </h2>

          {/* Two Column Layout — IMAGE LEFT */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center mt-12">
            {/* LEFT — IMAGE */}
            <div className="flex justify-center">
              <img
                src="/images/liveprojectscard1.webp"
                alt="Live projects illustration"
                className="w-full h-full max-w-lg object-cover"
              />
            </div>

            {/* RIGHT — CONTENT */}
            <div className="space-y-6 text-black font-sans text-base md:text-lg leading-relaxed">
              <p>
                Each live project represents a real business challenge solved
                through thoughtful strategy, refined design, and reliable
                technology.
              </p>

              <p>
                From early-stage startups to growing enterprises, our work spans
                industries and platforms—always focused on usability,
                performance, and long-term scalability.
              </p>

              <p>
                We don’t just launch projects. We build solutions that continue
                to deliver value well beyond day one.
              </p>
            </div>
          </div>

          {/* Animated Arrow Video */}
          <div className="w-full flex justify-center pointer-events-none mt-16">
            <video
              src="/videos/arrow.mp4"
              autoPlay
              loop
              muted
              playsInline
              className="w-full h-auto max-w-[400px]"
            />
          </div>
        </div>
      </section>

      {/* ===== SECOND CARD SECTION — IMAGE RIGHT ===== */}
      <section className="w-full bg-white px-6 md:px-20 ">
        <div className="max-w-7xl mx-auto">
          {/* Two Column Layout — IMAGE RIGHT */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            {/* LEFT — CONTENT */}
            <div className="space-y-6 text-black font-sans text-base md:text-lg leading-relaxed">
              <p>
                Our second set of projects highlights innovation, efficiency,
                and design excellence across various domains and platforms.
              </p>

              <p>
                Each project is tailored to meet the unique needs of our clients,
                ensuring maximum usability and lasting value.
              </p>

              <p>
                By combining strategy, creativity, and technology, we create
                solutions that not only meet expectations but exceed them.
              </p>
            </div>

            {/* RIGHT — IMAGE */}
            <div className="flex justify-center">
              <img
                src="/images/liveprojectscard2.webp"
                alt="Live projects illustration"
                className="w-full h-full max-w-lg object-cover"
              />
            </div>
          </div>
        </div>
          <section className="w-full bg-white px-6 md:px-20 py-32">
               <div className="max-w-6xl mx-auto">
                 <h2 className="text-center text-5xl md:text-6xl font-serif font-light text-black mb-6">
                   Client Relations
                 </h2>
       
                 <p className="text-center max-w-2xl mx-auto text-gray-700 mb-20">
                   Always here to help with a smile. The perfect complement to your
                   journey.
                 </p>
       
                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-24">
                   {[
                     {
                       name: "Julia Barnes",
                       role: "Manager of Client Services",
                       image: "/images/card1.webp",
                     },
                     {
                       name: "Jessica Williamson",
                       role: "Manager of Agent Services",
                       image: "/images/card2.1.webp",
                     },
                   ].map((member, i) => (
                     <div key={i} className="flex flex-col items-center text-center">
                       <div className="w-full max-w-[340px] rounded-2xl overflow-hidden bg-white shadow-[0_30px_90px_rgba(0,0,0,0.18)] transition-transform duration-500 hover:-translate-y-3">
                         <div className="relative w-full h-[420px]">
                           <Image
                             src={member.image}
                             alt={member.name}
                             fill
                             className="object-cover transition-transform duration-700 hover:scale-105"
                           />
                         </div>
                       </div>
       
                       <h3 className="mt-8 text-2xl font-serif text-black">
                         {member.name}
                       </h3>
                       <p className="mt-1 text-sm tracking-wide text-gray-700">
                         {member.role}
                       </p>
                     </div>
                   ))}
                 </div>
               </div>
             </section>
       

      </section>
    </>
  );
}
