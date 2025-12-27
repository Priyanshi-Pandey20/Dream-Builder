"use client"
import { FaLinkedinIn, FaFacebookF } from "react-icons/fa";
import Footer from "@/components/layout/Footer"
import { FiArrowRight } from "react-icons/fi";
import JourneyCardsSection from "@/components/hero/JourneyCardsSection";
export default function ContactPage() {
     const primaryButtonColor = "#63CFBF";
  const customShadow = "4px 4px 0px 0px rgba(0, 0, 0, 1)";
  return (
    <main className="min-h-screen bg-[#FBF6EE] px-6 lg:px-16 py-24">
      {/* Heading */}
      <h1 className="text-center font-serif text-black text-9xl md:text-6xl mb-15">
        Get in touch
      </h1>

      {/* Content */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16">
        {/* Left: Contact Form */}
        <form className="space-y-6">
          <div>
            <label className="text-lg font-serif mb-1 text-black">Name*</label>
            <input
              type="text"
              className="w-full border border-black bg-transparent px-4 py-2 outline-none rounded-lg text-black"
            />
          </div>

          <div>
            <label className="text-lg font-serif mb-1 text-black">Email*</label>
            <input
              type="email"
              className="w-full border border-black bg-transparent px-4 py-2 outline-none rounded-lg text-black"
            />
          </div>

          <div>
            <label className="text-lg font-serif mb-1 text-black">Phone*</label>
            <input
              type="tel"
              className="w-full border border-black bg-transparent px-4 py-2 outline-none rounded-lg text-black"
            />
          </div>

          <div>
            <label className="text-lg font-serif mb-1 text-black">Subject</label>
            <input
              type="text"
              className="w-full border border-black bg-transparent px-4 py-2 outline-none rounded-lg text-black"
            />
          </div>

          <div>
            <label className="text-lg font-serif mb-1 text-black">Message</label>
            <textarea
              rows={5}
              className="w-full border border-black bg-transparent px-4 py-2 outline-none resize-none rounded-lg text-black"
            />
          </div>

           <button
            onClick={() => console.log("Schedule a meeting clicked")}
            className="group inline-flex items-center text-black text-sm font-medium py-2 px-4 rounded-full transition-all duration-150 hover:translate-y-1 hover:-translate-x-0 hover:shadow-none"
            style={{
              backgroundColor: primaryButtonColor,
              boxShadow: customShadow,
            }}
          >
            <span className="transition-transform  font-sans duration-150 group-hover:translate-y-0.5">
              Submit
            </span>
            <FiArrowRight className="ml-2 h-4 w-4 transition-transform duration-200 group-hover:translate-x-2" />
          </button>

          <div className="space-y-1 max-w-[350px]">
              <p className="text-[13px]  font-sans text-gray-900">
                * Required field <br />
                ** By providing your mobile phone number you opt-in to receive
                periodic SMS or MMS messages containing but not limited to
                scheduling, updates and important information. You may
                unsubscribe at any point by texting the word 'stop'.
              </p>
            </div>
        </form>

        {/* Right: Info Section */}
        <div className="space-y-2 text-xl mt-5">
          <p className="leading-relaxed text-black font-sans">
            You’ve got goals. But goals cost money. Make sure you have an income
            that works for you in retirement. We’ll show you how to get the most
            out of your current employer, pension, and Social Security.
          </p>

      <div>
  {/* Contact Heading */}
  <h3 className="font-serif italic text-[30px] text-gray-900 mt-15 mb-2">
    Contact
  </h3>

  {/* Horizontal line */}
  <hr className="border-black mb-3" />

  {/* Email + Phone (left) | Button (right) */}
  <div className="flex items-start justify-between">
    {/* Left: Email & Phone stacked */}
    <div className="flex flex-col gap-1 text-black text-sm">
      <span>Email: service@dreambuilders.com</span>
      <span>Phone: (480) 933-8300</span>
    </div>

    {/* Right: Schedule button */}
     <button
            onClick={() => console.log("Schedule a meeting clicked")}
            className="group inline-flex items-center text-black text-sm font-medium py-2 px-4 rounded-full transition-all duration-150 hover:translate-y-1 hover:-translate-x-0 hover:shadow-none"
            style={{
              backgroundColor: primaryButtonColor,
              boxShadow: customShadow,
            }}
          >
            <span className="transition-transform  font-sans duration-150 group-hover:translate-y-0.5">
              Schedule Meeting
            </span>
            <FiArrowRight className="ml-2 h-4 w-4 transition-transform duration-200 group-hover:translate-x-2" />
          </button>
  </div>
</div>


          <div className="flex flex-col gap-4 mt-4">
            {/* LinkedIn */}
            <div className="flex items-center justify-between">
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
                <span className="text-5xl md:text-7xl lg:text-[20px] font-serif font-light text-gray-800 leading-tight  mt-6  pb-2 italic ">
                  LinkedIn
                </span>
              </div>
            </div>

            {/* Facebook */}
            <div className="flex items-center justify-between">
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
                <span className="text-5xl md:text-7xl lg:text-[20px] font-serif font-light text-gray-800 leading-tight mb-2 pb-2 italic">
                  Facebook
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <JourneyCardsSection/>
          <Footer/>
     



            
    </main>
  );
}
