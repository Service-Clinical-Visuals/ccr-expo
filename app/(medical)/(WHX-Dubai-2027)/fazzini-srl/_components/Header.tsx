"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

const navLinks = [
  { name: "Home", id: "home" },
  { name: "About", id: "about" },
  { name: "Products", id: "products" },
  { name: "Quality", id: "quality" },
  { name: "News", id: "news" },
  { name: "Contact", id: "contact" },
];

const Header = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeLink, setActiveLink] = useState("home");

  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    setActiveLink(id);
    if (id === "home") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
      }
    }
    setMobileMenuOpen(false);
  };

  useEffect(() => {
    const handleScroll = () => {
      const heroEl = document.getElementById("home");
      const heroHeight = heroEl ? heroEl.offsetHeight : window.innerHeight;
      const threshold = Math.max(heroHeight - 80, 100);
      const shouldShow = window.scrollY >= threshold;
      setIsVisible(shouldShow);
      if (!shouldShow) {
        setMobileMenuOpen(false);
      }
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
      className={`fixed top-0 left-0 right-0 w-full z-50 bg-white/95 backdrop-blur-md border-b border-gray-100 shadow-md transition-all duration-500 ease-in-out ${
        isVisible
          ? "translate-y-0 opacity-100 pointer-events-auto"
          : "-translate-y-full opacity-0 pointer-events-none"
      }`}
    >
      <div className="custom-container">
        <div className="w-full h-16 sm:h-[72px] lg:h-20 min-[2500px]:h-28 min-[3800px]:h-36 flex items-center justify-between gap-4 relative">
          {/* Left: Logo */}
          <Link
            href="#home"
            onClick={(e) => handleScrollTo(e, "home")}
            className="flex items-center shrink-0 z-10"
            aria-label="Fazzini SRL Home"
          >
            <img
              src="/medical/Fazzini SRL/logo.webp"
              alt="Fazzini SRL Logo"
              className="h-8 sm:h-9 lg:h-[42px] min-[2500px]:h-16 min-[3800px]:h-24 w-auto object-contain"
            />
          </Link>

          {/* Center: Desktop Navigation (horizontally centered, active from 1036px onwards) */}
          <nav className="hidden lg:flex items-center justify-center space-x-6 xl:space-x-9 min-[2500px]:space-x-14 min-[3800px]:space-x-20 absolute left-1/2 -translate-x-1/2">
            {navLinks.map((link) => {
              const isActive = activeLink === link.id;
              return (
                <a
                  key={link.name}
                  href={`#${link.id}`}
                  onClick={(e) => handleScrollTo(e, link.id)}
                  className={`navbar py-1.5 text-center transition-colors select-none cursor-pointer ${
                    isActive
                      ? "text-[#177564] !font-bold"
                      : "text-black hover:text-[#177564] font-normal"
                  }`}
                >
                  {link.name}
                </a>
              );
            })}
          </nav>

          {/* Right: Request Quote Button (active from 1036px onwards) */}
          <div className="hidden lg:flex items-center shrink-0 z-10">
            <Link
              href="#contact"
              onClick={(e) => handleScrollTo(e, "contact")}
              className="button btn-sweep bg-[#177564] text-white px-5 py-2.5 min-[2500px]:px-8 min-[2500px]:py-4 min-[3800px]:px-12 min-[3800px]:py-5 rounded-[5px] min-[2500px]:rounded-[8px] min-[3800px]:rounded-[12px] shadow-xs hover:shadow-md hover:-translate-y-0.5 active:translate-y-0 active:scale-95 cursor-pointer"
            >
              Request Quote
            </Link>
          </div>

          {/* Mobile & Tablet Hamburger Toggle (up to 1035px) */}
          <div className="lg:hidden flex items-center">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-black hover:text-[#177564] focus:outline-none cursor-pointer transition-colors"
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6 sm:w-7 sm:h-7" />
              ) : (
                <Menu className="w-6 h-6 sm:w-7 sm:h-7" />
              )}
            </button>
          </div>
        </div>

        {/* Smooth Mobile & Tablet Navigation Dropdown */}
        <div
          className={`lg:hidden overflow-hidden transition-all duration-300 ease-out ${
            mobileMenuOpen
              ? "max-h-[420px] opacity-100 translate-y-0 pb-5 pt-2 border-t border-gray-100 pointer-events-auto"
              : "max-h-0 opacity-0 -translate-y-2 pointer-events-none"
          }`}
        >
          <div className="flex flex-col gap-4 bg-white">
            <nav className="flex flex-col space-y-2.5">
              {navLinks.map((link) => {
                const isActive = activeLink === link.id;
                return (
                  <a
                    key={link.name}
                    href={`#${link.id}`}
                    onClick={(e) => handleScrollTo(e, link.id)}
                    className={`navbar py-1.5 pl-3 transition-colors ${
                      isActive
                        ? "text-[#177564] !font-bold border-l-4 border-[#177564]"
                        : "text-black hover:text-[#177564]"
                    }`}
                  >
                    {link.name}
                  </a>
                );
              })}
            </nav>

            <Link
              href="#contact"
              onClick={(e) => handleScrollTo(e, "contact")}
              className="button btn-sweep w-full bg-[#177564] text-white py-2.5 rounded-[5px] flex items-center justify-center"
            >
              Request Quote
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
