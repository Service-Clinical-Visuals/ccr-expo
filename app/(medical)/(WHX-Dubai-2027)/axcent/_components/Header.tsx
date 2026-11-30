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
  { name: "About", id: "about" },
  { name: "Products", id: "products" },
  { name: "Services", id: "services" },
  { name: "News", id: "news" },
  { name: "Contact", id: "contact" },
];

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeLink, setActiveLink] = useState("home");
  const [isVisible, setIsVisible] = useState(false);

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
      const heroEl = document.getElementById("home");
      const heroBottom = heroEl
        ? heroEl.offsetTop + heroEl.offsetHeight - 80
        : window.innerHeight - 80;
      setIsVisible(window.scrollY >= heroBottom);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 w-full z-50 bg-white/95 backdrop-blur-md shadow-md border-b border-gray-200/80 transition-all duration-500 ease-in-out ${
        isVisible
          ? "translate-y-0 opacity-100 pointer-events-auto"
          : "-translate-y-full opacity-0 pointer-events-none"
      }`}
    >
      <div className="custom-container">
        <div className="h-[72px] sm:h-[80px] 2k:h-[112px] 4k:h-[150px] flex lg:grid lg:grid-cols-3 items-center justify-between gap-4">
          {/* Left: Logo */}
          <Link
            href="#home"
            onClick={(e) => handleScrollTo(e, "home")}
            className="flex items-center shrink-0 lg:justify-self-start"
            aria-label="aXcent Medical Home"
          >
            <img
              src="/medical/axcent/logo.webp"
              alt="aXcent Medical Logo"
              className="h-9 sm:h-11 lg:h-[50px] 2k:h-[72px] 4k:h-[96px] w-auto object-contain"
            />
          </Link>

          {/* Center: Desktop Navigation (horizontally centered, active from 1036px+) */}
          <nav className="hidden lg:flex items-center justify-center justify-self-center space-x-7 xl:space-x-9 2k:space-x-14 4k:space-x-20">
            {navLinks.map((link) => {
              const isActive = activeLink === link.id;
              return (
                <a
                  key={link.name}
                  href={`#${link.id}`}
                  onClick={(e) => handleScrollTo(e, link.id)}
                  className={`navbar relative cursor-pointer py-1.5 transition-colors select-none whitespace-nowrap ${
                    isActive
                      ? "text-[#111111] font-semibold"
                      : "text-[#111111] hover:text-[#2B9C96] font-normal"
                  }`}
                >
                  {link.name}
                </a>
              );
            })}
          </nav>

          {/* Right: Request Quote Button (1036px+) */}
          <div className="hidden lg:flex items-center shrink-0 lg:justify-self-end">
            <Link
              href="#contact"
              onClick={(e) => handleScrollTo(e, "contact")}
              className="button bg-[#2B9C96] hover:bg-[#227F7A] text-white px-5 py-2.5 2k:px-8 2k:py-3.5 4k:px-11 4k:py-5 rounded-[5px] 2k:rounded-[8px] 4k:rounded-[10px] transition-all duration-300 ease-in-out shadow-sm hover:shadow-lg hover:shadow-[#2B9C96]/25 hover:-translate-y-0.5 active:translate-y-0 active:scale-95 cursor-pointer whitespace-nowrap"
            >
              Request Quote
            </Link>
          </div>

          {/* Mobile & Tablet Hamburger Toggle (<1036px) */}
          <div className="lg:hidden flex items-center">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-[#111111] hover:text-[#2B9C96] focus:outline-none"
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

        {/* Mobile & Tablet Navigation Drawer (<1036px) */}
        {mobileMenuOpen && (
          <div className="lg:hidden pb-5 pt-2 border-t border-gray-100 flex flex-col gap-4 bg-white">
            <nav className="flex flex-col space-y-2.5">
              {navLinks.map((link) => {
                const isActive = activeLink === link.id;
                return (
                  <a
                    key={link.name}
                    href={`#${link.id}`}
                    onClick={(e) => handleScrollTo(e, link.id)}
                    className={`navbar py-1.5 transition-colors ${
                      isActive
                        ? "text-[#2B9C96] font-semibold border-l-4 border-[#2B9C96] pl-3"
                        : "text-[#111111] hover:text-[#2B9C96] pl-3"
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
                className="button w-full bg-[#2B9C96] hover:bg-[#227F7A] text-white py-2.5 rounded-[5px] flex items-center justify-center transition-all duration-300 ease-in-out active:scale-95 cursor-pointer"
              >
                Request Quote
              </Link>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
