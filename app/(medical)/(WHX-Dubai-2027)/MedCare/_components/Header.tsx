"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import Button from "./Button";

interface NavLink {
  name: string;
  id: string;
}

const navLinks: NavLink[] = [
  { name: "Home", id: "home" },
  { name: "About", id: "about" },
  { name: "Product", id: "products" },
  { name: "Production", id: "production" },
  { name: "Exhibitions", id: "exhibitions" },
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
      const threshold = Math.max(0, heroHeight - 80);
      setIsVisible(window.scrollY >= threshold);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 w-full z-50 bg-white border-b border-gray-100 shadow-xs transition-all duration-500 ease-in-out ${isVisible
          ? "translate-y-0 opacity-100 pointer-events-auto"
          : "-translate-y-full opacity-0 pointer-events-none"
        }`}
    >
      <div className="custom-container">
        <div className="w-full h-[68px] sm:h-[74px] lg:h-[80px] twok:h-[96px] uw:h-[116px] fk:h-[152px] flex items-center justify-between gap-4 relative">
          {/* Left: Logo */}
          <Link
            href="#home"
            onClick={(e) => handleScrollTo(e, "home")}
            className="flex items-center shrink-0 z-10 overflow-visible"
            aria-label="MedCare Solutions Home"
          >
            <img
              src="/medical/MedCare/logo.webp"
              alt="MedCare Solutions Logo"
              className="h-12 sm:h-14 lg:h-[62px] twok:h-[76px] uw:h-[92px] fk:h-[124px] w-auto object-contain transform scale-120 sm:scale-125 twok:scale-130 uw:scale-135 fk:scale-145 origin-left transition-transform"
            />
          </Link>

          {/* Center: Laptop & Desktop Navigation (>=1036px) */}
          <nav className="hidden lg:flex items-center justify-center gap-7 xl:gap-10 uw:gap-14 fk:gap-20 absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
            {navLinks.map((link) => {
              const isActive = activeLink === link.id;
              return (
                <a
                  key={link.name}
                  href={`#${link.id}`}
                  onClick={(e) => handleScrollTo(e, link.id)}
                  className={`navbar inline-flex items-center justify-center text-center cursor-pointer py-1.5 transition-colors select-none whitespace-nowrap ${isActive
                      ? "text-black font-semibold"
                      : "text-black/80 hover:text-[#2B3A67] font-normal"
                    }`}
                >
                  {link.name}
                </a>
              );
            })}
          </nav>

          {/* Right: Request Quote CTA (>=1036px) */}
          <div className="hidden lg:flex items-center shrink-0 z-10">
            <Button text="Request Quote" href="#contact" />
          </div>

          {/* Mobile & Tablet Hamburger Toggle (<=1035px) */}
          <div className="lg:hidden flex items-center">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-black hover:text-[#2B3A67] focus:outline-none cursor-pointer"
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6 sm:w-7 sm:h-7" />
              ) : (
                <Menu className="w-6 h-6 sm:w-7 sm:h-7" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile & Tablet Smooth Dropdown Drawer (<=1035px) */}
        <div
          className={`lg:hidden overflow-hidden bg-white flex flex-col gap-4 transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] ${mobileMenuOpen
              ? "max-h-[480px] opacity-100 translate-y-0 pb-5 pt-2 border-t border-gray-100"
              : "max-h-0 opacity-0 -translate-y-2 pointer-events-none"
            }`}
        >
          <nav className="flex flex-col space-y-2.5">
            {navLinks.map((link) => {
              const isActive = activeLink === link.id;
              return (
                <a
                  key={link.name}
                  href={`#${link.id}`}
                  onClick={(e) => handleScrollTo(e, link.id)}
                  className={`navbar py-1.5 pl-3 transition-colors ${isActive
                      ? "text-[#2B3A67] font-semibold border-l-4 border-[#2B3A67]"
                      : "text-black/80 hover:text-[#2B3A67]"
                    }`}
                >
                  {link.name}
                </a>
              );
            })}
          </nav>

          <div className="pt-2 border-t border-gray-100">
            <Button text="Request Quote" href="#contact" className="w-full" />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
