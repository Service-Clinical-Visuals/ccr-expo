"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Menu, Search, X } from "lucide-react";
import Button from "./Button";
import { PRODUCTS, TABS, selectTab } from "./Products";

const NAV_ITEMS = [
  { label: "Pursue", href: "#about" },
  { label: "Product", href: "#products" },
  { label: "Quality", href: "#quality" },
  { label: "Contact", href: "#contact" },
];

const LANGUAGES = ["English", "Deutsch"];

const ALL_PRODUCTS = TABS.flatMap((tab) => PRODUCTS[tab].map((p) => ({ ...p, tab })));

const iconBtnCls =
  "flex items-center justify-center w-10 h-10 xl:w-[1.6vw] xl:h-[1.6vw] xl:min-w-[26px] xl:min-h-[26px] text-[var(--primary)] hover:opacity-70 transition-opacity cursor-pointer";
const panelCls = "absolute right-0 top-full mt-3 rounded-[8px] border border-black/10 bg-white shadow-lg z-10";

type Panel = "language" | "search" | "menu" | null;

export default function Header() {
  const [panel, setPanel] = useState<Panel>(null);
  const [active, setActive] = useState("Pursue");
  const [visible, setVisible] = useState(false);
  const [lang, setLang] = useState("English");
  const [query, setQuery] = useState("");
  const ref = useRef<HTMLElement>(null);

  const toggle = (next: Panel) => setPanel((p) => (p === next ? null : next));

  // Hidden while the banner is in view; slides in once scrolled past it.
  useEffect(() => {
    const onScroll = () => {
      const banner = document.getElementById("banner-section");
      const bannerBottom = banner ? banner.offsetTop + banner.offsetHeight : window.innerHeight;
      const past = window.scrollY >= bannerBottom - 80;
      setVisible(past);
      if (!past) setPanel(null);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  // Close any open panel on outside click or Escape.
  useEffect(() => {
    if (!panel) return;
    const onDown = (e: MouseEvent) => {
      if (!ref.current?.contains(e.target as Node)) setPanel(null);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setPanel(null);
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [panel]);

  const term = query.trim().toLowerCase();
  const results = term ? ALL_PRODUCTS.filter((p) => `${p.name} ${p.tab}`.toLowerCase().includes(term)) : [];

  return (
    <header
      ref={ref}
      inert={!visible}
      className={`fixed top-0 left-0 right-0 w-full z-50 bg-white border-b border-black/5 shadow-md transition-all duration-300 ease-in-out ${
        visible ? "translate-y-0 opacity-100" : "-translate-y-full opacity-0 pointer-events-none"
      }`}
    >
      <div className="custom-container relative">
        <div className="flex items-center justify-between gap-3 h-[72px] xl:h-[5.4vw] min-h-[72px]">
          {/* Logo */}
          <div className="flex min-w-0 xl:flex-1">
            <Link href="#home" className="flex items-center min-w-0" aria-label="REDA Instrumente Home">
              <img
                src="/medical/reda/h-logo.webp"
                alt="REDA Instrumente GmbH, EU-MDR"
                className="h-auto w-auto max-w-full max-h-[36px] xl:max-h-none xl:h-[2.6vw] object-contain"
              />
            </Link>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden xl:flex items-center gap-[2.2vw]">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setActive(item.label)}
                className={`header-link font-body transition-colors hover:text-[var(--primary)] ${
                  active === item.label ? "text-[var(--primary)]" : "text-black"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Language, search, CTA + mobile toggle */}
          <div className="flex items-center xl:justify-end xl:flex-1 gap-1 sm:gap-2 xl:gap-[0.9vw] flex-shrink-0">
            <div className="relative">
              <button
                type="button"
                onClick={() => toggle("language")}
                aria-label={`Language: ${lang}`}
                aria-expanded={panel === "language"}
                className={iconBtnCls}
              >
                <img src="/medical/reda/icon1.webp" alt="" className="w-7 h-7 xl:w-full xl:h-full object-contain" />
              </button>
              {panel === "language" && (
                <ul className={`${panelCls} py-1`}>
                  {LANGUAGES.map((l) => (
                    <li key={l}>
                      <button
                        type="button"
                        aria-pressed={lang === l}
                        onClick={() => {
                          setLang(l);
                          setPanel(null);
                        }}
                        className={`header-link font-body w-full text-left px-5 py-2 cursor-pointer hover:bg-[var(--section-bg)] ${
                          lang === l ? "text-[var(--primary)]" : "text-[var(--heading)]"
                        }`}
                      >
                        {l}
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <button
              type="button"
              onClick={() => toggle("search")}
              aria-label="Search products"
              aria-expanded={panel === "search"}
              className={iconBtnCls}
            >
              <Search className="w-7 h-7 xl:w-full xl:h-full" strokeWidth={1.75} />
            </button>

            <span aria-hidden className="hidden md:block w-px h-10 xl:h-[3vw] bg-black/25" />

            <div className="hidden md:block">
              <Button href="#contact" size="sm">
                Larger Check
              </Button>
            </div>

            <button
              type="button"
              onClick={() => toggle("menu")}
              className="xl:hidden w-10 h-10 rounded-full bg-[var(--section-bg)] text-[var(--heading)] flex items-center justify-center hover:text-[var(--primary)] transition-colors cursor-pointer"
              aria-label="Toggle navigation menu"
              aria-expanded={panel === "menu"}
            >
              {panel === "menu" ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Search */}
        {panel === "search" && (
          <div className={`${panelCls} w-full sm:w-[420px] min-[1921px]:w-[25vw] p-4`}>
            <input
              type="search"
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search products"
              aria-label="Search products"
              className="header-link font-body w-full rounded-[8px] border border-[var(--primary)] px-4 py-2 text-[var(--heading)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/30"
            />
            {term && (
              <ul className="mt-2 max-h-[50vh] overflow-y-auto" data-lenis-prevent>
                {results.map((p) => (
                  <li key={p.image}>
                    <Link
                      href="#products"
                      onClick={() => {
                        selectTab(p.tab);
                        setActive("Product");
                        setPanel(null);
                        setQuery("");
                      }}
                      className="footer-text font-body flex justify-between gap-4 rounded-[6px] px-3 py-2 text-[var(--heading)] hover:bg-[var(--section-bg)] hover:text-[var(--primary)]"
                    >
                      <span>{p.name}</span>
                      <span className="opacity-60 whitespace-nowrap">{p.tab}</span>
                    </Link>
                  </li>
                ))}
                {results.length === 0 && (
                  <li className="footer-text font-body px-3 py-2 text-[var(--body)]">No products found</li>
                )}
              </ul>
            )}
          </div>
        )}

        {/* Mobile Drawer */}
        {panel === "menu" && (
          <div className="xl:hidden mb-4 rounded-2xl bg-white border border-black/10 shadow-lg p-5 max-h-[75vh] overflow-y-auto">
            <nav className="flex flex-col">
              {NAV_ITEMS.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => {
                    setActive(item.label);
                    setPanel(null);
                  }}
                  className={`header-link font-body py-3 border-b border-black/10 last:border-b-0 hover:text-[var(--primary)] ${
                    active === item.label ? "text-[var(--primary)]" : "text-[var(--heading)]"
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </nav>
            <div className="md:hidden mt-4" onClick={() => setPanel(null)}>
              <Button href="#contact" size="sm">
                Larger Check
              </Button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
