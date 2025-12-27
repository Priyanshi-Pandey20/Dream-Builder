import React from "react";
import { FaLinkedinIn, FaFacebookF } from "react-icons/fa";

export default function CustomFooter() {
  return (
    <footer className="w-full bg-[#FAF7F2] pt-20 pb-10 border-t border-black/20">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12">
        {/* Left Section */}
        <div>
          <h2 className=" text-5xl md:text-7xl lg:text-[20px] font-serif font-light text-black leading-tight mb-1 mt-2 ">
            DREAMER BUILDER
          </h2>
          <p className=" font-serif font-light text-gray-800 text-sm mt-6 mb-6">
            Dream boldly. Build fearlessly.
            <br />
            Your journey starts here.
          </p>
          <div className="flex flex-col gap-3 w-full">
            {[
              "My guide",
              "Log in",
              "Upload Files Securely",
              "Claw machine game",
            ].map((item, index) => (
              <button
                key={index}
                className="bg-[#63CFBF] border-2 border-black rounded-full font-sans  
                 px-4 py-1.5 text-sm font-medium py-2 px-4 text-black
                 flex items-center justify-between 
                 w-full shadow-[0px_4px_0px_#000] 
                 hover:-translate-x-1 hover:shadow-none duration-200"
              >
                {item}
                <span className="transition-transform duration-200 group-hover:-translate-y-1 group-hover:translate-x-1">
                  →
                </span>
              </button>
            ))}
          </div>
        </div>
        {/* Services */}
        <div>
          <h3 className="text-5xl md:text-7xl lg:text-[20px] font-serif font-light text-gray-800 leading-tight mb-1 mt-2 border-b border-black/20 pb-2 italic ">
            Services
          </h3>
          <ul className=" max-w-2xl mx-auto text-sm text-gray-900 space-y-2 ">
            <li>Vision Planning</li>
            <li>Skill Mapping</li>
            <li>Project Execution</li>
            <li>Career Sustainability</li>
            <li>Long-Term Growth Strategy</li>
          </ul>
          <h3 className="text-5xl md:text-7xl lg:text-[20px] font-serif font-light text-gray-800 leading-tight mb-1 mt-6 border-b border-black/20 pb-2 italic ">
            Products
          </h3>
          <ul className=" max-w-2xl mx-auto text-sm text-gray-900 space-y-2 ">
            <li>Vision Planning</li>
            <li>Skill Mapping</li>
            <li>Project Execution</li>
            <li>Career Sustainability</li>
            <li>Long-Term Growth Strategy</li>
          </ul>
        </div>

        {/* Education */}
        <div>
          <h3 className="text-5xl md:text-7xl lg:text-[20px] font-serif font-light text-gray-800 leading-tight mb-1 mt-2 border-b border-black/20 pb-2 italic ">
            Education
          </h3>
          <ul className="max-w-2xl mx-auto text-sm text-gray-900 space-y-2 ">
            <li>Dreamer Insights</li>
            <li>Builder’s Toolbox</li>
            <li>Current Rates & Market Conditions</li>
          </ul>

          <h3 className="text-5xl md:text-7xl lg:text-[20px] font-serif font-light text-gray-800 leading-tight mb-1 mt-6 border-b border-black/20 pb-2 italic ">
            Virtual Office
          </h3>
          <ul className="max-w-2xl mx-auto text-sm text-gray-900 space-y-2 ">
            <li>Front Desk</li>
          </ul>
          <h3 className="text-5xl md:text-7xl lg:text-[20px] font-serif font-light text-gray-800 leading-tight mb-2 mt-6 border-b border-black/20 pb-2 italic ">
            About
          </h3>
          <ul className="max-w-2xl mx-auto text-sm text-gray-900 space-y-2 ">
            <li>About Dreamer-Builder</li>
            <li>Meet Your Team</li>
            <li>Testimonals</li>
            <li>FAQs</li>
            <li>Meet Angie</li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-5xl md:text-7xl lg:text-[20px] font-serif font-light text-gray-800 leading-tight mb-1 mt-2 border-b border-black/20 pb-2 italic ">
            Contact
          </h3>
          <p className="max-w-2xl mx-auto text-sm text-gray-900 space-y-2 ">
            Email: service@dreambuilder.com
          </p>
          <p className="max-w-2xl mx-auto text-sm text-gray-900 space-y-2 ">
            Phone: (480) 939-8300
          </p>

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
            <img
              src="/images/lastlogo.svg"
              alt="Facebook Image"
              className="w-20 h-15 object-contain"
            />
          </div>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="max-w-xl max-sm text-sm text-gray-900 space-y-2 ml-5">
        <p>Copyright © 2025, Dreamer Builder. All Rights Reserved.</p>
        <p>
          <span className="underline cursor-pointer">Terms of Use</span> |{" "}
          <span className="underline cursor-pointer">Privacy Policy</span> |{" "}
          <span className="underline cursor-pointer">
            For California Residents
          </span>
        </p>
      </div>
    </footer>
  );
}
