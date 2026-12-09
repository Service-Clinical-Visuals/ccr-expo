"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import Button from "./Button";

const NAV_ITEMS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Products", href: "#products" },
  { label: "Brands", href: "#integration" },
  { label: "News", href: "#news" },
  { label: "Contact", href: "#contact" },
];

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [active, setActive] = useState("Home");
  const [visible, setVisible] = useState(false);

  // Hidden while the banner is in view; slides in once scrolled past it.
  useEffect(() => {
    const onScroll = () => {
      const banner = document.getElementById("banner-section");
      const bannerBottom = banner ? banner.offsetTop + banner.offsetHeight : window.innerHeight;
      if (window.scrollY >= bannerBottom - 80) {
        setVisible(true);
      } else {
        setVisible(false);
        setMobileMenuOpen(false);
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 w-full z-50 bg-white border-b border-black/5 shadow-md transition-all duration-300 ease-in-out ${
        visible ? "translate-y-0 opacity-100" : "-translate-y-full opacity-0 pointer-events-none"
      }`}
    >
      <div className="custom-container">
        <div className="flex items-center justify-between gap-3 sm:gap-6 h-[60px] sm:h-[64px] xl:h-[3.9vw] xl:min-h-[64px]">
          {/* Logo */}
          <Link href="#home" className="flex items-center min-w-0 flex-shrink" aria-label="Geratherm Home">
            <img
              src="/medical/geratherm/h-logo.webp"
              alt="Geratherm"
              className="h-[20px] min-[381px]:h-[24px] sm:h-[30px] xl:h-[2.2vw] w-auto max-w-full object-contain"
            />
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden xl:flex items-center gap-10 2xl:gap-[2.1vw]">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setActive(item.label)}
                className={`header-link font-body transition-colors hover:text-[var(--primary)] ${
                  active === item.label ? "text-[var(--heading)] font-bold" : "text-[var(--heading)]"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* CTA + Mobile toggle */}
          <div className="flex items-center gap-2 sm:gap-4 flex-shrink-0">
            {/* Visible at every size; tighter padding on phones so logo + button + toggle fit at 320px */}
            <Button href="#contact" className="header-cta max-sm:px-[0.8em] max-sm:py-[0.5em]">
              Request Quote
            </Button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="xl:hidden w-9 h-9 sm:w-10 sm:h-10 flex-shrink-0 rounded-full bg-[var(--primary-soft)] text-[var(--heading)] flex items-center justify-center hover:text-[var(--primary)] transition-colors focus:outline-none"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="xl:hidden mb-4 rounded-2xl bg-white border border-black/10 shadow-lg p-5 max-h-[75vh] overflow-y-auto">
            <nav className="flex flex-col">
              {NAV_ITEMS.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => {
                    setActive(item.label);
                    setMobileMenuOpen(false);
                  }}
                  className={`header-link font-body font-medium py-3 border-b border-black/10 last:border-b-0 hover:text-[var(--primary)] ${
                    active === item.label ? "text-[var(--primary)]" : "text-[var(--heading)]"
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
