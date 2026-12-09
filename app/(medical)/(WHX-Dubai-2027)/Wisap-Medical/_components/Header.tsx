"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, ArrowRight } from "lucide-react";

interface NavLink {
  name: string;
  id: string;
}

const navLinks: NavLink[] = [
  { name: "Home", id: "home" },
  { name: "About us", id: "about" },
  { name: "Products", id: "products" },
  { name: "Company", id: "company" },
  { name: "Downloads", id: "downloads" },
];

/**
 * Header Navigation Component
 *
 * ARCHITECTURAL REFERENCE (Inogen methodology):
 * - Fixed top white navigation bar with responsive height and logo scaling.
 * - Tablet layout (<=1035px) uses the mobile/tablet drawer; desktop nav activates at 1036px (`min-[1036px]:flex`).
 * - Smooth section scrolling with active link highlighting (`#4CA42F`).
 */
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
      const threshold = Math.max(heroHeight - 100, 120);
      setIsVisible(window.scrollY >= threshold);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 w-full z-50 bg-white/95 backdrop-blur-md shadow-md border-b border-[#E5E7EB] transition-all duration-500 ease-in-out ${
        isVisible
          ? "translate-y-0 opacity-100 pointer-events-auto"
          : "-translate-y-full opacity-0 pointer-events-none"
      }`}
    >
      <div className="custom-container">
        <div className="w-full h-[72px] sm:h-[82px] min-[1036px]:h-[96px] min-[2500px]:h-[136px] min-[3800px]:h-[180px] flex items-center justify-between gap-4 relative">
          {/* Left: WISAP Logo */}
          <Link
            href="#home"
            onClick={(e) => handleScrollTo(e, "home")}
            className="flex items-center shrink-0 z-10"
            aria-label="WISAP Medical Home"
          >
            <img
              src="/medical/Wisap Medical/logo.webp"
              alt="WISAP Medical Logo"
              className="h-8 sm:h-9 md:h-10 min-[1036px]:h-11 min-[2500px]:h-[68px] min-[3800px]:h-[96px] w-auto object-contain"
            />
          </Link>

          {/* Center: Desktop Navigation (>=1036px) */}
          <nav className="hidden min-[1036px]:flex items-center justify-center space-x-7 xl:space-x-10 min-[2500px]:space-x-14 min-[3800px]:space-x-20 absolute left-1/2 -translate-x-1/2">
            {navLinks.map((link) => {
              const isActive = activeLink === link.id;
              return (
                <a
                  key={link.name}
                  href={`#${link.id}`}
                  onClick={(e) => handleScrollTo(e, link.id)}
                  className={`navbar relative cursor-pointer py-1.5 transition-colors select-none whitespace-nowrap ${
                    isActive
                      ? "text-[#4CA42F] !font-semibold"
                      : "text-[#202020] hover:text-[#4CA42F] font-normal"
                  }`}
                >
                  {link.name}
                </a>
              );
            })}
          </nav>

          {/* Right: Contact Us Button (>=1036px) */}
          <div className="hidden min-[1036px]:flex items-center shrink-0 z-10">
            <Link
              href="#contact"
              onClick={(e) => handleScrollTo(e, "contact")}
              className="relative overflow-hidden inline-flex items-center justify-center gap-2.5 min-[2500px]:gap-4 min-[3800px]:gap-5 border border-[#202020] text-[#202020] hover:text-white rounded-[10px] min-[2500px]:rounded-[14px] min-[3800px]:rounded-[18px] px-5 py-2 min-[2500px]:px-8 min-[2500px]:py-3.5 min-[3800px]:px-11 min-[3800px]:py-5 transition-colors duration-300 ease-out group/btn cursor-pointer"
            >
              <span
                aria-hidden="true"
                className="absolute inset-0 bg-[#202020] translate-y-full group-hover/btn:translate-y-0 transition-transform duration-300 ease-out z-0"
              />
              <span className="button whitespace-nowrap relative z-10">Contact Us</span>
              <ArrowRight
                className="relative z-10 w-4 h-4 min-[2500px]:w-6 min-[2500px]:h-6 min-[3800px]:w-8 min-[3800px]:h-8 shrink-0"
                strokeWidth={1.5}
              />
            </Link>
          </div>

          {/* Mobile & Tablet Hamburger Button (<=1035px) */}
          <div className="min-[1036px]:hidden flex items-center">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-[#202020] hover:text-[#4CA42F] focus:outline-none cursor-pointer"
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

        {/* Mobile & Tablet Smooth Navigation Drawer (<=1035px) */}
        <div
          className={`min-[1036px]:hidden grid transition-all duration-300 ease-out ${
            mobileMenuOpen
              ? "grid-rows-[1fr] opacity-100"
              : "grid-rows-[0fr] opacity-0 pointer-events-none"
          }`}
        >
          <div className="overflow-hidden">
            <div className="pb-5 pt-2 bg-white border-t border-gray-100 flex flex-col gap-4">
              <nav className="flex flex-col space-y-2">
                {navLinks.map((link) => {
                  const isActive = activeLink === link.id;
                  return (
                    <a
                      key={link.name}
                      href={`#${link.id}`}
                      onClick={(e) => handleScrollTo(e, link.id)}
                      className={`navbar py-2 px-3 rounded-lg transition-colors ${
                        isActive
                          ? "text-[#4CA42F] font-semibold bg-[#4CA42F]/5 border-l-4 border-[#4CA42F]"
                          : "text-[#202020] hover:text-[#4CA42F]"
                      }`}
                    >
                      {link.name}
                    </a>
                  );
                })}
              </nav>

              <div className="pt-2 border-t border-gray-100">
                <Link
                  href="#contact"
                  onClick={(e) => handleScrollTo(e, "contact")}
                  className="relative overflow-hidden w-full border border-[#202020] text-[#202020] hover:text-white rounded-[10px] py-2.5 flex items-center justify-center gap-2 transition-colors duration-300 group/btn cursor-pointer"
                >
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 bg-[#202020] translate-y-full group-hover/btn:translate-y-0 transition-transform duration-300 ease-out z-0"
                  />
                  <span className="button relative z-10">Contact Us</span>
                  <ArrowRight className="w-4 h-4 relative z-10" strokeWidth={1.5} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
