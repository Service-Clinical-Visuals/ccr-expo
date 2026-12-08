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
  { name: "Product", id: "solutions" },
  { name: "Service", id: "innovation" },
  { name: "Warranty", id: "innovation" },
  { name: "Academy", id: "innovation" },
  { name: "News", id: "news" },
  { name: "Contact Us", id: "contact" },
];

const Header = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeLink, setActiveLink] = useState("Home");
  const [searchQuery, setSearchQuery] = useState("");

  const handleScrollTo = (
    e: React.MouseEvent<HTMLAnchorElement>,
    link: NavLink
  ) => {
    e.preventDefault();
    setActiveLink(link.name);
    if (link.id === "home") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      const el = document.getElementById(link.id);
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
      className={`fixed top-0 left-0 right-0 w-full z-50 bg-white shadow-md border-b border-gray-200 transition-all duration-500 ease-in-out ${
        isVisible
          ? "translate-y-0 opacity-100 pointer-events-auto"
          : "-translate-y-full opacity-0 pointer-events-none"
      }`}
    >
      <div className="custom-container">
        <div className="relative w-full h-[68px] sm:h-[74px] lg:h-[82px] min-[2500px]:h-[116px] min-[3800px]:h-[156px] flex items-center justify-between gap-4">
          {/* Left: Logo */}
          <Link
            href="#home"
            onClick={(e) => handleScrollTo(e, navLinks[0])}
            className="flex items-center shrink-0 z-10 cursor-pointer"
            aria-label="INBENTUS Medical Home"
          >
            <img
              src="/medical/INBENTUS%20Medical/logo.webp"
              alt="INBENTUS Medical Technology"
              className="h-9 sm:h-10 min-[768px]:h-11 lg:h-12 min-[2500px]:h-[72px] min-[3800px]:h-[100px] w-auto object-contain"
            />
          </Link>

          {/* Center: Desktop Navigation — horizontally centered in header */}
          <nav className="hidden lg:flex items-center justify-center gap-6 xl:gap-8 min-[2500px]:gap-12 min-[3800px]:gap-16 absolute left-1/2 -translate-x-1/2">
            {navLinks.map((link) => {
              const isActive = activeLink === link.name;
              return (
                <a
                  key={link.name}
                  href={`#${link.id}`}
                  onClick={(e) => handleScrollTo(e, link)}
                  className={`navbar cursor-pointer py-1 transition-colors select-none whitespace-nowrap ${
                    isActive
                      ? "text-[#688DA6] !font-bold"
                      : "text-black hover:text-[#688DA6] font-normal"
                  }`}
                >
                  {link.name}
                </a>
              );
            })}
          </nav>

          {/* Right: Search Input (Desktop 1036px+) */}
          <div className="hidden lg:flex items-center shrink-0">
            <div className="flex items-center justify-between gap-2.5 px-3 py-2 min-[2500px]:px-5 min-[2500px]:py-3 min-[3800px]:px-7 min-[3800px]:py-4 border border-[#688DA6] rounded-[10px] min-[2500px]:rounded-[14px] min-[3800px]:rounded-[18px] w-[190px] xl:w-[210px] min-[2500px]:w-[310px] min-[3800px]:w-[420px] bg-white">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search Here..."
                aria-label="Search"
                className="w-full bg-transparent outline-none text-[#202020] placeholder:text-[#688DA6]/70 placeholder:font-bold text-sm lg:text-base min-[2500px]:text-2xl min-[3800px]:text-3xl font-primary"
              />
              <Search
                className="w-4 h-4 min-[2500px]:w-6 min-[2500px]:h-6 min-[3800px]:w-8 min-[3800px]:h-8 text-[#333333] shrink-0"
                strokeWidth={2}
              />
            </div>
          </div>

          {/* Mobile & Tablet Hamburger (active up to 1035px) */}
          <div className="lg:hidden flex items-center">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-[#202020] hover:text-[#688DA6] focus:outline-none cursor-pointer"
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

        {/* Mobile & Tablet Smooth Dropdown Drawer */}
        <div
          className={`lg:hidden overflow-hidden transition-all duration-400 ease-in-out ${
            mobileMenuOpen
              ? "max-h-[520px] opacity-100 translate-y-0 pb-5 pt-2 border-t border-gray-100"
              : "max-h-0 opacity-0 -translate-y-2 pointer-events-none"
          }`}
        >
          <div className="flex flex-col gap-4 bg-white">
            <nav className="flex flex-col space-y-2.5">
              {navLinks.map((link) => {
                const isActive = activeLink === link.name;
                return (
                  <a
                    key={link.name}
                    href={`#${link.id}`}
                    onClick={(e) => handleScrollTo(e, link)}
                    className={`navbar py-1.5 px-3 rounded-lg transition-colors duration-300 ${
                      isActive
                        ? "text-[#688DA6] !font-bold bg-[#F7FAFC]"
                        : "text-black hover:text-[#688DA6]"
                    }`}
                  >
                    {link.name}
                  </a>
                );
              })}
            </nav>

            <div className="flex items-center justify-between gap-2.5 px-3 py-2 border border-[#688DA6] rounded-[10px] bg-white">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search Here..."
                aria-label="Search"
                className="w-full bg-transparent outline-none text-[#202020] placeholder:text-[#688DA6]/70 placeholder:font-bold text-sm font-primary"
              />
              <Search className="w-4 h-4 text-[#333333] shrink-0" strokeWidth={2} />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
