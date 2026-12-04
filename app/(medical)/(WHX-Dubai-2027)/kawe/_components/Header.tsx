"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, Search } from "lucide-react";

interface NavLink {
  name: string;
  id: string;
}

const navLinks: NavLink[] = [
  { name: "Home", id: "home" },
  { name: "Company", id: "about" },
  { name: "Products", id: "products" },
  { name: "Catalogue", id: "standards" },
  { name: "Infothek", id: "infothek" },
  { name: "Service", id: "illumination" },
  { name: "Contact", id: "contact" },
];

/**
 * KaWe Header Navigation
 *
 * - Initially invisible while the user is inside the Hero section.
 * - Appears fixed at the top once the user scrolls to the end of the Hero section.
 * - Nav links are horizontally centered (`absolute left-1/2 -translate-x-1/2`) and use `.navbar` (same size as normal paragraph text).
 * - Desktop layout activates at `min-[1036px]` (keeping tablet layout active 768px-1035px).
 */
const Header = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeLink, setActiveLink] = useState("home");
  const [searchQuery, setSearchQuery] = useState("");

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
      const threshold = Math.max(heroHeight - 80, 100);

      if (window.scrollY >= threshold) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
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
      className={`fixed top-0 left-0 right-0 w-full z-50 bg-white shadow-md border-b border-gray-100 transition-all duration-500 ease-in-out ${
        isVisible
          ? "translate-y-0 opacity-100 pointer-events-auto"
          : "-translate-y-full opacity-0 pointer-events-none"
      }`}
    >
      <div className="custom-container">
        <div className="relative w-full h-[76px] sm:h-[84px] min-[1036px]:h-[93px] min-[2500px]:h-[130px] min-[3800px]:h-[175px] flex items-center justify-between gap-4">
          {/* Left: KaWe Logo */}
          <Link
            href="#home"
            onClick={(e) => handleScrollTo(e, "home")}
            className="flex items-center shrink-0 z-10 overflow-visible"
            aria-label="KaWe Home"
          >
            <img
              src="/medical/kawe/logo.webp"
              alt="KaWe Logo"
              className="h-12 sm:h-14 min-[1036px]:h-[74px] min-[2500px]:h-[105px] min-[3800px]:h-[140px] w-auto object-contain transform scale-110 sm:scale-115 min-[2000px]:scale-120 min-[2500px]:scale-125 min-[3800px]:scale-135 origin-left transition-transform"
            />
          </Link>

          {/* Center: Desktop Navigation (>= 1036px) - Horizontally Centered */}
          <nav className="hidden min-[1036px]:flex items-center justify-center gap-6 xl:gap-9 min-[2500px]:gap-14 min-[3800px]:gap-20 h-full absolute left-1/2 -translate-x-1/2">
            {navLinks.map((link) => {
              const isActive = activeLink === link.id;
              return (
                <a
                  key={link.name}
                  href={`#${link.id}`}
                  onClick={(e) => handleScrollTo(e, link.id)}
                  className={`navbar relative h-full flex items-center px-2 transition-colors select-none cursor-pointer whitespace-nowrap ${
                    isActive
                      ? "text-black font-semibold"
                      : "text-black/80 hover:text-[#0095EB] font-normal"
                  }`}
                >
                  {/* Top Blue Triangle Indicator */}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute top-0 left-1/2 -translate-x-1/2 w-0 h-0 border-l-[12px] border-l-transparent border-r-[12px] border-r-transparent border-t-[10px] border-t-[#0095EB] min-[2500px]:border-l-[16px] min-[2500px]:border-r-[16px] min-[2500px]:border-t-[14px]"
                    />
                  )}

                  <span>{link.name}</span>

                  {/* Bottom Blue Bar Indicator */}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute bottom-0 left-0 right-0 h-[3px] min-[2500px]:h-[4px] bg-[#009FE3]"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Right: Search & Language Selector (>= 1036px) */}
          <div className="hidden min-[1036px]:flex items-center gap-3 min-[2500px]:gap-5 shrink-0 z-10">
            <form
              onSubmit={(e) => e.preventDefault()}
              className="flex items-center bg-white border border-[#00B9FF] rounded-[5px] min-[2500px]:rounded-[8px] px-3 py-1.5 min-[2500px]:px-5 min-[2500px]:py-2.5 w-[180px] xl:w-[222px] min-[2500px]:w-[320px] min-[3800px]:w-[420px]"
            >
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search here.."
                aria-label="Search"
                className="w-full bg-transparent text-sm xl:text-base min-[2500px]:text-xl min-[3800px]:text-2xl font-primary font-semibold text-black placeholder:text-black/60 focus:outline-none"
              />
              <button
                type="submit"
                aria-label="Submit search"
                className="text-[#9D9D9D] hover:text-[#009FE3] transition-colors shrink-0 ml-1 cursor-pointer"
              >
                <Search className="w-4 h-4 min-[2500px]:w-6 min-[2500px]:h-6 min-[3800px]:w-8 min-[3800px]:h-8" />
              </button>
            </form>

            {/* English Language Badge */}
            <div
              className="flex items-center justify-center border border-[#00B9FF] rounded-[5px] min-[2500px]:rounded-[8px] px-2.5 py-1.5 min-[2500px]:px-4 min-[2500px]:py-2.5 h-[36px] min-[2500px]:h-[52px] min-[3800px]:h-[68px] shrink-0"
              title="English"
            >
              <svg
                viewBox="0 0 60 30"
                className="w-7 h-5 min-[2500px]:w-10 min-[2500px]:h-7 min-[3800px]:w-14 min-[3800px]:h-9 rounded-[2px]"
                aria-label="English"
              >
                <clipPath id="uk-clip">
                  <rect width="60" height="30" />
                </clipPath>
                <g clipPath="url(#uk-clip)">
                  <rect width="60" height="30" fill="#012169" />
                  <path d="M0,0 L60,30 M60,0 L0,30" stroke="#FFFFFF" strokeWidth="6" />
                  <path d="M0,0 L60,30 M60,0 L0,30" stroke="#C8102E" strokeWidth="2" />
                  <path d="M30,0 V30 M0,15 H60" stroke="#FFFFFF" strokeWidth="10" />
                  <path d="M30,0 V30 M0,15 H60" stroke="#C8102E" strokeWidth="6" />
                </g>
              </svg>
            </div>
          </div>

          {/* Mobile & Tablet Hamburger Toggle (< 1036px) */}
          <div className="min-[1036px]:hidden flex items-center z-10">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-gray-800 hover:text-[#009FE3] focus:outline-none cursor-pointer"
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

        {/* Mobile & Tablet Navigation Drawer (< 1036px) */}
        {mobileMenuOpen && (
          <div className="min-[1036px]:hidden pb-5 pt-2 border-t border-gray-100 flex flex-col gap-4">
            <nav className="flex flex-col space-y-2">
              {navLinks.map((link) => {
                const isActive = activeLink === link.id;
                return (
                  <a
                    key={link.name}
                    href={`#${link.id}`}
                    onClick={(e) => handleScrollTo(e, link.id)}
                    className={`navbar py-2 px-3 rounded-md transition-colors ${
                      isActive
                        ? "text-[#009FE3] font-semibold bg-[#F8F9FF] border-l-4 border-[#009FE3]"
                        : "text-gray-800 hover:text-[#009FE3]"
                    }`}
                  >
                    {link.name}
                  </a>
                );
              })}
            </nav>

            <form
              onSubmit={(e) => e.preventDefault()}
              className="flex items-center bg-white border border-[#00B9FF] rounded-[5px] px-3 py-2"
            >
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search here.."
                aria-label="Search"
                className="w-full bg-transparent text-sm font-primary font-semibold text-black placeholder:text-black/60 focus:outline-none"
              />
              <Search className="w-4 h-4 text-[#9D9D9D] shrink-0 ml-2" />
            </form>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
