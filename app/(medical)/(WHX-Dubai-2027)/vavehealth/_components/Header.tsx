"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, ChevronDown } from "lucide-react";

interface NavLink {
  name: string;
  id: string;
  hasDropdown?: boolean;
}

const navLinks: NavLink[] = [
  { name: "Products", id: "wireless-handheld", hasDropdown: true },
  { name: "Solutions", id: "empowering", hasDropdown: true },
  { name: "Resources", id: "smarter-imaging", hasDropdown: true },
  { name: "About Us", id: "about-vave", hasDropdown: true },
  { name: "Clinical Images", id: "complete-solution" },
  { name: "Support", id: "newsletter" },
];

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
      const threshold = heroHeight - 80;

      if (scrollY <= 5) {
        setHeaderState("initial");
      } else if (scrollY > 5 && scrollY < threshold) {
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
          ? "top-0 bg-white/95 backdrop-blur-md shadow-md py-3 min-[2500px]:py-5 min-[3800px]:py-8 border-b border-gray-200"
          : isHidden
            ? "top-0 py-3 min-[2500px]:py-5 min-[3800px]:py-8"
            : "top-4 sm:top-5 lg:top-6 min-[2500px]:top-8 min-[3800px]:top-12"
      }`}
    >
      <div className="custom-container">
        <div
          className={`w-full flex items-center justify-between gap-4 transition-all duration-300 relative ${
            isFixed
              ? "bg-transparent rounded-none px-0"
              : "bg-white rounded-full shadow-lg px-5 sm:px-7 lg:px-9 min-[2500px]:px-14 min-[3800px]:px-20 py-3 sm:py-3.5 min-[2500px]:py-5 min-[3800px]:py-7"
          }`}
        >
          {/* Left: Logo */}
          <Link
            href="#home"
            onClick={(e) => handleScrollTo(e, "home")}
            className="flex items-center shrink-0 z-10"
            aria-label="Vave Health Home"
          >
            <img
              src="/medical/vavehealth/logo.webp"
              alt="Vave Health Logo"
              className="h-7 sm:h-8 md:h-9 lg:h-10 min-[2000px]:h-12 min-[2500px]:h-16 min-[3800px]:h-24 w-auto object-contain"
            />
          </Link>

          {/* Center: Desktop Navigation - Horizontally Centered */}
          <nav className="hidden min-[1301px]:flex items-center justify-center space-x-6 2xl:space-x-8 min-[2500px]:space-x-12 min-[3800px]:space-x-16 absolute left-1/2 -translate-x-1/2">
            {navLinks.map((link) => {
              const isActive = activeLink === link.id;
              return (
                <a
                  key={link.name}
                  href={`#${link.id}`}
                  onClick={(e) => handleScrollTo(e, link.id)}
                  className={`navbar relative cursor-pointer py-1 transition-colors select-none flex items-center gap-1.5 whitespace-nowrap ${
                    isActive
                      ? "text-[#043855] font-semibold"
                      : "text-black hover:text-[#00B8B9] font-medium"
                  }`}
                >
                  <span>{link.name}</span>
                  {link.hasDropdown && (
                    <ChevronDown
                      className="w-4 h-4 min-[2500px]:w-6 min-[2500px]:h-6 min-[3800px]:w-8 min-[3800px]:h-8 text-black/80"
                      strokeWidth={2}
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Right: Buy Now CTA */}
          <div className="hidden min-[1301px]:flex items-center shrink-0 z-10">
            <Link
              href="#join-movement"
              onClick={(e) => handleScrollTo(e, "join-movement")}
              className="relative overflow-hidden bg-[#043855] text-white font-medium px-6 py-2.5 min-[2500px]:px-9 min-[2500px]:py-3.5 min-[3800px]:px-14 min-[3800px]:py-5 rounded-full shadow-[2px_4px_4px_rgba(0,0,0,0.25)] transition-all duration-300 ease-out hover:-translate-y-0.5 active:scale-95 cursor-pointer whitespace-nowrap group"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 translate-y-[105%] rounded-t-[45%] bg-[#00B8B9] group-hover:translate-y-0 group-hover:rounded-none transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
              />
              <span
                className="button relative z-10"
                style={{ fontFamily: "var(--font-barlow)" }}
              >
                Buy Now
              </span>
            </Link>
          </div>

          {/* Mobile / Tablet Hamburger Toggle (up to 1300px) */}
          <div className="min-[1301px]:hidden flex items-center">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-black hover:text-[#043855] focus:outline-none"
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile / Tablet Smooth Dropdown Drawer (up to 1300px) */}
        <div
          className={`min-[1301px]:hidden grid transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            mobileMenuOpen
              ? "grid-rows-[1fr] opacity-100 mt-3"
              : "grid-rows-[0fr] opacity-0 mt-0 pointer-events-none"
          }`}
          aria-hidden={!mobileMenuOpen}
        >
          <div className="overflow-hidden">
            <div className="bg-white rounded-3xl shadow-2xl p-5 border border-gray-100 flex flex-col gap-4">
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
                          ? "text-[#043855] font-semibold border-l-4 border-[#00B8B9] pl-3"
                          : "text-black hover:text-[#00B8B9] pl-3"
                      }`}
                    >
                      <span>{link.name}</span>
                      {link.hasDropdown && <ChevronDown className="w-4 h-4 text-gray-500" />}
                    </a>
                  );
                })}
              </nav>

              <div className="pt-2 border-t border-gray-100">
                <Link
                  href="#join-movement"
                  onClick={(e) => handleScrollTo(e, "join-movement")}
                  className="relative overflow-hidden w-full bg-[#043855] text-white font-medium py-2.5 rounded-full flex items-center justify-center shadow-md transition-all active:scale-95 group"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 translate-y-[105%] rounded-t-[45%] bg-[#00B8B9] group-hover:translate-y-0 group-hover:rounded-none transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                  />
                  <span
                    className="button relative z-10"
                    style={{ fontFamily: "var(--font-barlow)" }}
                  >
                    Buy Now
                  </span>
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
