"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

const NAV_ITEMS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Product", href: "#products" },
  { label: "Events", href: "#events" },
  { label: "Downloads", href: "#products" },
  { label: "News", href: "#events" },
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
        <div className="flex items-center justify-between gap-6 h-[64px] xl:h-[4.2vw] min-h-[64px]">
          {/* Logo */}
          <Link href="#home" className="flex items-center flex-shrink-0" aria-label="Ingenious Medical Home">
            <img
              src="/medical/ingenious/h-logo1.webp"
              alt="Ingenious Medical"
              width={224}
              height={33}
              className="w-auto h-auto max-w-[150px] xl:max-w-full object-contain"
            />
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden xl:flex items-center gap-10 2xl:gap-[3.1vw]">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setActive(item.label)}
                className={`header-link font-body transition-colors hover:text-[var(--primary)] ${
                  active === item.label ? "text-[var(--primary)] font-semibold" : "text-[var(--heading)]"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Aesthetics logo + Mobile toggle */}
          <div className="flex items-center gap-4 flex-shrink-0">
            <img
              src="/medical/ingenious/h-logo2.webp"
              alt="Ingenious Aesthetics"
              width={216}
              height={58}
              className="hidden sm:block w-auto h-auto max-w-[140px] xl:max-w-full object-contain"
            />
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="xl:hidden w-10 h-10 rounded-full bg-[var(--primary-soft)] text-[var(--heading)] flex items-center justify-center hover:text-[var(--primary)] transition-colors focus:outline-none"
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
