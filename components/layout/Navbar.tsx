"use client";

import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";
import { HiOutlineQuestionMarkCircle } from "react-icons/hi";
import MegaDropdown from "../ui/MegaDropdown";
import { useEffect, useState } from "react";

export default function Navbar() {
  const primaryButtonColor = "#63CFBF";
  const customShadow = "4px 4px 0px 0px rgba(0, 0, 0, 1)";

  const [scrolled, setScrolled] = useState(false);

  // --- DROPDOWN DEFINITIONS ---
  const servicesCategories = [
    {
      title: "Core Offerings",
      items: [
        {
          label: "Bespoke Web Design",
          href: "/services/web-design",
          imagePath: "/images/BespokeWebDesign.png",
        },
        {
          label: "Full Stack Development",
          href: "/services/development",
          imagePath: "/images/FullStackDevelopment.png",
        },
        {
          label: "Scalable E-commerce",
          href: "/services/e-commerce",
          imagePath: "/images/ScalableECommerce.png",
        },
      ],
    },
    {
      title: "Support & Strategy",
      items: [
        { label: "Digital Strategy", href: "/services/digital-strategy" },
        { label: "Maintenance & Support", href: "/services/support" },
        { label: "UX/UI Consulting", href: "/services/consulting" },
      ],
    },
  ];

  const portfolioCategories = [
    {
      title: "Our Work",
      items: [
        {
          label: "View All Case Studies",
          href: "/portfolio/case-studies",
          imagePath: "/images/ViewAll.png",
        },
        {
          label: "Featured Live Projects",
          href: "/portfolio/live-projects",
          imagePath: "/images/FeatureLiveStories.png",
        },
        {
          label: "Design Mockups",
          href: "/portfolio/mockups",
          imagePath: "/images/MockUps.png",
        },
      ],
    },
    {
      title: "Client Feedback",
      items: [
        { label: "Testimonials", href: "/portfolio/testimonials" },
        { label: "Awards & Recognition", href: "/portfolio/awards" },
      ],
    },
  ];

  const aboutCategories = [
    {
      title: "Company",
      items: [
        {
          label: "Our Story & Vision",
          href: "/about/story",
          imagePath: "/images/OurStory.png",
        },
        {
          label: "Meet the Leadership",
          href: "/about/leadership",
          imagePath: "/images/Leader.png",
        },
        {
          label: "Office Locations",
          href: "/about/locations",
          imagePath: "/images/Offices.png",
        },
      ],
    },
    {
      title: "Join Us",
      items: [
        { label: "Current Openings", href: "/about/careers" },
        { label: "Internship Programs", href: "/about/internships" },
      ],
    },
  ];


  const contactcategories = [
    {
      title: "Contact",
      items: [{ label: "Contact", href: "/contact" }],
    },
  ];

  // --- SCROLL DETECTION ---
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 0);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 bg-white transition-shadow duration-300 ${
        scrolled
          ? "shadow-md border-b border-gray-200"
          : "shadow-none border-none"
      }`}
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center py-4 px-6 lg:px-12">
        {/* Logo */}
        <Link
          href="/"
          className="flex-shrink-0 text-black text-2xl md:text-3xl lg:text-4xl font-serif font-light tracking-tight"
        >
          Dreamer-Builder
        </Link>

        {/* Navigation Links */}
        <ul className="hidden lg:flex flex-row gap-8 items-center font-sans text-sm font-medium text-black">
          <li>
            <Link href="/" className="hover:text-[#63CFBF] transition-colors">
              Home
            </Link>
          </li>
          <li className="relative group">
            <Link
              href="#services"
              className="hover:text-[#63CFBF] transition-colors"
            >
              Services
            </Link>
            <MegaDropdown categories={servicesCategories} />
          </li>
          <li className="relative group">
            <Link
              href="#portfolio"
              className="hover:text-[#63CFBF] transition-colors"
            >
              Portfolio
            </Link>
            <MegaDropdown categories={portfolioCategories} />
          </li>
         
          <li className="relative group">
            <Link
              href="#about"
              className="hover:text-[#63CFBF] transition-colors"
            >
              About
            </Link>
            <MegaDropdown categories={aboutCategories} />
          </li>
          <li>
            <Link
              href="/contact"
              className="hover:text-[#63CFBF] transition-colors"
            >
              Contact
            </Link>
          </li>
        </ul>

        {/* CTA + Help */}
        <div className="flex items-center gap-3">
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

          <button
            onClick={() => console.log("Help icon clicked")}
            className="p-2 rounded-full transition-all duration-200 hover:translate-x-0.5 hover:-translate-y-0.5 hover:shadow-none"
            style={{
              backgroundColor: primaryButtonColor,
              boxShadow: customShadow,
            }}
          >
            <HiOutlineQuestionMarkCircle className="h-6 w-6 text-black" />
          </button>
        </div>
      </div>
    </nav>
  );
}
