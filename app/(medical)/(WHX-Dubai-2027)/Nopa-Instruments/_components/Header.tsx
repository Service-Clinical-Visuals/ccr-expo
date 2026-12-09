"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, ChevronDown, ClipboardList, Globe, LogIn } from "lucide-react";

interface NavLink {
  name: string;
  id: string;
  hasDropdown?: boolean;
}

const navLinks: NavLink[] = [
  { name: "Home", id: "home" },
  { name: "About Us", id: "about" },
  { name: "Our Company", id: "why-nopa", hasDropdown: true },
  { name: "Products", id: "products", hasDropdown: true },
  { name: "Services", id: "manufacturer-quality", hasDropdown: true },
  { name: "Contact", id: "contact" },
  { name: "Become a Distributor", id: "exhibitions" },
];

/**
 * Header Navigation Component
 *
 * - Tablet layout (drawer toggle) remains active through 1035px (`min-[1036px]:hidden`).
 * - Desktop navigation bar activates from 1036px onwards (`hidden min-[1036px]:flex`).
 */
const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeLink, setActiveLink] = useState("home");
  const [isVisible, setIsVisible] = useState(false);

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
      const threshold = Math.max(heroHeight - 100, 100);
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
      className={`fixed top-0 left-0 right-0 w-full z-50 bg-white shadow-md transition-all duration-500 ease-in-out ${
        isVisible
          ? "translate-y-0 opacity-100 pointer-events-auto"
          : "-translate-y-full opacity-0 pointer-events-none"
      }`}
    >
      <div className="custom-container">
        <div className="relative w-full h-[64px] sm:h-[72px] min-[1036px]:h-[80px] xl:h-[86px] min-[2500px]:h-[120px] min-[3800px]:h-[164px] flex items-center justify-between gap-4">
          {/* Left: Logo + Vertical Divider */}
          <div className="flex items-center gap-28 xl:gap-40 min-[2500px]:gap-56 shrink-0 z-10">
            <Link
              href="#home"
              onClick={(e) => handleScrollTo(e, "home")}
              className="flex items-center shrink-0 overflow-visible"
              aria-label="Nopa Instruments Home"
            >
              <img
                src="/medical/Nopa Instruments/logo.webp"
                alt="Nopa Instruments Logo"
                className="h-8 sm:h-9 min-[1036px]:h-9 xl:h-[45px] min-[2500px]:h-[68px] min-[3800px]:h-[92px] w-auto object-contain transform scale-[1.75] sm:scale-[1.85] min-[1036px]:scale-[1.95] min-[2000px]:scale-[2.1] min-[2500px]:scale-[2.25] min-[3800px]:scale-[2.5] origin-left transition-transform"
              />
            </Link>
            <div className="hidden min-[1491px]:block w-[2px] h-8 xl:h-[48px] min-[2500px]:h-[68px] min-[3800px]:h-[96px] bg-[#D9D9D9]" />
          </div>

          {/* Center: Desktop Navigation horizontally centered (1491px+) */}
          <nav className="hidden min-[1491px]:flex items-center justify-center gap-3.5 xl:gap-6 2xl:gap-8 min-[2500px]:gap-12 min-[3800px]:gap-16 absolute left-1/2 -translate-x-1/2">
            {navLinks.map((link) => {
              const isActive = activeLink === link.id;
              return (
                <a
                  key={link.name}
                  href={`#${link.id}`}
                  onClick={(e) => handleScrollTo(e, link.id)}
                  className={`navbar relative cursor-pointer py-1.5 transition-colors select-none flex items-center gap-1 whitespace-nowrap ${
                    isActive
                      ? "text-[#D20202] !font-bold"
                      : "text-[#4B5563] hover:text-[#D20202]"
                  }`}
                >
                  <span>{link.name}</span>
                  {link.hasDropdown && (
                    <ChevronDown
                      className="w-3.5 h-3.5 min-[2500px]:w-5 min-[2500px]:h-5 min-[3800px]:w-7 min-[3800px]:h-7 text-[#D20202]/50"
                      strokeWidth={2.5}
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Right: Divider + Action Icons & Login (1491px+) */}
          <div className="hidden min-[1491px]:flex items-center gap-4 xl:gap-6 min-[2500px]:gap-10 shrink-0">
            <div className="w-[2px] h-10 xl:h-[58px] min-[2500px]:h-[80px] min-[3800px]:h-[110px] bg-[#D9D9D9]" />

            <div className="flex items-center gap-2.5 min-[2500px]:gap-4 min-[3800px]:gap-6">
              <button
                type="button"
                aria-label="Inquiry List"
                className="w-10 h-9 xl:w-[48px] xl:h-[42px] min-[2500px]:w-[68px] min-[2500px]:h-[60px] min-[3800px]:w-[92px] min-[3800px]:h-[84px] rounded-[15px] min-[2500px]:rounded-[20px] border-2 border-[#D20202]/30 hover:border-[#D20202] flex items-center justify-center text-[#D20202] transition-colors cursor-pointer"
              >
                <ClipboardList className="w-5 h-5 min-[2500px]:w-7 min-[2500px]:h-7 min-[3800px]:w-10 min-[3800px]:h-10" strokeWidth={2} />
              </button>

              <button
                type="button"
                aria-label="Language"
                className="w-10 h-9 xl:w-[48px] xl:h-[42px] min-[2500px]:w-[68px] min-[2500px]:h-[60px] min-[3800px]:w-[92px] min-[3800px]:h-[84px] rounded-[15px] min-[2500px]:rounded-[20px] border-2 border-[#D20202]/30 hover:border-[#D20202] flex items-center justify-center text-[#D20202] transition-colors cursor-pointer"
              >
                <Globe className="w-5 h-5 min-[2500px]:w-7 min-[2500px]:h-7 min-[3800px]:w-10 min-[3800px]:h-10" strokeWidth={2} />
              </button>

              <Link
                href="#contact"
                onClick={(e) => handleScrollTo(e, "contact")}
                className="relative overflow-hidden group/btn h-9 xl:h-[42px] min-[2500px]:h-[60px] min-[3800px]:h-[84px] px-4 xl:px-5 min-[2500px]:px-8 min-[3800px]:px-12 bg-[#D20202] text-white rounded-[15px] min-[2500px]:rounded-[20px] flex items-center justify-center shadow-sm hover:shadow-md transition-shadow duration-300 cursor-pointer"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-0 bg-[#373737] translate-y-full group-hover/btn:translate-y-0 transition-transform duration-350 ease-out pointer-events-none"
                />
                <span className="relative z-10 flex items-center gap-2 min-[2500px]:gap-3.5">
                  <LogIn className="w-4 h-4 min-[2500px]:w-6 min-[2500px]:h-6 min-[3800px]:w-8 min-[3800px]:h-8 shrink-0" strokeWidth={2.2} />
                  <span className="button">Login</span>
                </span>
              </Link>
            </div>
          </div>

          {/* Mobile / Tablet Hamburger Toggle (active up to 1490px) */}
          <div className="min-[1491px]:hidden flex items-center">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-[#333333] hover:text-[#D20202] focus:outline-none cursor-pointer"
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

        {/* Mobile / Tablet Smooth Accordion Navigation Drawer (active up to 1490px) */}
        <div
          className={`min-[1491px]:hidden grid transition-all duration-350 ease-in-out ${
            mobileMenuOpen
              ? "grid-rows-[1fr] opacity-100 pb-6 pt-2 border-t border-gray-100"
              : "grid-rows-[0fr] opacity-0 pointer-events-none"
          }`}
        >
          <div className="overflow-hidden flex flex-col gap-4 bg-white">
            <nav className="flex flex-col space-y-2.5">
              {navLinks.map((link) => {
                const isActive = activeLink === link.id;
                return (
                  <a
                    key={link.name}
                    href={`#${link.id}`}
                    onClick={(e) => handleScrollTo(e, link.id)}
                    className={`navbar py-2 transition-colors flex items-center justify-between ${
                      isActive
                        ? "text-[#D20202] !font-bold border-l-4 border-[#D20202] pl-3"
                        : "text-[#4B5563] hover:text-[#D20202] pl-3"
                    }`}
                  >
                    <span>{link.name}</span>
                    {link.hasDropdown && (
                      <ChevronDown className="w-4 h-4 text-[#D20202]/50" />
                    )}
                  </a>
                );
              })}
            </nav>

            <div className="pt-3 border-t border-gray-100 flex items-center gap-3">
              <button
                type="button"
                aria-label="Inquiry List"
                className="w-12 h-11 rounded-[15px] border-2 border-[#D20202]/30 hover:border-[#D20202] flex items-center justify-center text-[#D20202] transition-colors cursor-pointer"
              >
                <ClipboardList className="w-5 h-5" />
              </button>
              <button
                type="button"
                aria-label="Language"
                className="w-12 h-11 rounded-[15px] border-2 border-[#D20202]/30 hover:border-[#D20202] flex items-center justify-center text-[#D20202] transition-colors cursor-pointer"
              >
                <Globe className="w-5 h-5" />
              </button>
              <Link
                href="#contact"
                onClick={(e) => handleScrollTo(e, "contact")}
                className="relative overflow-hidden group/btn flex-1 h-11 bg-[#D20202] text-white rounded-[15px] flex items-center justify-center cursor-pointer"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-0 bg-[#373737] translate-y-full group-hover/btn:translate-y-0 transition-transform duration-350 ease-out pointer-events-none"
                />
                <span className="relative z-10 flex items-center gap-2">
                  <LogIn className="w-4 h-4" />
                  <span className="button">Login</span>
                </span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
