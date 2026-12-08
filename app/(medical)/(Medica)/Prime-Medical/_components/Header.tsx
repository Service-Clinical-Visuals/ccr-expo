"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, ChevronDown, ArrowRight } from "lucide-react";

interface NavLink {
  name: string;
  id: string;
  hasDropdown?: boolean;
}

const navLinks: NavLink[] = [
  { name: "Home", id: "home" },
  { name: "Products", id: "products", hasDropdown: true },
  { name: "News", id: "news" },
  { name: "About Us", id: "about" },
  { name: "Contact", id: "contact" },
];

/**
 * Header Navigation Component - Prime Medical Solutions
 *
 * 1. Scroll-Adaptive States ("initial" floating pill, "hidden", "fixed" sticky bar).
 * 2. Breakpoint Compliance:
 *    - Mobile & Tablet (`<= 1035px`): Smooth animated dropdown drawer (`lg:hidden`).
 *    - Laptop & Desktop (`>= 1036px`): Horizontally centered inline navigation (`hidden lg:flex`).
 * 3. Smooth colour-wipe button hover with no button movement.
 */
const Header = () => {
  const [headerState, setHeaderState] = useState<"initial" | "hidden" | "fixed">("initial");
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
      const threshold = heroHeight - 120;

      if (scrollY <= 30) {
        setHeaderState("initial");
      } else if (scrollY > 30 && scrollY < threshold) {
        setHeaderState("hidden");
      } else {
        setHeaderState("fixed");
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

  const isFixed = headerState === "fixed";
  const isHidden = headerState === "hidden";

  return (
    <header
      className={`fixed left-0 right-0 w-full z-50 transition-all duration-500 ease-in-out ${
        isHidden
          ? "-translate-y-full opacity-0 pointer-events-none"
          : "translate-y-0 opacity-100 pointer-events-auto"
      } ${
        isFixed
          ? "top-0 bg-white/95 backdrop-blur-md shadow-md py-3 min-[2500px]:py-5 min-[3800px]:py-8 border-b border-black/15"
          : "top-4 sm:top-5 lg:top-6 min-[2500px]:top-8 min-[3800px]:top-12"
      }`}
    >
      <div className="custom-container">
        <div
          className={`w-full flex items-center justify-between gap-4 transition-all duration-300 relative ${
            isFixed
              ? "bg-transparent rounded-none px-0"
              : "bg-white border border-black/25 rounded-full shadow-[0_3px_8px_rgba(0,0,0,0.24)] px-5 sm:px-7 lg:px-9 py-2.5 sm:py-3 min-[2500px]:py-4 min-[3800px]:py-6"
          }`}
        >
          {/* Left: Logo */}
          <Link
            href="#home"
            onClick={(e) => handleScrollTo(e, "home")}
            className="flex items-center shrink-0 z-10 overflow-visible"
            aria-label="Prime Medical Solutions Home"
          >
            <img
              src="/medical/Prime Medical/logo.webp"
              alt="Prime Medical Solutions Logo"
              className="h-8 sm:h-9 md:h-10 lg:h-11 min-[2000px]:h-14 min-[2500px]:h-[76px] min-[3800px]:h-[120px] w-auto object-contain origin-left transition-transform"
            />
          </Link>

          {/* Center: Horizontally Centered Desktop Navigation (begins at 1036px / lg) */}
          <nav className="hidden lg:flex items-center justify-center space-x-6 xl:space-x-10 min-[2500px]:space-x-14 min-[3800px]:space-x-20 absolute left-1/2 -translate-x-1/2">
            {navLinks.map((link) => {
              const isActive = activeLink === link.id;
              return (
                <a
                  key={link.name}
                  href={`#${link.id}`}
                  onClick={(e) => handleScrollTo(e, link.id)}
                  className={`navbar relative cursor-pointer py-1 transition-colors select-none flex items-center justify-center gap-1 whitespace-nowrap ${
                    isActive
                      ? "text-[#2A2A2A] underline underline-offset-[6px] decoration-2 decoration-[#017582]"
                      : "text-[#4A4A4A] hover:text-[#017582]"
                  }`}
                >
                  <span>{link.name}</span>
                  {link.hasDropdown && (
                    <ChevronDown
                      className="w-4 h-4 min-[2500px]:w-6 min-[2500px]:h-6 min-[3800px]:w-8 min-[3800px]:h-8 text-[#017582]"
                      strokeWidth={2.2}
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Right: Get In Touch CTA (begins at 1036px / lg) */}
          <div className="hidden lg:flex items-center shrink-0 z-10">
            <Link
              href="#contact"
              onClick={(e) => handleScrollTo(e, "contact")}
              className="relative overflow-hidden bg-[#017582] text-white px-5 py-2 min-[2500px]:px-8 min-[2500px]:py-3.5 min-[3800px]:px-12 min-[3800px]:py-5 rounded-sm shadow-[0_3px_8px_rgba(0,0,0,0.24)] group/btn cursor-pointer inline-flex items-center justify-center"
            >
              <span
                aria-hidden="true"
                className="absolute inset-0 bg-[#004B54] -translate-x-full group-hover/btn:translate-x-0 transition-transform duration-300 ease-out"
              />
              <span className="relative z-10 inline-flex items-center gap-2.5 min-[2500px]:gap-4 min-[3800px]:gap-6">
                <span className="button whitespace-nowrap">Get In Touch</span>
                <ArrowRight
                  className="w-[15px] h-[15px] min-[2500px]:w-[22px] min-[2500px]:h-[22px] min-[3800px]:w-[32px] min-[3800px]:h-[32px] shrink-0"
                  strokeWidth={2.2}
                />
              </span>
            </Link>
          </div>

          {/* Mobile & Tablet Hamburger Toggle (up to 1035px) */}
          <div className="lg:hidden flex items-center">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-[#2A2A2A] hover:text-[#017582] focus:outline-none cursor-pointer transition-colors"
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6 text-[#2A2A2A]" />
              ) : (
                <Menu className="w-6 h-6 text-[#2A2A2A]" />
              )}
            </button>
          </div>
        </div>

        {/* Smooth Animated Mobile & Tablet Navigation Drawer */}
        <div
          className={`lg:hidden overflow-hidden transition-all duration-300 ease-in-out ${
            mobileMenuOpen
              ? "max-h-[450px] opacity-100 translate-y-0 mt-2 pointer-events-auto"
              : "max-h-0 opacity-0 -translate-y-2 mt-0 pointer-events-none"
          }`}
        >
          <div className="bg-white rounded-2xl shadow-2xl p-5 border border-gray-200 flex flex-col gap-4">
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
                        ? "text-[#017582] font-semibold border-l-4 border-[#017582] pl-3"
                        : "text-[#4A4A4A] hover:text-[#017582] pl-3"
                    }`}
                  >
                    <span>{link.name}</span>
                    {link.hasDropdown && (
                      <ChevronDown className="w-4 h-4 text-[#017582]" strokeWidth={2.2} />
                    )}
                  </a>
                );
              })}
            </nav>

            <div className="pt-2 border-t border-gray-100">
              <Link
                href="#contact"
                onClick={(e) => handleScrollTo(e, "contact")}
                className="relative overflow-hidden w-full bg-[#017582] text-white py-2.5 rounded-sm flex items-center justify-center group/btn cursor-pointer"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-0 bg-[#004B54] -translate-x-full group-hover/btn:translate-x-0 transition-transform duration-300 ease-out"
                />
                <span className="relative z-10 inline-flex items-center justify-center gap-2">
                  <span className="button whitespace-nowrap">Get In Touch</span>
                  <ArrowRight className="w-[15px] h-[15px] shrink-0" strokeWidth={2.2} />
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
