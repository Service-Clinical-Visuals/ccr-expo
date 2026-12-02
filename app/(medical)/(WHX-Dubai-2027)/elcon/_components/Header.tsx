"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, Search, Globe, ChevronDown } from "lucide-react";

interface NavLink {
  name: string;
  id: string;
}

const navLinks: NavLink[] = [
  { name: "Home", id: "home" },
  { name: "About Us", id: "about-us" },
  { name: "Products", id: "products" },
  { name: "Find Product / Find elFU", id: "cystoscopy-technology" },
  { name: "News", id: "quality-assurance" },
  { name: "Contact Us", id: "contact-cta" },
  { name: "Career", id: "instrument-design" },
  { name: "Downloads", id: "contact" },
];

const Header = () => {
  const [visible, setVisible] = useState(false);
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
      const hero = document.getElementById("home");
      const heroBottom = hero ? hero.offsetTop + hero.offsetHeight : window.innerHeight;
      const show = window.scrollY >= heroBottom - 80;
      setVisible(show);
      if (!show) setMobileMenuOpen(false);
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
      className={`fixed top-0 left-0 right-0 w-full z-50 bg-white/95 backdrop-blur-md border-b border-black/15 shadow-md transition-all duration-300 ease-in-out ${
        visible
          ? "translate-y-0 opacity-100 pointer-events-auto"
          : "-translate-y-full opacity-0 pointer-events-none"
      }`}
    >
      <div className="custom-container">
        <div className="relative w-full h-[72px] sm:h-[80px] min-[1036px]:h-[90px] min-[1280px]:h-[100px] min-[2500px]:h-[140px] min-[3800px]:h-[190px] flex items-center justify-between gap-4">
          {/* Left: Logo */}
          <Link
            href="#home"
            onClick={(e) => handleScrollTo(e, "home")}
            className="flex items-center shrink-0 z-10 overflow-visible"
            aria-label="ELCON Medical Instruments Home"
          >
            <img
              src="/medical/elcon/logo.webp"
              alt="ELCON Medical Instruments Logo"
              className="h-10 sm:h-12 min-[1036px]:h-14 min-[1280px]:h-16 min-[2500px]:h-24 min-[3800px]:h-32 w-auto object-contain transform scale-110 sm:scale-115 min-[1280px]:scale-120 min-[2500px]:scale-125 min-[3800px]:scale-135 origin-left transition-transform"
            />
          </Link>

          {/* Center: Horizontally Centered Desktop/Laptop Navigation (1036px+) */}
          <nav className="hidden min-[1036px]:flex items-center justify-center gap-3.5 min-[1280px]:gap-5 2xl:gap-7 min-[2500px]:gap-11 min-[3800px]:gap-16 absolute left-1/2 -translate-x-1/2">
            {navLinks.map((link) => {
              const isActive = activeLink === link.id;
              return (
                <a
                  key={link.name}
                  href={`#${link.id}`}
                  onClick={(e) => handleScrollTo(e, link.id)}
                  className={`navbar whitespace-nowrap cursor-pointer py-1 transition-colors select-none ${
                    isActive
                      ? "text-[#EA8C2B] !font-bold underline underline-offset-[8px] decoration-2"
                      : "text-[#4B5563] hover:text-[#EA8C2B] font-normal"
                  }`}
                >
                  {link.name}
                </a>
              );
            })}
          </nav>

          {/* Right: Search + Divider + Language */}
          <div className="hidden min-[1036px]:flex items-center gap-3.5 min-[1280px]:gap-4 min-[2500px]:gap-6 min-[3800px]:gap-8 shrink-0 z-10">
            <button
              type="button"
              aria-label="Search"
              className="text-[#EA8C2B] hover:opacity-80 transition-opacity cursor-pointer"
            >
              <Search
                className="w-4 h-4 sm:w-5 sm:h-5 min-[1280px]:w-[22px] min-[1280px]:h-[22px] min-[2500px]:w-8 min-[2500px]:h-8 min-[3800px]:w-11 min-[3800px]:h-11"
                strokeWidth={2}
              />
            </button>

            <div className="w-px h-7 min-[2500px]:h-10 min-[3800px]:h-14 bg-[#D9D9D9]" />

            <button
              type="button"
              aria-label="Language selector"
              className="flex items-center gap-1.5 min-[2500px]:gap-2.5 min-[3800px]:gap-3.5 text-[#333333] hover:opacity-80 transition-opacity cursor-pointer"
            >
              <Globe
                className="w-4 h-4 sm:w-5 sm:h-5 min-[1280px]:w-[22px] min-[1280px]:h-[22px] min-[2500px]:w-8 min-[2500px]:h-8 min-[3800px]:w-11 min-[3800px]:h-11 text-[#EA8C2B]"
                strokeWidth={1.75}
              />
              <span className="navbar !font-bold text-[#333333]">En</span>
              <ChevronDown
                className="w-3.5 h-3.5 sm:w-4 sm:h-4 min-[2500px]:w-6 min-[2500px]:h-6 min-[3800px]:w-9 min-[3800px]:h-9 text-[#EA8C2B]"
                strokeWidth={2}
              />
            </button>
          </div>

          {/* Mobile & Tablet Hamburger Toggle (up to 1035px) */}
          <div className="min-[1036px]:hidden flex items-center gap-3 z-10">
            <button
              type="button"
              aria-label="Search"
              className="p-1.5 text-[#EA8C2B]"
            >
              <Search className="w-5 h-5 sm:w-6 sm:h-6" strokeWidth={2} />
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-[#333333] hover:text-[#EA8C2B] focus:outline-none"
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

        {/* Mobile & Tablet Navigation Drawer (up to 1035px) */}
        {mobileMenuOpen && (
          <div className="min-[1036px]:hidden pb-5 pt-2 border-t border-gray-100 flex flex-col gap-3 bg-white">
            <nav className="flex flex-col space-y-2">
              {navLinks.map((link) => {
                const isActive = activeLink === link.id;
                return (
                  <a
                    key={link.name}
                    href={`#${link.id}`}
                    onClick={(e) => handleScrollTo(e, link.id)}
                    className={`navbar py-1.5 pl-3 transition-colors ${
                      isActive
                        ? "text-[#EA8C2B] !font-bold border-l-4 border-[#EA8C2B]"
                        : "text-[#4B5563] hover:text-[#EA8C2B]"
                    }`}
                  >
                    {link.name}
                  </a>
                );
              })}
            </nav>

            <div className="pt-3 border-t border-gray-100 flex items-center gap-2 pl-3">
              <Globe className="w-4 h-4 sm:w-5 sm:h-5 text-[#EA8C2B]" strokeWidth={1.75} />
              <span className="navbar !font-bold text-[#333333]">En</span>
              <ChevronDown className="w-4 h-4 sm:w-5 sm:h-5 text-[#EA8C2B]" strokeWidth={2} />
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
