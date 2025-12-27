"use client";
import { useState } from "react";
import { FiBriefcase, FiMapPin, FiX } from "react-icons/fi";

const jobs = [
  { title: "Frontend Developer", location: "Banglore", type: "Full-Time" },
  { title: "Backend Developer", location: "Mumbai", type: "Full-Time" },
  { title: "UI/UX Designer", location: "London", type: "Contract" },
  { title: "QA Engineer", location: "Remote", type: "Part-Time" },
  { title: "Project Manager", location: "Berlin", type: "Full-Time" },
  { title: "Graphic Designer", location: "Delhi", type: "Internship" },
  { title: "Content Writer", location: "Remote", type: "Contract" },
  { title: "SEO Specialist", location: "Hyderabad", type: "Part-Time" },
  { title: "Talent Acquisition Intern", location: "Remote", type: "Internship" },
];

export default function CareersPage() {
  const [locationFilter, setLocationFilter] = useState("All");
  const [modalJob, setModalJob] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    gender: "",
    location: "",
    experience: "",
    resume: "",
  });

  const locations = ["All", ...Array.from(new Set(jobs.map(j => j.location)))];

  const filteredJobs =
    locationFilter === "All"
      ? jobs
      : jobs.filter(job => job.location === locationFilter);

  const handleFormChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);

    setTimeout(() => {
      setSubmitted(false);
      setModalJob(null);
      setFormData({
        name: "",
        email: "",
        phone: "",
        gender: "",
        location: "",
        experience: "",
        resume: "",
      });
    }, 3000);
  };

  return (
    <div>
      <div className="px-6 md:px-12 py-14 bg-[#FAEBC4FF] min-h-screen">
        {/* Header */}
        <div className="text-center mb-14">
          <h1 className="text-5xl md:text-6xl text-black font-serif font-light mb-4">
            Careers at Dreamer-Builder
          </h1>
          <p className="text-lg font-sans text-gray-700 max-w-2xl mx-auto">
            Work with passionate minds, build meaningful digital experiences, and
            grow your career with us.
          </p>
        </div>

        {/* Location Filter */}
        <div className="flex flex-wrap text-black font-sans justify-center gap-4 mb-12">
          {locations.map(loc => (
            <button
              key={loc}
              onClick={() => setLocationFilter(loc)}
              className={`px-5 py-2 rounded-full font-medium transition ${
                locationFilter === loc
                  ? "bg-black text-white"
                  : "bg-white border border-gray-300 hover:bg-gray-100"
              }`}
            >
              {loc}
            </button>
          ))}
        </div>

        {/* Job Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredJobs.map((job, i) => (
            <div
              key={i}
              className="p-6 bg-white rounded-2xl shadow-lg hover:shadow-xl transition"
            >
              <div className="flex items-center font-sans text-gray-800 mb-3">
                <FiBriefcase className="mr-2" />
                {job.type}
              </div>

              <h2 className="text-2xl font-serif text-black font-light mb-2">
                {job.title}
              </h2>

              <div className="flex items-center text-gray-700 mb-6">
                <FiMapPin className="mr-2 text-black" />
                {job.location}
              </div>

              <button
                onClick={() => setModalJob(job.title)}
                className="mt-auto bg-[#63CFBF] text-black w-full py-2.5 font-sans rounded-full font-medium shadow-lg
                           hover:shadow-none hover:translate-y-0.5 transition-all duration-200"
              >
                Apply Now
              </button>
            </div>
          ))}
        </div>

        {/* Apply Modal */}
        {modalJob && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
            <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg p-8 relative">
              <button
                onClick={() => setModalJob(null)}
                className="absolute top-4 right-4 text-gray-400 hover:text-black"
              >
                <FiX size={22} />
              </button>

              <h2 className="text-2xl text-black font-serif text-center mb-6">
                Apply for <span className="italic">{modalJob}</span>
              </h2>

              {submitted ? (
                <p className="text-center text-lg font-medium text-green-600">
                  Your application has been submitted successfully!
                </p>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="grid grid-cols-1 md:grid-cols-2 gap-5"
                >
                  {/* Form Fields */}
                  {[
                    { label: "Full Name", name: "name", type: "text" },
                    { label: "Email", name: "email", type: "email" },
                    { label: "Phone", name: "phone", type: "text" },
                  ].map(field => (
                    <div key={field.name}>
                      <label className="text-sm text-black font-medium">{field.label}</label>
                      <input
                        name={field.name}
                        type={field.type}
                        value={formData[field.name as keyof typeof formData]}
                        onChange={handleFormChange}
                        className="w-full border text-black rounded-lg p-2 focus:ring-2 focus:ring-black outline-none"
                        required={field.type === "email" || field.name === "name"}
                      />
                    </div>
                  ))}

                  {/* Gender */}
                  <div>
                    <label className="text-sm text-black font-medium">Gender</label>
                    <select
                      name="gender"
                      value={formData.gender}
                      onChange={handleFormChange}
                      className="w-full border text-black rounded-lg p-2 focus:ring-2 focus:ring-black outline-none"
                    >
                      <option value="">Select</option>
                      <option>Male</option>
                      <option>Female</option>
                      <option>Non-binary</option>
                      <option>Prefer not to say</option>
                    </select>
                  </div>

                  {/* Location */}
                  <div>
                    <label className="text-sm text-black font-medium">Current Location</label>
                    <input
                      name="location"
                      value={formData.location}
                      onChange={handleFormChange}
                      className="w-full border text-black rounded-lg p-2 focus:ring-2 focus:ring-black outline-none"
                    />
                  </div>

                  {/* Experience */}
                  <div>
                    <label className="text-sm text-black font-medium">Experience</label>
                    <select
                      name="experience"
                      value={formData.experience}
                      onChange={handleFormChange}
                      className="w-full border text-black rounded-lg p-2 focus:ring-2 focus:ring-black outline-none"
                    >
                      <option value="">Select</option>
                      <option>0–1 Years</option>
                      <option>1–3 Years</option>
                      <option>3–5 Years</option>
                      <option>5+ Years</option>
                    </select>
                  </div>

                  {/* Resume */}
                  <div className="md:col-span-2">
                    <label className="text-sm text-black font-medium">Portfolio / Resume Link</label>
                    <input
                      name="resume"
                      value={formData.resume}
                      onChange={handleFormChange}
                      placeholder="https://"
                      className="w-full border text-black rounded-lg p-2 focus:ring-2 focus:ring-black outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="md:col-span-2 mt-4 bg-[#63CFBF] text-black font-sans py-3 rounded-full font-medium shadow-lg
                               hover:shadow-none hover:translate-y-0.5 transition-all duration-200"
                  >
                    Submit Application
                  </button>
                </form>
              )}
            </div>
          </div>
        )}
      </div>

      {/* ================= DREAMER-BUILDER STORY (VERTICAL LINE TIMELINE) ================= */}
        <div className="text-center mb-10 mt-20">
    <h2 className="text-5xl font-serif font-light text-black">
      Our Story
    </h2>
    <p className="text-lg text-gray-900 font-sans max-w-2xl mx-auto mt-4">
      How Dreamer-Builder has grown over the years, built on creativity, strategy, and collaboration.
    </p>
  </div>
      <section className="relative max-w-7xl mx-auto py-24 px-4">
    

        {/* Vertical Line */}
        <div className="absolute top-0 left-1/2 w-1 bg-black/10 h-full -translate-x-1/2 z-0"></div>
        

        {/* Content Blocks */}
        <div className="relative space-y-24 z-10">
          {[
            { title: "Built on ideas, not templates.", text: "Dreamer-Builder was founded with a simple belief — meaningful digital products are born when creativity meets intention." },
            { title: "Design that thinks.", text: "We don’t design to impress — we design to communicate. Every interface, flow, and interaction is rooted in clarity, empathy, and usability." },
            { title: "Technology with purpose.", text: "From startups to global teams, we build scalable solutions using modern technology — always aligned with real business goals." },
            { title: "People before process.", text: "At Dreamer-Builder, culture matters. We value curiosity, ownership, honesty, and long-term growth — for our clients and our team." },
            { title: "Strategy before screens.", text: "Every project begins with understanding — the business, the audience, and the problem. Screens come later. Clarity comes first." },
            { title: "Collaboration over contracts.", text: "We work as an extension of your team — transparent communication, shared ownership, and mutual respect guide every engagement." },
          ].map((block, i) => (
            <div key={i} className={`grid md:grid-cols-2 gap-12 items-center relative`}>
              <div className={i % 2 === 0 ? "md:col-start-1" : "md:col-start-2"}>
                <h2 className="text-4xl font-serif font-light text-black mb-4">{block.title}</h2>
                <p className="text-lg text-gray-700 font-sans leading-relaxed">{block.text}</p>
              </div>
              {/* Circle on the line */}
              <div className="absolute left-1/2 -translate-x-1/2 top-1/2 w-4 h-4 bg-black rounded-full -translate-y-1/2 z-10"></div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
