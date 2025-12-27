import { FiArrowRight } from "react-icons/fi";
import { FiMail, FiPhone, FiMapPin, FiClock } from "react-icons/fi";
import { FaInstagram, FaFacebookF, FaLinkedinIn } from "react-icons/fa";

export default function SupportPage() {
  const primaryButtonColor = "#63CFBF";
  const customShadow = "4px 4px 0px 0px rgba(0, 0, 0, 1)";
  const videoPath = "/videos/hero-background(1).mp4";
  const baseBgColor = "rgb(255, 250, 245)";

  return (
    <div>
      <section className="w-full bg-[#FBF7F2] py-24">
        <div className="max-w-7xl mx-auto px-10">
          {/* Card */}
          <div className="bg-white rounded-3xl shadow-xl p-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
              {/* LEFT - Image */}
              <div className="w-full aspect-square rounded-2xl overflow-hidden bg-gray-200">
                <img
                  src="/images/manworking.png"
                  alt="Maintenance and Support"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* RIGHT - Content */}
              <div className="space-y-6">
                {/* Heading with Icons */}
                <div className="flex items-center gap-1">
                  <h1 className="text-5xl font-serif font-light text-black">
                    Maintenance & Support
                  </h1>
                </div>
                {/* Paragraphs */}
                <p className="text-lg text-gray-700 leading-relaxed">
                  We provide continuous maintenance and reliable technical
                  support to ensure your systems remain stable, secure, and
                  performant.
                </p>
                <p className="text-lg text-gray-700 leading-relaxed">
                  From regular updates and monitoring to real-time bug fixes,
                  our team ensures your digital products run smoothly around the
                  clock.
                </p>
                {/* CTA Button */}
                <button
                  className={`
             group inline-flex items-center text-black font-sans text-base font-medium 
  py-3 px-4 rounded-full 
  shadow-[4px_4px_0px_0px_black] 
  transition-all duration-150 
  hover:translate-x-[4px] hover:translate-y-[4px] 
  hover:shadow-none 
  active:translate-x-[4px] active:translate-y-[4px]
             `}
                  style={
                    {
                      backgroundColor: primaryButtonColor,
                      boxShadow: customShadow,
                    } as React.CSSProperties
                  }
                >
                  <span className="transition-transform duration-200 group-hover:-translate-y-1 group-hover:translate-x-1">
                    Get Support
                  </span>
                  <FiArrowRight className="ml-3 h-5 w-5 transition-transform duration-200 group-hover:translate-x-1" />{" "}
                </button>{" "}
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="w-full bg-[#F4F4F4] py-24">
        <div className="max-w-7xl mx-auto px-10">
          {/* Section Heading */}
          <h2 className="text-center text-6xl font-serif font-light text-black mb-16">
            Have Questions? Let’s Talk
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start">
            {/* LEFT - Contact Info */}
            <div className="space-y-8">
              <h3 className="text-3xl font-serif font-light text-black">
                Contact Information
              </h3>

              <div className="flex items-center gap-4 text-lg text-gray-800">
                <FiMail className="text-2xl" />
                service@dreambuilder.com
              </div>

              <div className="flex items-center gap-4 text-lg text-gray-800">
                <FiPhone className="text-2xl" />
                +91 98765 43210
              </div>

              <div className="space-y-6 text-lg text-gray-800">
                {/* Location */}
                <div className="flex items-center gap-4">
                  <FiMapPin className="text-2xl" />
                  Indore, Madhya Pradesh, India
                </div>

                {/* Business Hours */}
                <div className="flex items-center gap-4">
                  <FiClock className="text-2xl" />
                  Mon – Sat : 10:00 AM – 7:00 PM
                </div>
              </div>

              {/* Social Links */}
              <div className="pt-6">
                <h4 className="text-xl font-sans text-black font-medium mb-4">
                  Follow Us
                </h4>

                <div className="space-y-6">
                  {/* Facebook */}
                  <div className="flex items-center gap-3">
                    <button
                      className="w-10 h-10 rounded-full border-2 border-black 
          flex items-center justify-center 
          bg-[#63CFBF] shadow-[3px_3px_0px_#000]
          transition-all duration-200
          hover:translate-y-1 hover:shadow-none"
                    >
                      <FaFacebookF className="text-lg text-black" />
                    </button>

                    <span className="text-xl font-serif font-light text-gray-800 italic">
                      Facebook
                    </span>
                  </div>

                  {/* Instagram */}
                  <div className="flex items-center gap-3">
                    <button
                      className="w-10 h-10 rounded-full border-2 border-black 
          flex items-center justify-center 
          bg-[#63CFBF] shadow-[3px_3px_0px_#000]
          transition-all duration-200
          hover:translate-y-1 hover:shadow-none"
                    >
                      <FaInstagram className="text-lg text-black" />
                    </button>

                    <span className="text-xl font-serif font-light text-gray-800 italic">
                      Instagram
                    </span>
                  </div>

                  {/* LinkedIn */}
                  <div className="flex items-center gap-3">
                    <button
                      className="w-10 h-10 rounded-full border-2 border-black 
          flex items-center justify-center 
          bg-[#63CFBF] shadow-[3px_3px_0px_#000]
          transition-all duration-200
          hover:translate-y-1 hover:shadow-none"
                    >
                      <FaLinkedinIn className="text-lg text-black" />
                    </button>

                    <span className="text-xl font-serif font-light text-gray-800 italic">
                      LinkedIn
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT - Question Form */}
            <div className="bg-white rounded-3xl shadow-xl p-10">
              <h3 className="text-3xl font-serif font-light text-black mb-6">
                Ask Your Question
              </h3>

              <form className="space-y-5">
                <input
                  type="text"
                  placeholder="Your Name"
                  className="w-full px-5 py-4 rounded-xl bg-gray-100 outline-none focus:ring-2 focus:ring-black text-black"
                />

                <input
                  type="email"
                  placeholder="Your Email"
                  className="w-full px-5 py-4 rounded-xl bg-gray-100 outline-none focus:ring-2 focus:ring-black text-black"
                />

                <textarea
                  placeholder="Your Message"
                  rows={5}
                  className="w-full px-5 py-4 rounded-xl bg-gray-100 outline-none focus:ring-2 focus:ring-black resize-none text-black"
                ></textarea>

                <div className="w-full flex justify-center mt-8">
                  <button
                    className="
      group inline-flex items-center text-black font-sans text-center font-medium bg-[#63CFBF] 
      py-3 px-40 rounded-full 
      shadow-[4px_4px_0px_0px_black] 
      transition-all duration-150 
      hover:translate-x-[4px] hover:translate-y-[4px] 
      hover:shadow-none 
      active:translate-x-[4px] active:translate-y-[4px]
    "
                  >
                    Send Message
                  </button>
                </div>
              </form>
            </div>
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
