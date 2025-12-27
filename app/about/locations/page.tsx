"use client";

import { motion } from "framer-motion";
import { FiMapPin } from "react-icons/fi";
import { useState } from "react";
import { FiPhone } from "react-icons/fi";

const offices = [
  { city: "New York, USA", address: "123 Fifth Ave, NY 10001", top: "75%", left: "15%" },
  { city: "London, UK", address: "221B Baker Street, London", top: "73%", left: "50%" },
  { city: "Tokyo, Japan", address: "Shinjuku, Tokyo 160-0022", top: "58%", left: "80%" },
  { city: "Sydney, Australia", address: "1 George St, Sydney", top: "78%", left: "75%" },
  { city: "Berlin, Germany", address: "Alexanderplatz 1, Berlin", top: "62%", left: "42%" },
  { city: "São Paulo, Brazil", address: "Av. Paulista, 1000, SP", top: "65%", left: "25%" },
  { city: "Toronto, Canada", address: "100 King St, Toronto", top: "90%", left: "20%" },
  { city: "Mumbai, India", address: "Bandra Kurla Complex, Mumbai", top: "60%", left: "60%" },
  { city: "Cape Town, South Africa", address: "Long Street, Cape Town", top: "75%", left: "35%" },
  { city: "Singapore", address: "Marina Bay Sands, Singapore", top: "88%", left: "85%" },
];

export default function LocationsVideoPage() {
  const [formData, setFormData] = useState({ name: "", email: "", office: "", message: "" });

  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Thank you, ${formData.name}! Your message has been sent to the ${formData.office} office.`);
    setFormData({ name: "", email: "", office: "", message: "" });
  };

  return (
    <div className="relative w-full bg-black">
      {/* ================= HERO SECTION ================= */}
      <div className="relative w-full h-[120vh] overflow-hidden bg-white">
        <video
          src="/videos/officelocation.mp4"
          autoPlay
          loop
          muted
          playsInline
          className="absolute top-0 left-0 w-full h-full object-cover z-0"
        />
        <div className="absolute inset-0 bg-black/10 z-10"></div>

        <div className="absolute inset-0 flex flex-col items-center justify-start pt-32 z-20 text-center px-6">
          <motion.h2
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="text-5xl md:text-6xl font-serif font-light text-black mb-4"
          >
            Our Global Offices
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="text-xl md:text-2xl font-sans text-black max-w-3xl"
          >
            Explore our offices across the world. Hover over the pins to see more details.
          </motion.p>
        </div>

        <div className="absolute inset-0 z-30">
          {offices.map((office, i) => (
            <div
              key={i}
              className="absolute flex flex-col items-center cursor-pointer"
              style={{ top: office.top, left: office.left, transform: "translate(-50%, -50%)" }}
            >
              <div className="mb-2 px-3 py-1 bg-black/70 text-white text-sm rounded">{office.city}</div>
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 1, repeat: Infinity, ease: "easeInOut" }}
              >
                <FiMapPin size={32} className="text-black drop-shadow-[0_0_8px_white]" />
              </motion.div>
              <motion.div className="w-44 p-3 bg-white rounded-lg shadow-xl text-center opacity-0 hover:opacity-100 mt-2">
                <h3 className="font-semibold">{office.city}</h3>
                <p className="text-sm text-gray-600">{office.address}</p>
              </motion.div>
            </div>
          ))}
        </div>
      </div>

      {/* ================= OFFICE STATEMENTS ================= */}
      <section className="relative w-full py-44 px-6 bg-white text-black overflow-hidden">
        <div className="relative max-w-6xl mx-auto space-y-28">
          {[ 
            { num: "01", title: "We don’t just have offices.\nWe have perspectives.", desc: "Every location brings its own way of thinking — shaped by culture, people, and pace.", right: false },
            { num: "02", title: "Global reach.\nLocal intelligence.", desc: "We work across time zones, but we think deeply about context. Solutions are never one-size-fits-all.", right: true },
            { num: "03", title: "One team.\nEverywhere.", desc: "Distance doesn’t divide us. It strengthens us. Collaboration is built into how we work — everywhere.", right: false },
          ].map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: i * 0.1 }}
              viewport={{ once: true }}
              className={`relative max-w-3xl ${s.right ? "ml-auto pr-10 text-right" : "pl-10"}`}
            >
              <span className={`absolute ${s.right ? "right-0" : "left-0"} top-2 h-full w-[2px] bg-black/20`} />
              <p className="text-sm tracking-widest text-gray-400 mb-4">{s.num}</p>
              <h3 className="text-4xl md:text-5xl font-serif font-light leading-tight whitespace-pre-line">{s.title}</h3>
              <p className="mt-6 text-xl text-gray-500">{s.desc}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ x: "100%" }}
          whileInView={{ x: "-100%" }}
          transition={{ duration: 20, ease: "linear" }}
          viewport={{ once: true }}
          className="absolute bottom-16 whitespace-nowrap text-5xl md:text-6xl font-serif text-black/10"
        >
          Global thinking — Local execution — Shared ambition — Human-centered design —
        </motion.div>

        {/* ================= PUNCH LINE ================= */}
        <section className="w-full bg-white">
          <div className="max-w-7xl mx-auto px-6">
            <div className="border-t border-black w-full mt-20"></div>
            <motion.div
              className="flex flex-col md:flex-row items-center justify-center gap-6 py-6"
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              viewport={{ once: true }}
            >
              <motion.img
                src="/images/pointing.png"
                alt="pointing hand"
                className="w-40 h-40 md:w-60 md:h-60 object-contain"
                animate={{ x: [0, 10, -10, 0] }}
                transition={{ duration: 2, repeat: Infinity, repeatType: "loop", ease: "easeInOut" }}
              />
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-light text-black leading-tight text-center md:text-left">
                Shaping the Future, <br />One Perspective at a Time.
              </h2>
            </motion.div>
            <div className="border-t border-black w-full"></div>
          </div>
        </section>

        {/* ================= CONTACT FORM ================= */}
     <section className="w-full bg-white py-16">
  <div className="max-w-8xl mx-auto  ml-18">
    
   <motion.div
  initial={{ opacity: 0, y: 20 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.6 }}
  viewport={{ once: true }}
  className="flex items-center justify-center gap-3 mb-10"
>
  
  <h3 className="text-3xl md:text-4xl font-serif font-light text-center">
    Connect with Our Offices
  </h3>
  <FiPhone className="text-black-900 w-8 h-8" />
</motion.div>

    <div className="flex flex-col md:flex-row items-start gap-8">
      {/* LEFT — FORM */}
      <motion.form
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        viewport={{ once: true }}
        onSubmit={handleSubmit}
        className="w-full md:w-[550px] grid grid-cols-1 gap-6 p-8 rounded-xl shadow-lg bg-[#faebc4ff]"
      >
        {/* NAME */}
        <div className="flex flex-col">
          <label className="mb-2 font-serif font-medium text-black">Name</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleFormChange}
            className="border border-black-500 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-black"
            required
          />
        </div>

        {/* EMAIL */}
        <div className="flex flex-col">
          <label className="mb-2 font-serif font-medium text-black">Email</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleFormChange}
            className="border border-black-500 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-black"
            required
          />
        </div>

        {/* OFFICE SELECT */}
        <div className="flex flex-col">
          <label className="mb-2 font-serif font-medium text-black">Select Office</label>
          <select
            name="office"
            value={formData.office}
            onChange={handleFormChange}
            className="border border-black-500 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-black"
            required
          >
            <option value="">Select Office</option>
            {offices.map((office, i) => (
              <option key={i} value={office.city}>
                {office.city}
              </option>
            ))}
          </select>
        </div>

        {/* MESSAGE */}
        <div className="flex flex-col">
          <label className="mb-2 font-serif font-medium text-black">Message</label>
          <textarea
            name="message"
            value={formData.message}
            onChange={handleFormChange}
            rows={5}
            className="border border-black-500 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-black"
            required
          />
        </div>

        {/* SUBMIT BUTTON */}
        <button
          type="submit"
          className="
            col-span-1
            bg-[#000000] text-white font-sans text-base font-medium
            py-3 px-8 rounded-full shadow-lg transition-all duration-200
            hover:translate-x-0.5 hover:-translate-y-0.5 hover:shadow-none
            active:translate-y-0.5 active:translate-x-0.5 active:scale-95 active:shadow-inner
          "
        >
          Send Message
        </button>
      </motion.form>

      {/* RIGHT — IMAGE / VIDEO */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="flex-1 flex justify-center items-center"
      >
        <img
          src="/images/contactform.png"
          alt="Office illustration"
          className="w-[900vh] h-[550px] "
        />
        {/* Or use a video if needed */}
        {/* <video src="/videos/officeformvideo.mp4" autoPlay muted loop className="w-full h-auto rounded-xl shadow-lg" /> */}
      </motion.div>
    </div>
  </div>
</section>

      </section>
    </div>
  );
}
