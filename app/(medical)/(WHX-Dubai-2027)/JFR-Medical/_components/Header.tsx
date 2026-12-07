"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Button from "./Button";

interface NavLink {
  name: string;
  id: string;
}

const navLinks: NavLink[] = [
  { name: "Home", id: "home" },
  { name: "About", id: "about" },
  { name: "Products", id: "products" },
  { name: "Downloads", id: "downloads" },
  { name: "News", id: "news" },
  { name: "Contact", id: "contact" },
];

const Header = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeLink, setActiveLink] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      const heroEl = document.getElementById("home");
      const heroHeight = heroEl ? heroEl.offsetHeight : window.innerHeight;
      setIsVisible(window.scrollY >= heroHeight - 40);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleScrollTo = (
    e: React.MouseEvent<HTMLAnchorElement>,
    id: string
  ) => {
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
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 w-full z-50 bg-white border-b border-gray-200/80 shadow-xs transition-all duration-500 ease-in-out ${
        isVisible
          ? "translate-y-0 opacity-100 pointer-events-auto"
          : "-translate-y-full opacity-0 pointer-events-none"
      }`}
    >
      <div className="custom-container">
        <div className="w-full h-16 sm:h-[72px] lg:h-20 min-[2500px]:h-28 min-[3800px]:h-36 flex items-center justify-between gap-4 relative">
          {/* Left: Logo */}
          <Link
            href="#home"
            onClick={(e) => handleScrollTo(e, "home")}
            className="flex items-center shrink-0 z-10"
            aria-label="JFR Medical Home"
          >
            <img
              src="/medical/JFR-Medical/logo.webp"
              alt="JFR Medical Instruments GmbH"
              className="h-8 sm:h-9 md:h-10 lg:h-11 min-[2500px]:h-16 min-[3800px]:h-24 w-auto object-contain"
            />
          </Link>

          {/* Center: Desktop Navigation (begins at 1036px) */}
          <nav className="hidden lg:flex items-center justify-center space-x-6 lg:space-x-8 xl:space-x-10 min-[2500px]:space-x-14 min-[3800px]:space-x-20 absolute left-1/2 -translate-x-1/2">
            {navLinks.map((link) => {
              const isActive = activeLink === link.id;
              return (
                <a
                  key={link.name}
                  href={`#${link.id}`}
                  onClick={(e) => handleScrollTo(e, link.id)}
                  className={`navbar cursor-pointer py-1.5 transition-colors select-none whitespace-nowrap ${
                    isActive
                      ? "text-[#D82528] font-medium"
                      : "text-black/90 hover:text-[#D82528]"
                  }`}
                >
                  {link.name}
                </a>
              );
            })}
          </nav>

          {/* Right: Request Quote CTA (begins at 1036px) */}
          <div className="hidden lg:flex items-center shrink-0 z-10">
            <Button
              text="Request Quote"
              href="#contact"
              variant="primary"
              className="px-5 py-2"
            />
          </div>

          {/* Mobile & Tablet Hamburger Toggle (active up to 1035px) */}
          <div className="lg:hidden flex items-center">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-black hover:text-[#D82528] focus:outline-none cursor-pointer"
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

        {/* Mobile & Tablet Navigation Drawer (active up to 1035px) */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="lg:hidden overflow-hidden"
            >
              <div className="pb-5 pt-2 border-t border-gray-100 flex flex-col gap-4 bg-white">
                <nav className="flex flex-col space-y-2.5">
                  {navLinks.map((link) => {
                    const isActive = activeLink === link.id;
                    return (
                      <a
                        key={link.name}
                        href={`#${link.id}`}
                        onClick={(e) => handleScrollTo(e, link.id)}
                        className={`navbar py-1.5 pl-3 transition-colors ${
                          isActive
                            ? "text-[#D82528] font-semibold border-l-4 border-[#D82528]"
                            : "text-black/85 hover:text-[#D82528]"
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
                    className="relative overflow-hidden group/btn w-full bg-[#D82528] text-white button py-2 flex items-center justify-center"
                  >
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 bg-[#A00013] -translate-x-full group-hover/btn:translate-x-0 transition-transform duration-300 ease-out pointer-events-none"
                    />
                    <span className="relative z-10">Request Quote</span>
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
};

export default Header;
