"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, ChevronDown, Globe } from "lucide-react";

interface NavLink {
  name: string;
  id: string;
  hasDropdown?: boolean;
}

const navLinks: NavLink[] = [
  { name: "Home", id: "home" },
  { name: "About Us", id: "about", hasDropdown: true },
  { name: "Products", id: "products", hasDropdown: true },
  { name: "Services", id: "surgical-benefits", hasDropdown: true },
  { name: "News", id: "news" },
  { name: "Contact", id: "contact" },
];

const Header = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeLink, setActiveLink] = useState("home");
  const [lang, setLang] = useState<"DE" | "EN" | "ES">("EN");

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
      const heroEl = document.getElementById("home");
      const heroHeight = heroEl ? heroEl.offsetHeight : window.innerHeight;
      const threshold = heroHeight - 80;
      setIsVisible(window.scrollY >= threshold);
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
      className={`fixed top-0 left-0 right-0 w-full z-50 bg-white/95 backdrop-blur-md border-b border-gray-300 shadow-md transition-all duration-500 ease-in-out ${
        isVisible
          ? "translate-y-0 opacity-100 pointer-events-auto"
          : "-translate-y-full opacity-0 pointer-events-none"
      }`}
    >
      <div className="custom-container">
        <div className="relative w-full flex items-center justify-between gap-4 py-3 sm:py-4 min-[1300px]:py-4 2k:py-6 4k:py-8">
          {/* Left: Logo */}
          <Link
            href="#home"
            onClick={(e) => handleScrollTo(e, "home")}
            className="flex items-center shrink-0 z-10"
            aria-label="DEWIMED Home"
          >
            <img
              src="/medical/dewimed/logo.webp"
              alt="DEWIMED Smart Innovation Logo"
              className="h-8 sm:h-9 md:h-10 min-[1300px]:!h-11 2k:!h-16 4k:!h-24 w-auto object-contain"
            />
          </Link>

          {/* Center: Horizontally Centered Desktop Navigation (begins at 1300px) */}
          <nav className="hidden min-[1300px]:flex items-center justify-center gap-5 xl:gap-7 2xl:gap-9 2k:gap-14 4k:gap-20 absolute left-1/2 -translate-x-1/2">
            {navLinks.map((link) => {
              const isActive = activeLink === link.id;
              return (
                <a
                  key={link.name}
                  href={`#${link.id}`}
                  onClick={(e) => handleScrollTo(e, link.id)}
                  className={`navbar whitespace-nowrap cursor-pointer py-1 transition-colors select-none flex items-center gap-1 2k:gap-2 4k:gap-3 ${
                    isActive
                      ? "text-[var(--color-primary)] font-extrabold"
                      : "text-[var(--color-muted)] hover:text-[var(--color-primary)] font-normal"
                  }`}
                >
                  <span>{link.name}</span>
                  {link.hasDropdown && (
                    <ChevronDown
                      className="w-4 h-4 min-[1280px]:w-4.5 min-[1280px]:h-4.5 2k:w-7 2k:h-7 4k:w-10 4k:h-10 text-[var(--color-accent)] shrink-0"
                      strokeWidth={2.5}
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Right: Product Portal CTA + Language Selector */}
          <div className="hidden min-[1300px]:flex items-center gap-4 xl:gap-6 2k:gap-8 4k:gap-12 shrink-0 z-10">
            <Link
              href="#products"
              onClick={(e) => handleScrollTo(e, "products")}
              className="bg-[var(--color-primary)] hover:bg-[var(--color-secondary)] border border-transparent hover:border-[var(--color-accent)] text-white px-5 py-2.5 2k:px-8 2k:py-3.5 4k:px-12 4k:py-5 rounded-full transition-all duration-500 ease-in-out shadow-sm hover:shadow-lg hover:shadow-[#0C3E6B]/25 hover:-translate-y-0.5 active:translate-y-0 active:scale-95 cursor-pointer"
            >
              <span className="button tracking-wide whitespace-nowrap">
                Product Portal
              </span>
            </Link>

            <div className="flex items-center gap-2 2k:gap-3.5 4k:gap-5">
              <Globe
                className="w-5 h-5 min-[1280px]:w-6 min-[1280px]:h-6 2k:w-9 2k:h-9 4k:w-12 4k:h-12 text-[var(--color-accent)] shrink-0"
                strokeWidth={2}
              />
              <div className="navbar flex items-center gap-1 font-semibold text-[#1E1E1E]">
                {(["DE", "EN", "ES"] as const).map((code, idx) => (
                  <span key={code} className="inline-flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => setLang(code)}
                      className={`cursor-pointer transition-colors ${
                        lang === code
                          ? "text-[var(--color-primary)] font-bold"
                          : "text-[#1E1E1E] hover:text-[var(--color-accent)]"
                      }`}
                    >
                      {code}
                    </button>
                    {idx < 2 && <span className="text-[#1E1E1E]/50">|</span>}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Mobile & Tablet Toggle Button (active up to 1299px) */}
          <div className="min-[1300px]:hidden flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-[var(--color-primary)] hover:text-[var(--color-accent)] focus:outline-none cursor-pointer"
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8" />
              ) : (
                <Menu className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile & Tablet Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="min-[1300px]:hidden pb-5 pt-3 border-t border-gray-200 flex flex-col gap-4 bg-white">
            <nav className="flex flex-col space-y-2.5">
              {navLinks.map((link) => {
                const isActive = activeLink === link.id;
                return (
                  <a
                    key={link.name}
                    href={`#${link.id}`}
                    onClick={(e) => handleScrollTo(e, link.id)}
                    className={`navbar py-1.5 transition-colors flex items-center justify-between ${
                      isActive
                        ? "text-[var(--color-primary)] font-bold border-l-4 border-[var(--color-accent)] pl-3"
                        : "text-[var(--color-muted)] hover:text-[var(--color-primary)] pl-3"
                    }`}
                  >
                    <span>{link.name}</span>
                    {link.hasDropdown && (
                      <ChevronDown className="w-4 h-4 sm:w-5 sm:h-5 text-[var(--color-accent)]" />
                    )}
                  </a>
                );
              })}
            </nav>

            <div className="pt-3 border-t border-gray-200 flex items-center justify-between gap-4">
              <Link
                href="#products"
                onClick={(e) => handleScrollTo(e, "products")}
                className="flex-1 bg-[var(--color-primary)] hover:bg-[var(--color-secondary)] text-white py-2.5 px-5 rounded-full flex items-center justify-center transition-all duration-500 ease-in-out"
              >
                <span className="button">Product Portal</span>
              </Link>

              <div className="flex items-center gap-1.5 shrink-0">
                <Globe className="w-5 h-5 sm:w-6 sm:h-6 text-[var(--color-accent)]" strokeWidth={2} />
                <div className="navbar flex items-center gap-1 font-semibold text-[#1E1E1E]">
                  {(["DE", "EN", "ES"] as const).map((code, idx) => (
                    <span key={code} className="inline-flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => setLang(code)}
                        className={`cursor-pointer ${
                          lang === code ? "text-[var(--color-primary)] font-bold" : "text-[#1E1E1E]"
                        }`}
                      >
                        {code}
                      </button>
                      {idx < 2 && <span className="text-[#1E1E1E]/50">|</span>}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
