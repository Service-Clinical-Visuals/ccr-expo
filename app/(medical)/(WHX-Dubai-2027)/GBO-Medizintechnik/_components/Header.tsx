"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, ChevronDown, Search } from "lucide-react";
import Button from "./Button";

interface NavLink {
  name: string;
  id: string;
  hasDropdown?: boolean;
}

const navLinks: NavLink[] = [
  { name: "Home", id: "home" },
  { name: "About Us", id: "about" },
  { name: "Products", id: "products", hasDropdown: true },
  { name: "OEM service range", id: "oem-solutions" },
  { name: "Career", id: "contact" },
];

/**
 * Header Navigation Component
 *
 * - Uses `min-[1036px]:` for desktop navigation so tablet (768px-1035px) keeps its dedicated drawer layout.
 * - Adapts padding/backdrop on scroll while preserving GBO's crisp white bar, divider, DE selector, search button, and Contact Us CTA.
 */
const Header = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeLink, setActiveLink] = useState("home");

  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    setActiveLink(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    } else if (id === "home") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
    setMobileMenuOpen(false);
  };

  useEffect(() => {
    const handleScroll = () => {
      const heroEl = document.getElementById("home");
      const heroHeight = heroEl ? heroEl.offsetHeight : window.innerHeight;
      const threshold = heroHeight - 80;
      setIsVisible(window.scrollY >= threshold);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 w-full z-50 transition-all duration-500 ease-in-out bg-white/95 backdrop-blur-md shadow-md border-b border-gray-200/80 py-2.5 sm:max-[1035px]:py-3 min-[1036px]:py-3.5 min-[2500px]:py-5 min-[3800px]:py-7 ${
        isVisible
          ? "translate-y-0 opacity-100 pointer-events-auto"
          : "-translate-y-full opacity-0 pointer-events-none"
      }`}
    >
      <div className="custom-container">
        <div className="relative w-full flex items-center justify-between gap-4">
          {/* Left: Logo */}
          <Link
            href="#home"
            onClick={(e) => handleScrollTo(e, "home")}
            className="flex items-center shrink-0 z-10 overflow-visible"
            aria-label="GBO Medizintechnik Home"
          >
            <img
              src="/medical/GBO%20Medizintechnik/logo.webp"
              alt="GBO Medizintechnik Logo"
              className="h-8 sm:max-[1035px]:h-9 md:max-[1035px]:h-10 min-[1036px]:h-11 min-[2000px]:h-14 min-[2500px]:h-[72px] min-[3800px]:h-[110px] w-auto object-contain transform scale-150 sm:scale-[1.65] min-[1036px]:scale-[1.85] min-[2500px]:scale-[2] min-[3800px]:scale-[2.2] origin-left transition-transform"
            />
          </Link>

          {/* Center: Desktop/Laptop Navigation (1036px+) - Horizontally Centered */}
          <nav className="hidden min-[1036px]:flex items-center justify-center gap-5 xl:gap-8 2xl:gap-10 min-[2500px]:gap-14 min-[3800px]:gap-20 absolute left-1/2 -translate-x-1/2">
            {navLinks.map((link) => {
              const isActive = activeLink === link.id;
              return (
                <a
                  key={link.name}
                  href={`#${link.id}`}
                  onClick={(e) => handleScrollTo(e, link.id)}
                  className={`navbar relative cursor-pointer py-1 transition-colors select-none flex items-center gap-1 whitespace-nowrap ${
                    isActive
                      ? "text-[#EC6707] !font-bold"
                      : "text-[#4A4A4A] hover:text-[#EC6707]"
                  }`}
                >
                  <span>{link.name}</span>
                  {link.hasDropdown && (
                    <ChevronDown
                      className="w-4 h-4 min-[2500px]:w-6 min-[2500px]:h-6 min-[3800px]:w-8 min-[3800px]:h-8 text-[#EC6707]"
                      strokeWidth={2.2}
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Right: Divider, Language Selector, Search Icon, Contact Us CTA (1036px+) */}
          <div className="hidden min-[1036px]:flex items-center gap-3 xl:gap-5 min-[2500px]:gap-8 min-[3800px]:gap-12 shrink-0">
            <div className="w-[2px] h-10 min-[2500px]:h-14 min-[3800px]:h-20 bg-[#EFEFEF] rounded-full" />

            {/* Language Selector (DE) */}
            <button
              type="button"
              className="inline-flex items-center gap-1.5 min-[2500px]:gap-2.5 min-[3800px]:gap-4 cursor-pointer group"
              aria-label="Language: German"
            >
              <span className="inline-flex flex-col w-6 h-4 min-[2500px]:w-9 min-[2500px]:h-6 min-[3800px]:w-12 min-[3800px]:h-8 rounded-[2px] overflow-hidden border border-gray-200 shrink-0">
                <span className="w-full h-1/3 bg-[#111111]" />
                <span className="w-full h-1/3 bg-[#DD0000]" />
                <span className="w-full h-1/3 bg-[#FFCE00]" />
              </span>
              <span className="navbar !font-bold text-[#333333] group-hover:text-[#EA8C2B] transition-colors">
                DE
              </span>
              <ChevronDown
                className="w-3.5 h-3.5 min-[2500px]:w-5 min-[2500px]:h-5 min-[3800px]:w-7 min-[3800px]:h-7 text-[#EA8C2B]"
                strokeWidth={2.5}
              />
            </button>

            {/* Search Circle Button */}
            <button
              type="button"
              aria-label="Search"
              className="w-9 h-9 xl:w-10 xl:h-10 min-[2500px]:w-14 min-[2500px]:h-14 min-[3800px]:w-20 min-[3800px]:h-20 rounded-full bg-[#EFEFEF] hover:bg-gray-200 flex items-center justify-center text-[#333333] transition-colors cursor-pointer shrink-0"
            >
              <Search className="w-4 h-4 min-[2500px]:w-6 min-[2500px]:h-6 min-[3800px]:w-9 min-[3800px]:h-9" />
            </button>

            {/* Contact Us CTA */}
            <Button
              text="Contact Us"
              href="#contact"
              variant="primary"
              showIcon={true}
            />
          </div>

          {/* Mobile & Tablet Hamburger Toggle (up to 1035px) */}
          <div className="min-[1036px]:hidden flex items-center gap-3">
            <button
              type="button"
              aria-label="Search"
              className="w-9 h-9 rounded-full bg-[#EFEFEF] flex items-center justify-center text-[#333333]"
            >
              <Search className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-[#333333] hover:text-[#EA8C2B] focus:outline-none cursor-pointer"
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile & Tablet Navigation Drawer (up to 1035px) with smooth dropdown animation */}
        <div
          className={`min-[1036px]:hidden overflow-hidden transition-all duration-300 ease-in-out ${
            mobileMenuOpen
              ? "max-h-[520px] opacity-100 translate-y-0 mt-3 pointer-events-auto"
              : "max-h-0 opacity-0 -translate-y-2 mt-0 pointer-events-none"
          }`}
        >
          <div className="bg-white rounded-2xl shadow-2xl p-5 border border-gray-100 flex flex-col gap-4">
            <nav className="flex flex-col space-y-3">
              {navLinks.map((link) => {
                const isActive = activeLink === link.id;
                return (
                  <a
                    key={link.name}
                    href={`#${link.id}`}
                    onClick={(e) => handleScrollTo(e, link.id)}
                    className={`navbar py-1.5 transition-colors flex items-center justify-between ${
                      isActive
                        ? "text-[#EC6707] !font-bold border-l-4 border-[#EC6707] pl-3"
                        : "text-[#4A4A4A] hover:text-[#EC6707] pl-3"
                    }`}
                  >
                    <span>{link.name}</span>
                    {link.hasDropdown && <ChevronDown className="w-4 h-4 text-[#EC6707]" />}
                  </a>
                );
              })}
            </nav>

            <div className="pt-3 border-t border-gray-100 flex items-center justify-between gap-4">
              <div className="inline-flex items-center gap-2">
                <span className="inline-flex flex-col w-6 h-4 rounded-[2px] overflow-hidden border border-gray-200">
                  <span className="w-full h-1/3 bg-[#111111]" />
                  <span className="w-full h-1/3 bg-[#DD0000]" />
                  <span className="w-full h-1/3 bg-[#FFCE00]" />
                </span>
                <span className="navbar !font-bold text-[#333333]">DE</span>
              </div>

              <Button
                text="Contact Us"
                href="#contact"
                onClick={() => setMobileMenuOpen(false)}
                variant="primary"
                showIcon={true}
              />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
