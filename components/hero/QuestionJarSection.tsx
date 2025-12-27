"use client";
import React, { useState } from "react";
import { FiArrowRight } from "react-icons/fi";

export default function QuestionJarSection() {
  const primaryButtonColor = "#63CFBF";
  const customShadow = "4px 4px 0px 0px rgba(0, 0, 0, 1)";
  const [showPopup, setShowPopup] = useState(false);

  // Form state
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [question, setQuestion] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setShowPopup(true);

    // Reset form fields
    setFullName("");
    setEmail("");
    setPhone("");
    setQuestion("");
    setMessage("");
  };

  return (
    <section className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        {/* HEADING */}
        <div className="text-center mb-10">
          <p className="text-[18px] font-serif font-light text-black mb-1 italic">
            Dreamer-Builder Question Jar
          </p>

          <h2 className="text-4xl font-serif font-light text-black mt-2 mb-1">
            Have any questions?
          </h2>

          <p className="text-md font-serif font-light text-black mt-2 mb-1">
            You’ve got questions, we’ve got answers!
          </p>
        </div>

        {/* MAIN GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mt-10 items-start">
          {/* LEFT — FORM */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="font-serif block text-sm mb-1 text-black">
                Full name*
              </label>
              <input
                className={`w-full border rounded-md p-2 ${
                  showPopup
                    ? "border-transparent bg-transparent text-black"
                    : "border-black text-black"
                }`}
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                required
              />
            </div>

            <div>
              <label className="font-serif block text-sm mb-1 text-black">
                Email*
              </label>
              <input
                type="email"
                className={`w-full border rounded-md p-2 ${
                  showPopup
                    ? "border-transparent bg-transparent text-black"
                    : "border-black text-black"
                }`}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div>
              <label className="font-serif block text-sm mb-1 text-black">
                Phone**
              </label>
              <input
                className={`w-full border rounded-md p-2 ${
                  showPopup
                    ? "border-transparent bg-transparent text-black"
                    : "border-black text-black"
                }`}
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
              />
            </div>

            <div>
              <label className="font-serif block text-sm mb-1 text-black">
                Questions
              </label>
              <select
                className={`w-full border rounded-md p-2 text-sm ${
                  showPopup
                    ? "border-transparent bg-transparent text-black"
                    : "border-black text-black"
                }`}
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
              >
                <option>Select</option>
                <option>
                  What is the purpose of the Dreamer-Builder Question Jar?
                </option>
                <option>Is this platform free to use?</option>
                <option>
                  How to balance multiple ambitions without getting overwhelmed?
                </option>
                <option>
                  How should I plan for retirement in my 20s or 30s?
                </option>
                <option>
                  How do I start my own business with limited capital??
                </option>
                <option>
                  How do I maintain a work-life balance while pursuing big
                  goals?
                </option>
                <option>Can I ask multiple questions at once?</option>
                <option>How is my data/privacy protected?</option>
              </select>
            </div>

            <div>
              <label className="font-serif block text-sm mb-1 text-black">
                Message
              </label>
              <textarea
                className={`w-full border rounded-md p-2 h-28 ${
                  showPopup
                    ? "border-transparent bg-transparent text-black"
                    : "border-black text-black"
                }`}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              ></textarea>
            </div>

            {/* SUBMIT BUTTON */}
            <button
              type="submit"
              className={`group flex items-center text-black font-sans text-sm font-medium py-2 px-4 rounded-full transition-all duration-200 hover:translate-x-0.5 hover:-translate-y-0.5 hover:shadow-none`}
              style={
                {
                  backgroundColor: primaryButtonColor,
                  boxShadow: customShadow,
                } as React.CSSProperties
              }
            >
              <span className="transition-transform duration-200 group-hover:-translate-y-1 group-hover:translate-x-1">
                Submit
              </span>
              <FiArrowRight className="ml-2 h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </button>

            <div className="space-y-1 max-w-[350px]">
              <p className="text-[11px] text-gray-600">
                * Required field <br />
                ** By providing your mobile phone number you opt-in to receive
                periodic SMS or MMS messages containing but not limited to
                scheduling, updates and important information. You may
                unsubscribe at any point by texting the word 'stop'.
              </p>
            </div>
          </form>

          {/* RIGHT — IMAGE */}
          <div className="flex flex-col items-center ">
            <video
              src="/videos/questionbar.mp4"
              autoPlay
              muted
              playsInline
              loop
              className="w-auto h-[500px] rounded-lg"
            />

          </div>
          
        </div>
      </div>

      {/* POPUP OVERLAY */}
      {showPopup && (
        <div className="fixed inset-0 bg-black/20 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl shadow-xl p-10 w-[90%] max-w-lg relative">
            {/* CLOSE BUTTON */}
            <button
              onClick={() => setShowPopup(false)}
              className="absolute top-3 right-4 text-xl text-black"
            >
              ×
            </button>

            <p className=" mb-6 text-center text-gray-900 text-lg">
              Thanks for your question. We’ll reach out with an answer soon!
            </p>
            <div className=" flex justify-center">
              <video
                src="/videos/thankyou.mp4"
                autoPlay
                playsInline
                className="mx-auto h-60 w-auto rounded-xl object-cover"
              ></video>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
