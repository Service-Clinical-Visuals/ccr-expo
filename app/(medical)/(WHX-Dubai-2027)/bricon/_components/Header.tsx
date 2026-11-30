"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, Globe } from "lucide-react";
import Button from "./Button";

interface NavLink {
  name: string;
  id: string;
}

const navLinks: NavLink[] = [
  { name: "Home", id: "home" },
  { name: "Products", id: "products" },
  { name: "Company", id: "company" },
  { name: "Career", id: "global-group" },
  { name: "Downloads", id: "news" },
  { name: "Contact Us", id: "contact" },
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
          ? "top-0 bg-white/95 backdrop-blur-md shadow-md py-3 min-[2500px]:py-5 min-[3800px]:py-8 border-b border-black/20"
          : "top-4 sm:top-5 lg:top-6 min-[2500px]:top-8 min-[3800px]:top-12"
      }`}
    >
      <div className="custom-container">
        <div
          className={`w-full flex items-center justify-between gap-4 transition-all duration-300 relative ${
            isFixed
              ? "bg-transparent rounded-none px-0"
              : "bg-white border border-black/24 rounded-[19px] min-[2500px]:rounded-[26px] min-[3800px]:rounded-[36px] shadow-sm px-4 sm:px-6 lg:px-8 py-2.5 sm:py-3 min-[2500px]:py-4 min-[3800px]:py-6"
          }`}
        >
          {/* Left: Logo */}
          <Link
            href="#home"
            onClick={(e) => handleScrollTo(e, "home")}
            className="flex items-center shrink-0 z-10 overflow-visible"
            aria-label="Bricon Home"
          >
            <img
              src="/medical/bricon/logo.webp"
              alt="Bricon Logo"
              className="h-8 sm:h-9 md:h-10 lg:h-11 min-[2000px]:h-14 min-[2500px]:h-[76px] min-[3800px]:h-[120px] w-auto object-contain transition-transform"
            />
          </Link>

          {/* Center: Desktop Navigation (>=1036px) */}
          <nav className="hidden min-[1036px]:flex items-center justify-center space-x-6 xl:space-x-8 2xl:space-x-10 min-[2500px]:space-x-14 min-[3800px]:space-x-20 absolute left-1/2 -translate-x-1/2">
            {navLinks.map((link) => {
              const isActive = activeLink === link.id;
              return (
                <a
                  key={link.name}
                  href={`#${link.id}`}
                  onClick={(e) => handleScrollTo(e, link.id)}
                  className={`navbar relative cursor-pointer py-1.5 transition-colors select-none whitespace-nowrap text-center ${
                    isActive
                      ? "text-[#2A2A2A] !font-semibold underline underline-offset-[6px] decoration-2"
                      : "text-[#2A2A2A] hover:text-[#7EBA27] font-normal"
                  }`}
                >
                  {link.name}
                </a>
              );
            })}
          </nav>

          {/* Right: Globe + Get in Touch (>=1036px) */}
          <div className="hidden min-[1036px]:flex items-center gap-3 min-[2500px]:gap-5 min-[3800px]:gap-7 shrink-0 z-10">
            <button
              type="button"
              aria-label="Language Selector"
              className="w-8 h-8 sm:w-9 sm:h-9 lg:w-10 lg:h-10 min-[2500px]:w-14 min-[2500px]:h-14 min-[3800px]:w-20 min-[3800px]:h-20 rounded-full bg-black/[0.03] hover:bg-black/[0.07] flex items-center justify-center text-[#841C66] transition-colors cursor-pointer"
            >
              <Globe className="w-4 h-4 sm:w-4.5 sm:h-4.5 lg:w-5 lg:h-5 min-[2500px]:w-7 min-[2500px]:h-7 min-[3800px]:w-10 min-[3800px]:h-10" strokeWidth={1.8} />
            </button>

            <Button
              text="Get in Touch"
              href="#contact"
              className="!py-2 !px-5 min-[2500px]:!py-3 min-[2500px]:!px-8 min-[3800px]:!py-4 min-[3800px]:!px-11"
            />
          </div>

          {/* Mobile & Tablet Hamburger Toggle (<1036px) */}
          <div className="min-[1036px]:hidden flex items-center gap-2.5">
            <button
              type="button"
              aria-label="Language Selector"
              className="w-9 h-9 rounded-full bg-black/[0.03] flex items-center justify-center text-[#841C66]"
            >
              <Globe className="w-5 h-5" strokeWidth={1.8} />
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-[#2A2A2A] hover:text-[#7EBA27] focus:outline-none"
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

        {/* Mobile & Tablet Navigation Drawer (<1036px) */}
        {mobileMenuOpen && (
          <div className="min-[1036px]:hidden mt-2 bg-white rounded-2xl shadow-2xl p-5 border border-black/10 flex flex-col gap-4 animate-in fade-in slide-in-from-top-2 duration-200">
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
                        ? "text-[#7EBA27] font-semibold border-l-4 border-[#7EBA27] pl-3"
                        : "text-[#2A2A2A] hover:text-[#7EBA27] pl-3"
                    }`}
                  >
                    <span>{link.name}</span>
                  </a>
                );
              })}
            </nav>

            <div className="pt-2 border-t border-black/10">
              <Button
                text="Get in Touch"
                href="#contact"
                className="w-full"
              />
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
