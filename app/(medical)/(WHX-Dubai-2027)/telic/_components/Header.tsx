"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, ChevronDown, Search, User, ShoppingCart } from "lucide-react";

interface NavLink {
  name: string;
  id: string;
  hasDropdown?: boolean;
}

const navLinks: NavLink[] = [
  { name: "Home", id: "home" },
  { name: "About Us", id: "about", hasDropdown: true },
  { name: "Divisions", id: "divisions", hasDropdown: true },
  { name: "Physio&sport store", id: "product-overview", hasDropdown: true },
  { name: "Beauty&wellness store", id: "latest-updates", hasDropdown: true },
  { name: "Contact Us", id: "contact" },
];

export default function Header() {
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
    const onScroll = () => {
      const hero = document.getElementById("home");
      const heroBottom = hero
        ? hero.offsetTop + hero.offsetHeight
        : window.innerHeight;
      const show = window.scrollY >= heroBottom - 80;
      setVisible(show);
      if (!show) setMobileMenuOpen(false);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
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
      className={`fixed top-0 left-0 right-0 w-full z-50 bg-white shadow-md border-b border-gray-200/80 transition-all duration-300 ease-in-out ${
        visible
          ? "translate-y-0 opacity-100 pointer-events-auto"
          : "-translate-y-full opacity-0 pointer-events-none"
      }`}
    >
      <div className="custom-container">
        <div className="relative w-full h-[60px] sm:h-[68px] md:h-[74px] lg:h-[80px] xl:h-[86px] 2k:h-[124px] 4k:h-[176px] flex items-center justify-between gap-4">
          {/* Left: Logo */}
          <Link
            href="#home"
            onClick={(e) => handleScrollTo(e, "home")}
            className="flex items-center shrink-0 z-10"
            aria-label="Telic Group Home"
          >
            <img
              src="/medical/telic/logo.webp"
              alt="Telic Group Logo"
              className="h-8 sm:h-9 md:h-10 lg:h-11 xl:h-[50px] 2k:h-[76px] 4k:h-[110px] w-auto object-contain"
            />
          </Link>

          {/* Center: Desktop Navigation (1301px+) - Horizontally Centered */}
          <nav className="hidden min-[1301px]:flex items-center justify-center gap-4 xl:gap-7 2xl:gap-9 2k:gap-14 4k:gap-20 min-[1301px]:absolute min-[1301px]:left-1/2 min-[1301px]:-translate-x-1/2">
            {navLinks.map((link) => {
              const isActive = activeLink === link.id;
              return (
                <a
                  key={link.name}
                  href={`#${link.id}`}
                  onClick={(e) => handleScrollTo(e, link.id)}
                  className={`navbar whitespace-nowrap cursor-pointer py-1 transition-colors select-none flex items-center gap-1 2k:gap-2 4k:gap-3 ${
                    isActive
                      ? "text-[#F36429] !font-bold underline underline-offset-[6px] 2k:underline-offset-[10px] 4k:underline-offset-[14px] decoration-2 4k:decoration-4"
                      : "text-[#4B5563] hover:text-[#F36429] font-normal"
                  }`}
                >
                  <span>{link.name}</span>
                  {link.hasDropdown && (
                    <ChevronDown
                      className="w-3.5 h-3.5 xl:w-4 xl:h-4 2k:w-6 2k:h-6 4k:w-9 4k:h-9 text-[#F36429]/70 shrink-0"
                      strokeWidth={2.2}
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Right: Utility Icons & Language Selector (1301px+) */}
          <div className="hidden min-[1301px]:flex items-center gap-3.5 xl:gap-5 2k:gap-8 4k:gap-12 shrink-0 text-[#333333]">
            <button
              type="button"
              aria-label="Search"
              className="hover:text-[#F36429] transition-colors cursor-pointer"
            >
              <Search
                className="w-5 h-5 2k:w-8 2k:h-8 4k:w-12 4k:h-12"
                strokeWidth={1.75}
              />
            </button>

            <button
              type="button"
              aria-label="Account"
              className="hover:text-[#F36429] transition-colors cursor-pointer"
            >
              <User
                className="w-5 h-5 2k:w-8 2k:h-8 4k:w-12 4k:h-12"
                strokeWidth={1.75}
              />
            </button>

            <button
              type="button"
              aria-label="Cart"
              className="relative hover:text-[#F36429] transition-colors cursor-pointer"
            >
              <ShoppingCart
                className="w-5 h-5 2k:w-8 2k:h-8 4k:w-12 4k:h-12"
                strokeWidth={1.75}
              />
              <span className="absolute -top-1 -right-1 w-2.5 h-2.5 2k:w-4 2k:h-4 4k:w-6 4k:h-6 rounded-full bg-[#F36429]" />
            </button>

            {/* Language Selector */}
            <div className="flex items-center gap-1.5 2k:gap-2.5 4k:gap-4 pl-1 cursor-pointer select-none">
              <svg
                viewBox="0 0 60 30"
                className="w-7 h-4 sm:w-8 sm:h-5 2k:w-12 2k:h-8 4k:w-18 4k:h-11 rounded-[2px] shadow-xs shrink-0"
                aria-hidden="true"
              >
                <clipPath id="telic-uk-flag">
                  <rect width="60" height="30" />
                </clipPath>
                <g clipPath="url(#telic-uk-flag)">
                  <rect width="60" height="30" fill="#012169" />
                  <path d="M0,0 L60,30 M60,0 L0,30" stroke="#fff" strokeWidth="6" />
                  <path d="M0,0 L60,30 M60,0 L0,30" stroke="#C8102E" strokeWidth="3" />
                  <path d="M30,0 V30 M0,15 H60" stroke="#fff" strokeWidth="10" />
                  <path d="M30,0 V30 M0,15 H60" stroke="#C8102E" strokeWidth="6" />
                </g>
              </svg>
              <span className="navbar font-bold text-[#333333]">En</span>
              <ChevronDown
                className="w-3.5 h-3.5 2k:w-6 2k:h-6 4k:w-8 4k:h-8 text-[#F36429]/70 shrink-0"
                strokeWidth={2.2}
              />
            </div>
          </div>

          {/* Mobile & Tablet Hamburger Toggle (up to 1300px) */}
          <div className="min-[1301px]:hidden flex items-center gap-3">
            <button
              type="button"
              aria-label="Cart"
              className="relative p-1.5 text-[#333333] hover:text-[#F36429]"
            >
              <ShoppingCart className="w-5 h-5" strokeWidth={1.75} />
              <span className="absolute top-0.5 right-0.5 w-2 h-2 rounded-full bg-[#F36429]" />
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-[#333333] hover:text-[#F36429] focus:outline-none"
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile & Tablet Drawer (up to 1300px) */}
        {mobileMenuOpen && (
          <div className="min-[1301px]:hidden pb-5 pt-2 border-t border-gray-100 flex flex-col gap-3 bg-white">
            <nav className="flex flex-col space-y-2">
              {navLinks.map((link) => {
                const isActive = activeLink === link.id;
                return (
                  <a
                    key={link.name}
                    href={`#${link.id}`}
                    onClick={(e) => handleScrollTo(e, link.id)}
                    className={`py-2 px-3 rounded-lg text-base font-medium transition-colors flex items-center justify-between ${
                      isActive
                        ? "text-[#F36429] font-bold bg-[#F36429]/5 border-l-4 border-[#F36429]"
                        : "text-[#4B5563] hover:text-[#F36429]"
                    }`}
                  >
                    <span>{link.name}</span>
                    {link.hasDropdown && (
                      <ChevronDown className="w-4 h-4 text-[#F36429]/70" />
                    )}
                  </a>
                );
              })}
            </nav>

            <div className="pt-3 border-t border-gray-100 flex items-center justify-between px-3 text-[#333333]">
              <div className="flex items-center gap-4">
                <button type="button" aria-label="Search" className="hover:text-[#F36429]">
                  <Search className="w-5 h-5" />
                </button>
                <button type="button" aria-label="Account" className="hover:text-[#F36429]">
                  <User className="w-5 h-5" />
                </button>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="text-sm font-bold text-[#333333]">En</span>
                <ChevronDown className="w-4 h-4 text-[#F36429]/70" />
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
