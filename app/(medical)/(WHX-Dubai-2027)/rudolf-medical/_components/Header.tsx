"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, Download } from "lucide-react";

interface NavLink {
  name: string;
  id: string;
}

const navLinks: NavLink[] = [
  { name: "Home", id: "home" },
  { name: "About", id: "about" },
  { name: "Products", id: "products" },
  { name: "Services", id: "manufacturing" },
  { name: "Fairs", id: "news" },
  { name: "Contact", id: "contact" },
];

/**
 * Header Navigation Component
 *
 * Dark fixed header (#0C0F0D) with centered navigation and E-Catalogue CTA.
 * Tablet layout (mobile drawer) remains active up to 1035px; desktop nav begins at 1036px.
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
      const scrollY = window.scrollY;
      const heroEl = document.getElementById("home");
      const heroHeight = heroEl ? heroEl.offsetHeight : window.innerHeight;
      const threshold = heroHeight - 100;

      setIsVisible(scrollY >= threshold);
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
      className={`fixed top-0 left-0 right-0 w-full z-50 transition-all duration-500 ease-in-out bg-[#0C0F0D]/95 backdrop-blur-md border-b border-[#2A382E] shadow-lg ${
        isVisible || mobileMenuOpen
          ? "translate-y-0 opacity-100 pointer-events-auto"
          : "-translate-y-full opacity-0 pointer-events-none"
      }`}
    >
      <div className="custom-container">
        <div className="w-full h-[70px] sm:h-[76px] lg:h-[80px] 2k:h-[116px] 4k:h-[156px] flex items-center justify-between gap-4 relative">
          {/* Left: Logo */}
          <Link
            href="#home"
            onClick={(e) => handleScrollTo(e, "home")}
            className="flex items-center shrink-0 z-10"
            aria-label="RUDOLF Medical Home"
          >
            <img
              src="/medical/rudolf-medical/logo.webp"
              alt="RUDOLF Medical Logo"
              className="h-7 sm:h-8 md:h-9 lg:h-10 2k:h-14 4k:h-20 w-auto object-contain"
            />
          </Link>

          {/* Center: Desktop Navigation (horizontally centered, begins at 1036px) */}
          <nav className="hidden lg:flex items-center justify-center space-x-7 xl:space-x-9 2k:space-x-14 4k:space-x-20 absolute left-1/2 -translate-x-1/2">
            {navLinks.map((link) => {
              const isActive = activeLink === link.id;
              return (
                <a
                  key={link.name}
                  href={`#${link.id}`}
                  onClick={(e) => handleScrollTo(e, link.id)}
                  className={`navbar whitespace-nowrap cursor-pointer py-1.5 transition-colors select-none ${
                    isActive
                      ? "text-white !font-semibold"
                      : "text-white/80 hover:text-[#9EF01A] font-normal"
                  }`}
                >
                  {link.name}
                </a>
              );
            })}
          </nav>

          {/* Right: E-Catalogue CTA (begins at 1036px) */}
          <div className="hidden lg:flex items-center shrink-0 z-10">
            <Link
              href="#products"
              onClick={(e) => handleScrollTo(e, "products")}
              className="inline-flex items-center justify-center gap-2.5 2k:gap-4 4k:gap-6 border-2 border-[#89B20D] text-[#89B20D] hover:bg-[#89B20D] hover:text-[#0A0D0B] rounded-[5px] 2k:rounded-[8px] px-4 py-2 2k:px-7 2k:py-3.5 4k:px-10 4k:py-5 transition-all duration-300 ease-in-out group cursor-pointer"
            >
              <span className="button whitespace-nowrap">E-Catalogue</span>
              <Download
                className="w-3.5 h-3.5 sm:w-4 sm:h-4 2k:w-6 2k:h-6 4k:w-9 4k:h-9 shrink-0"
                strokeWidth={2.2}
              />
            </Link>
          </div>

          {/* Mobile & Tablet Hamburger Toggle (active up to 1035px) */}
          <div className="lg:hidden flex items-center">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-white hover:text-[#9EF01A] focus:outline-none cursor-pointer"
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

        {/* Mobile & Tablet Navigation Drawer (active up to 1035px) */}
        {mobileMenuOpen && (
          <div className="lg:hidden pb-5 pt-2 border-t border-[#2A382E] flex flex-col gap-4 animate-in fade-in slide-in-from-top-2 duration-200">
            <nav className="flex flex-col space-y-2">
              {navLinks.map((link) => {
                const isActive = activeLink === link.id;
                return (
                  <a
                    key={link.name}
                    href={`#${link.id}`}
                    onClick={(e) => handleScrollTo(e, link.id)}
                    className={`navbar py-2 px-3 rounded-[5px] transition-colors ${
                      isActive
                        ? "text-[#9EF01A] font-semibold bg-[#19201B]"
                        : "text-white/85 hover:text-[#9EF01A] hover:bg-[#19201B]/60"
                    }`}
                  >
                    {link.name}
                  </a>
                );
              })}
            </nav>

            <div className="pt-2 border-t border-[#2A382E]">
              <Link
                href="#products"
                onClick={(e) => handleScrollTo(e, "products")}
                className="w-full inline-flex items-center justify-center gap-2.5 border-2 border-[#89B20D] text-[#89B20D] hover:bg-[#89B20D] hover:text-[#0A0D0B] rounded-[5px] py-2.5 transition-all duration-300"
              >
                <span className="button">E-Catalogue</span>
                <Download className="w-4 h-4 shrink-0" strokeWidth={2.2} />
              </Link>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
