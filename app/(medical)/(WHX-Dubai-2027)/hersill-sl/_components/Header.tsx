"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

interface NavLink {
  name: string;
  id: string;
}

const navLinks: NavLink[] = [
  { name: "Home", id: "home" },
  { name: "Company", id: "company" },
  { name: "Products", id: "products" },
  { name: "News & Events", id: "news" },
  { name: "Downloads", id: "contact" },
];

/**
 * Header Navigation Component
 *
 * Scroll-adaptive header matching HERSILL Figma design (#082A5F rounded bar)
 * with tablet/mobile drawer active up to 1035px and desktop nav starting at 1036px.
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
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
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
          ? "top-0 bg-[#082A5F]/95 backdrop-blur-md shadow-md py-3 min-[2500px]:py-5 min-[3800px]:py-8 border-b border-white/15"
          : "top-4 sm:top-5 lg:top-5 min-[2500px]:top-8 min-[3800px]:top-12"
      }`}
    >
      <div className="custom-container">
        <div
          className={`w-full flex items-center justify-between gap-4 transition-all duration-300 relative ${
            isFixed
              ? "bg-transparent rounded-none px-0"
              : "bg-[#082A5F] border border-[#1E1E1E]/25 rounded-[20px] min-[2500px]:rounded-[28px] min-[3800px]:rounded-[36px] shadow-lg px-4 sm:px-6 lg:px-8 py-2.5 sm:py-3 min-[2500px]:py-4 min-[3800px]:py-6"
          }`}
        >
          {/* Left: Logo */}
          <Link
            href="#home"
            onClick={(e) => handleScrollTo(e, "home")}
            className="flex items-center shrink-0 z-10 overflow-visible"
            aria-label="HERSILL Home"
          >
            <img
              src="/medical/hersill-sl/logo.webp"
              alt="HERSILL Logo"
              className="h-8 sm:h-9 md:h-10 min-[1036px]:h-11 min-[2000px]:h-13 min-[2500px]:h-[76px] min-[3800px]:h-[120px] w-auto object-contain transform scale-110 sm:scale-115 min-[2000px]:scale-120 min-[2500px]:scale-125 min-[3800px]:scale-135 origin-left transition-transform"
            />
          </Link>

          {/* Center: Desktop Navigation (1036px and above) */}
          <nav className="hidden min-[1036px]:flex items-center justify-center space-x-6 lg:space-x-8 xl:space-x-9 min-[2500px]:space-x-12 min-[3800px]:space-x-16 absolute left-1/2 -translate-x-1/2">
            {navLinks.map((link) => {
              const isActive = activeLink === link.id;
              return (
                <a
                  key={link.name}
                  href={`#${link.id}`}
                  onClick={(e) => handleScrollTo(e, link.id)}
                  className={`navbar relative cursor-pointer py-1.5 text-center transition-colors select-none whitespace-nowrap ${
                    isActive
                      ? "text-white !font-semibold underline underline-offset-[6px] decoration-2"
                      : "text-white/90 hover:text-white font-medium"
                  }`}
                >
                  {link.name}
                </a>
              );
            })}
          </nav>

          {/* Right: Get In Touch Button */}
          <div className="hidden min-[1036px]:flex items-center shrink-0 z-10">
            <Link
              href="#contact"
              onClick={(e) => handleScrollTo(e, "contact")}
              className="relative overflow-hidden bg-white text-[#082A5F] hover:text-white border border-white/25 font-medium px-5 py-2.5 min-[2500px]:px-8 min-[2500px]:py-3.5 min-[3800px]:px-12 min-[3800px]:py-5 rounded-[20px] min-[2500px]:rounded-[28px] min-[3800px]:rounded-[36px] flex items-center gap-2.5 min-[2500px]:gap-4 min-[3800px]:gap-6 transition-colors duration-500 ease-out shadow-[0_3px_8px_rgba(0,0,0,0.24)] group cursor-pointer"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-0 transition-transform duration-500 ease-out bg-[#124379]"
              />
              <span className="relative z-10 button whitespace-nowrap">Get In Touch</span>
              <span className="relative z-10 inline-flex items-center justify-center shrink-0 group-hover:translate-x-1.5 transition-transform duration-300 ease-out">
                <img
                  src="/medical/hersill-sl/ba.webp"
                  alt="arrow"
                  className="w-[14px] h-[10px] min-[2500px]:w-[22px] min-[2500px]:h-[16px] min-[3800px]:w-[32px] min-[3800px]:h-[24px] object-contain transition-opacity duration-300 opacity-100 group-hover:opacity-0"
                />
                <img
                  src="/medical/hersill-sl/wa.webp"
                  alt=""
                  aria-hidden="true"
                  className="absolute inset-0 w-[14px] h-[10px] min-[2500px]:w-[22px] min-[2500px]:h-[16px] min-[3800px]:w-[32px] min-[3800px]:h-[24px] object-contain transition-opacity duration-300 opacity-0 group-hover:opacity-100"
                />
              </span>
            </Link>
          </div>

          {/* Mobile & Tablet Hamburger Toggle Button (up to 1035px) */}
          <div className="min-[1036px]:hidden flex items-center">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-white hover:text-white/80 focus:outline-none"
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6 text-white" />
              ) : (
                <Menu className="w-6 h-6 text-white" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile & Tablet Navigation Drawer (up to 1035px) */}
        {mobileMenuOpen && (
          <div className="min-[1036px]:hidden mt-2 bg-[#082A5F] rounded-2xl shadow-2xl p-5 border border-white/15 flex flex-col gap-4 animate-in fade-in slide-in-from-top-2 duration-200">
            <nav className="flex flex-col space-y-3">
              {navLinks.map((link) => {
                const isActive = activeLink === link.id;
                return (
                  <a
                    key={link.name}
                    href={`#${link.id}`}
                    onClick={(e) => handleScrollTo(e, link.id)}
                    className={`text-base font-medium py-1.5 transition-colors flex items-center justify-between ${
                      isActive
                        ? "text-white font-semibold border-l-4 border-white pl-3"
                        : "text-white/85 hover:text-white pl-3"
                    }`}
                  >
                    <span>{link.name}</span>
                  </a>
                );
              })}
            </nav>

            <div className="pt-2 border-t border-white/15">
              <Link
                href="#contact"
                onClick={(e) => handleScrollTo(e, "contact")}
                className="relative overflow-hidden w-full bg-white text-[#082A5F] hover:text-white border border-white/25 font-medium py-2.5 rounded-[20px] flex items-center justify-center gap-2 transition-colors duration-500 ease-out hover:shadow-md group cursor-pointer"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-0 transition-transform duration-500 ease-out bg-[#124379]"
                />
                <span className="relative z-10 button whitespace-nowrap">Get In Touch</span>
                <span className="relative z-10 inline-flex items-center justify-center shrink-0 group-hover:translate-x-1.5 transition-transform duration-300 ease-out">
                  <img
                    src="/medical/hersill-sl/ba.webp"
                    alt="arrow"
                    className="w-[14px] h-[10px] object-contain transition-opacity duration-300 opacity-100 group-hover:opacity-0"
                  />
                  <img
                    src="/medical/hersill-sl/wa.webp"
                    alt=""
                    aria-hidden="true"
                    className="absolute inset-0 w-[14px] h-[10px] object-contain transition-opacity duration-300 opacity-0 group-hover:opacity-100"
                  />
                </span>
              </Link>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
