"use client";

import { useState, useEffect } from "react";
import {Menu} from "lucide-react";
import MobileMenu from "./MobileMenu";
import Logo_BrandIdentity from "./Logo_BrandIdentity";
import DesktopNavigations from "./DesktopNavigations";
import CTAButton from "./CTAButton";


const navLinks = [
    { name: "About Founder", href: "#about" },
    { name: "Faculty", href: "#faculty" },
    { name: "Contact", href: "#contact" },
  ];

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  

  useEffect(() => {
    const handleScroll = () => {
      // Scroll Progress calculation
      const totalScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      const currentScroll = window.scrollY;
      if (totalScroll > 0) {
        setScrollProgress((currentScroll / totalScroll) * 100);
      }

      setIsScrolled(window.scrollY > 20);

      // Active section calculation
      const sections = [
        "hero",
        "about",
        "why-us",
        "courses",
        "faculty",
        "results",
        "gallery",
        "testimonials",
        "contact",
      ];
      const scrollPosition = window.scrollY + 200;

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }

    return () => {
      document.body.style.overflow = "auto";
    };
  }, [mobileMenuOpen]);

  return (
    <>
      {/* Scroll Progress Indicator Bar */}
      <div
        className="fixed top-0 left-0 right-0 h-1 bg-maroon-700 z-50 transition-all duration-150"
        style={{ width: `${scrollProgress}%` }}
        aria-hidden="true"
      />


      {/* Primary Sticky Header */}
      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${
          isScrolled
            ? "bg-white/45 backdrop-blur-md shadow-md py-3 border-b border-maroon-100"
            : "bg-white py-4 border-b border-gray-100"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo & Brand Identity */}
        <Logo_BrandIdentity/>


        <div className="flex gap-5 ">
           <DesktopNavigations navLinks={navLinks} activeSection={activeSection}/>

          <CTAButton/>
        </div>

          {/* Mobile Menu Toggle Button */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-gray-700 hover:text-maroon-700 hover:bg-maroon-50 focus:outline-none"
              aria-label="Toggle Navigation Menu"
            >
              {!mobileMenuOpen && <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Slide-Out Navigation Drawer */}
        {mobileMenuOpen && (
         <MobileMenu navLinks={navLinks} setMobileMenuOpen={setMobileMenuOpen} mobileMenuOpen={mobileMenuOpen}/>
        )}
      </header>
    </>
  );
}
