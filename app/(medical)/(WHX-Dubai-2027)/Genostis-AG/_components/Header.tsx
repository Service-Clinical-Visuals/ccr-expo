"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import Button from "./Button";

interface NavLink {
  name: string;
  id: string;
}

const navLinks: NavLink[] = [
  { name: "Home", id: "home" },
  { name: "About Us", id: "about-us" },
  { name: "Our Products", id: "portfolio" },
  { name: "Downloads", id: "manufacturing" },
  { name: "Contact Us", id: "contact" },
];

/**
 * Header Navigation Component
 *
 * Scroll-adaptive header: transparent/clean at top, hidden while scrolling through hero,
 * and fixed frosted bar once past the hero. Tablet layout (768px-1035px) uses the
 * mobile/tablet drawer; desktop navigation activates at 1036px+.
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
          ? "top-0 bg-white/95 backdrop-blur-md shadow-md py-3 min-[2500px]:py-5 min-[3800px]:py-8 border-b border-gray-200"
          : "top-3 sm:top-4 min-[1036px]:top-5 min-[2500px]:top-8 min-[3800px]:top-12"
      }`}
    >
      <div className="custom-container">
        <div
          className={`w-full flex items-center justify-between gap-4 transition-all duration-300 relative ${
            isFixed ? "py-0" : "py-1.5 sm:py-2 min-[2500px]:py-3 min-[3800px]:py-5"
          }`}
        >
          {/* Left: Logo */}
          <Link
            href="#home"
            onClick={(e) => handleScrollTo(e, "home")}
            className="flex items-center shrink-0 z-10 overflow-visible"
            aria-label="Genostis AG Home"
          >
            <img
              src="/medical/Genostis AG/logo.webp"
              alt="Genostis AG Logo"
              className="h-9 sm:h-10 md:h-12 min-[1036px]:h-14 min-[2000px]:h-16 min-[2500px]:h-[84px] min-[3800px]:h-[130px] w-auto object-contain transform scale-110 sm:scale-115 min-[2000px]:scale-120 min-[2500px]:scale-130 min-[3800px]:scale-140 origin-left transition-transform"
            />
          </Link>

          {/* Center: Desktop Navigation (1036px+) */}
          <nav className="hidden min-[1036px]:flex items-center justify-center space-x-6 xl:space-x-8 2xl:space-x-10 min-[2500px]:space-x-14 min-[3800px]:space-x-20 absolute left-1/2 -translate-x-1/2">
            {navLinks.map((link) => {
              const isActive = activeLink === link.id;
              return (
                <a
                  key={link.name}
                  href={`#${link.id}`}
                  onClick={(e) => handleScrollTo(e, link.id)}
                  className={`navbar relative cursor-pointer py-1.5 transition-colors select-none whitespace-nowrap ${
                    isActive
                      ? "text-[#2A2A2A] underline underline-offset-[6px] decoration-2"
                      : "text-[#4A4A4A] hover:text-[#9F0215]"
                  }`}
                >
                  {link.name}
                </a>
              );
            })}
          </nav>

          {/* Right: Get In Touch CTA (1036px+) */}
          <div className="hidden min-[1036px]:flex items-center shrink-0 z-10">
            <Button
              text="Get In Touch"
              href="#contact"
              variant="primary"
              showIcon={true}
            />
          </div>

          {/* Mobile & Tablet Hamburger Toggle (up to 1035px) */}
          <div className="min-[1036px]:hidden flex items-center">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-[#2A2A2A] hover:text-[#9F0215] focus:outline-none"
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

        {/* Mobile & Tablet Navigation Drawer (up to 1035px) with smooth dropdown */}
        <div
          className={`min-[1036px]:hidden grid transition-[grid-template-rows,opacity,margin] duration-300 ease-in-out ${
            mobileMenuOpen
              ? "grid-rows-[1fr] opacity-100 mt-2 pointer-events-auto"
              : "grid-rows-[0fr] opacity-0 mt-0 pointer-events-none"
          }`}
        >
          <div className="overflow-hidden min-h-0">
            <div className="bg-white rounded-2xl shadow-2xl p-5 border border-gray-100 flex flex-col gap-4">
              <nav className="flex flex-col space-y-3">
                {navLinks.map((link) => {
                  const isActive = activeLink === link.id;
                  return (
                    <a
                      key={link.name}
                      href={`#${link.id}`}
                      onClick={(e) => handleScrollTo(e, link.id)}
                      className={`navbar py-1.5 transition-colors ${
                        isActive
                          ? "text-[#9F0215] border-l-4 border-[#9F0215] pl-3"
                          : "text-[#4A4A4A] hover:text-[#9F0215] pl-3"
                      }`}
                    >
                      {link.name}
                    </a>
                  );
                })}
              </nav>

              <div className="pt-2 border-t border-gray-100">
                <Button
                  text="Get In Touch"
                  href="#contact"
                  variant="primary"
                  showIcon={true}
                  className="w-full"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
