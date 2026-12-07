"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ChevronDown, Menu, X } from "lucide-react";

const NAV_ITEMS = [
  { label: "Home", href: "#home" },
  { label: "Products", href: "#products" },
  { label: "Events", href: "#events" },
  { label: "News", href: "#news" },
  { label: "Company", href: "#about" },
  { label: "Contact", href: "#contact" },
];

function LanguageSwitch() {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, [open]);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="listbox"
        aria-expanded={open}
        className="header-link font-body flex items-center gap-[0.5em] text-[var(--heading)] hover:text-[var(--primary)] transition-colors cursor-pointer"
      >
        <img src="/medical/gbuk/icon1.webp" alt="" aria-hidden className="w-[1.1em] h-[1.1em] object-contain" />
        <span>UK | EN</span>
        <ChevronDown className={`w-[0.9em] h-[0.9em] transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      {open && (
        <ul
          role="listbox"
          className="absolute right-0 top-full mt-2 min-w-full rounded-[8px] border border-black/10 bg-white shadow-lg py-1 z-10"
        >
          <li
            role="option"
            aria-selected
            onClick={() => setOpen(false)}
            className="header-link font-body flex items-center gap-[0.5em] px-4 py-2 whitespace-nowrap text-[var(--primary)] cursor-pointer hover:bg-[var(--card-bg)]"
          >
            <img src="/medical/gbuk/icon1.webp" alt="" aria-hidden className="w-[1.1em] h-[1.1em] object-contain" />
            UK | EN
          </li>
        </ul>
      )}
    </div>
  );
}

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
        <div className="flex items-center justify-between gap-6 h-[64px] xl:h-[4.4vw] min-h-[64px]">
          {/* Logo */}
          <Link href="#home" className="flex items-center flex-shrink-0" aria-label="GBUK Home">
            <img
              src="/medical/gbuk/h-logo.webp"
              alt="GBUK"
              className="h-[32px] xl:h-[2.1vw] min-[1921px]:h-[2.3vw] w-auto object-contain"
            />
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden xl:flex items-center gap-10 2xl:gap-[3vw]">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setActive(item.label)}
                className={`header-link font-body transition-colors hover:text-[var(--primary)] ${
                  active === item.label
                    ? "text-[var(--primary)] font-medium underline underline-offset-[0.35em] decoration-[1.5px]"
                    : "text-[var(--heading)]"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Language + Mobile toggle */}
          <div className="flex items-center gap-4 flex-shrink-0">
            <LanguageSwitch />
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="xl:hidden w-10 h-10 rounded-full bg-[var(--card-bg)] text-[var(--heading)] flex items-center justify-center hover:text-[var(--primary)] transition-colors focus:outline-none"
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
