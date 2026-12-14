"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ChevronDown, Menu, X } from "lucide-react";
import { TAB_EVENT, type Tab } from "./Products";

const NAV_ITEMS: { label: string; href: string; tab?: Tab }[] = [
  { label: "Getemed", href: "#about" },
  { label: "Monitoring", href: "#products", tab: "Monitoring" },
  { label: "Cardiology", href: "#products", tab: "Cardiology" },
  { label: "Telemonitoring", href: "#products", tab: "Telemonitoring" },
  { label: "Support", href: "#contact" },
];

const LANGUAGES = [
  { code: "ENG", label: "English" },
  { code: "DEU", label: "Deutsch" },
];

function FlagUS({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 28 20" className={className} aria-hidden>
      <rect width="28" height="20" rx="2" fill="#fff" />
      {[0, 2, 4, 6, 8, 10, 12].map((i) => (
        <rect key={i} y={(i * 20) / 13} width="28" height={20 / 13} fill="#D52B1E" />
      ))}
      <rect width="12" height={(7 * 20) / 13} fill="#1E3A8A" />
    </svg>
  );
}

function FlagDE({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 28 20" className={className} aria-hidden>
      <rect width="28" height="6.67" fill="#000" />
      <rect y="6.67" width="28" height="6.67" fill="#DD0000" />
      <rect y="13.33" width="28" height="6.67" fill="#FFCE00" />
    </svg>
  );
}

const Flag = ({ code, className }: { code: string; className?: string }) =>
  code === "DEU" ? <FlagDE className={className} /> : <FlagUS className={className} />;

function LanguageSwitch() {
  const [open, setOpen] = useState(false);
  const [lang, setLang] = useState("ENG");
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
        className="header-link font-head font-semibold flex items-center gap-[0.9em] rounded-[8px] border border-[var(--primary)] px-[1.3em] py-[0.55em] text-[var(--primary)] hover:bg-[var(--primary)]/5 transition-colors cursor-pointer"
      >
        <Flag code={lang} className="w-[1.45em] h-auto rounded-[2px]" />
        <span>{lang}</span>
        <ChevronDown className={`w-[1em] h-[1em] transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      {open && (
        <ul
          role="listbox"
          className="absolute right-0 top-full mt-2 min-w-full rounded-[8px] border border-black/10 bg-white shadow-lg py-1 z-10"
        >
          {LANGUAGES.map((l) => (
            <li
              key={l.code}
              role="option"
              aria-selected={lang === l.code}
              onClick={() => {
                setLang(l.code);
                setOpen(false);
              }}
              className={`header-link font-head font-semibold flex items-center gap-[0.6em] px-4 py-2 whitespace-nowrap cursor-pointer hover:bg-[var(--card-bg)] ${
                lang === l.code ? "text-[var(--primary)]" : "text-[var(--heading)]"
              }`}
            >
              <Flag code={l.code} className="w-[1.45em] h-auto rounded-[2px]" />
              {l.code}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [active, setActive] = useState("Getemed");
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

  const select = (item: (typeof NAV_ITEMS)[number]) => {
    setActive(item.label);
    setMobileMenuOpen(false);
    if (item.tab) window.dispatchEvent(new CustomEvent(TAB_EVENT, { detail: item.tab }));
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 w-full z-50 bg-white border-b border-black/5 shadow-md transition-all duration-300 ease-in-out ${
        visible ? "translate-y-0 opacity-100" : "-translate-y-full opacity-0 pointer-events-none"
      }`}
    >
      <div className="custom-container">
        <div className="flex items-center justify-between gap-6 h-[72px] xl:h-[5vw] min-h-[72px]">
          {/* Logo */}
          <Link href="#home" className="flex items-center flex-shrink-0" aria-label="GETEMED Home">
            <img
              src="/medical/getemed/h-logo.webp"
              alt="getemed"
              className="h-[32px] xl:h-[2.4vw] w-auto object-contain"
            />
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden xl:flex items-center gap-10 2xl:gap-[3.2vw]">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => select(item)}
                className={`header-link font-head transition-colors hover:text-[var(--primary)] ${
                  active === item.label ? "text-[var(--primary)] font-semibold" : "text-[var(--heading)] font-medium"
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
                  onClick={() => select(item)}
                  className={`header-link font-head font-semibold py-3 border-b border-black/10 last:border-b-0 hover:text-[var(--primary)] ${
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
