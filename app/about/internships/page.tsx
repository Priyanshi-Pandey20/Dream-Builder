"use client";

import { FiSearch, FiTarget, FiUsers, FiHelpCircle, FiBookOpen, FiEdit } from "react-icons/fi";
import { FiArrowRight } from "react-icons/fi";

export default function InternshipProgramsPage() {
  return (
    <main className="bg-white px-6">
      {/* Page Heading */}
      <h1 className="text-5xl font-light font-serif text-black text-center mt-4 mb-10">
        Internship Programs
      </h1>

      {/* Hero Section: Video only */}
      <section className="w-full flex justify-center mb-20">
        <div className="w-full max-w-6xl overflow-hidden rounded-xl shadow-xl">
          <video
            src="/videos/tree2.mp4"
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-auto object-contain"
          />
        </div>
      </section>

      {/* Guidance Tips Section */}
      <section className="w-full max-w-6xl mx-auto mt-16 mb-20">
        <div className="text-center mb-12">
          <h2 className="text-5xl font-light font-serif text-black text-center mb-4">Internship Guidance Tips</h2>
          <p className="text-gray-800 font-sans text-lg">
            Follow these tips to make the most out of your internship experience.
          </p>
        </div>

        {/* Tips Cards */}
        <div className="grid gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          {[
            {
              title: "Research the Company",
              desc: "Understand the company’s culture, products, and projects before joining.",
              icon: <FiSearch className="text-3xl text-black mb-4" />,
              color: "#FAEBC4",
            },
            {
              title: "Set Goals",
              desc: "Define what you want to learn and achieve during your internship.",
              icon: <FiTarget className="text-3xl text-black mb-4" />,
              color: "#FDE2C1",
            },
            {
              title: "Network Actively",
              desc: "Connect with mentors and peers to gain insights and build relationships.",
              icon: <FiUsers className="text-3xl text-black mb-4" />,
              color: "#E0F7FA",
            },
            {
              title: "Ask Questions",
              desc: "Don’t hesitate to clarify doubts and learn as much as possible.",
              icon: <FiHelpCircle className="text-3xl text-black mb-4" />,
              color: "#FFF2E0",
            },
            {
              title: "Document Your Work",
              desc: "Keep a record of your projects, contributions, and learnings.",
              icon: <FiBookOpen className="text-3xl text-black mb-4" />,
              color: "#DCEEF7",
            },
            {
              title: "Seek Feedback",
              desc: "Regularly ask for feedback to improve your skills and performance.",
              icon: <FiEdit className="text-3xl text-black mb-4" />,
              color: "#E8F5E9",
            },
          ].map((tip, idx) => (
            <div
              key={idx}
              className="p-6 rounded-xl shadow-lg hover:shadow-2xl transition duration-300 flex flex-col justify-between border border-gray-200"
              style={{ backgroundColor: tip.color }}
            >
              {tip.icon}
              <h3 className="text-xl font-light font-serif mb-2 text-black">{tip.title}</h3>
              <p className="text-gray-800 font-sans">{tip.desc}</p>
            </div>
          ))}
        </div>
      </section>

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
                    Ready to Join Our Internship?
                  </h1>
      
                      <p className="text-lg text-black font-sans mb-6">
        Take the first step towards building your career with real-world experience.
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
                        Apply Now!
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
    </main>
  );
}
