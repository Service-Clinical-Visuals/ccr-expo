"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ChevronDown, Menu, Search, ShoppingCart, X } from "lucide-react";
import Button from "./Button";
import { IMG, NAV_ITEMS, PRODUCTS, PRODUCT_CATEGORIES } from "./data";

const LANGUAGES = ["EN", "DE", "ES"];

const circleBtnCls =
  "flex items-center justify-center w-9 h-9 xl:w-[1.75vw] xl:h-[1.75vw] xl:min-w-[26px] xl:min-h-[26px] rounded-full border border-white text-white hover:bg-white hover:text-[var(--primary)] transition-colors cursor-pointer";
const panelCls = "absolute top-full mt-3 rounded-[8px] border border-black/10 bg-white shadow-lg z-10";

type Panel = "language" | "search" | "menu" | "products" | null;

export default function Header() {
  const [panel, setPanel] = useState<Panel>(null);
  const [active, setActive] = useState("Home");
  const [lang, setLang] = useState("EN");
  const [query, setQuery] = useState("");
  const [visible, setVisible] = useState(false);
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
  const results = term ? PRODUCTS.filter((p) => p.name.toLowerCase().includes(term)) : [];

  const go = (label: string) => {
    setActive(label);
    setPanel(null);
  };

  return (
    <header
      ref={ref}
      inert={!visible}
      className={`fixed top-0 left-0 right-0 z-50 w-full bg-white shadow-md transition-all duration-300 ease-in-out ${
        visible ? "translate-y-0 opacity-100" : "-translate-y-full opacity-0 pointer-events-none"
      }`}
    >
      {/* Slanted red panel behind the actions */}
      <div
        aria-hidden
        className="rg-slant-header absolute inset-y-0 right-0 w-[160px] sm:w-[250px] md:w-[52%] lg:w-[45%] xl:w-[38.5%] bg-[var(--primary)]"
      />

      <div className="custom-container relative">
        <div className="flex items-center justify-between gap-3 h-[64px] xl:h-[4.4vw] xl:min-h-[60px]">
          {/* Logo */}
          <Link href="#home" onClick={() => go("Home")} className="flex items-center min-w-0" aria-label="RG Medical Home">
            <img
              src={`${IMG}/h-logo.webp`}
              alt="RG Medical"
              className="h-[26px] min-[400px]:h-[30px] sm:h-[34px] xl:h-[2.9vw] w-auto object-contain"
            />
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden xl:flex items-center gap-[1.6vw] mr-auto ml-[6vw]">
            {NAV_ITEMS.map((item) =>
              item.dropdown ? (
                <div key={item.label} className="relative">
                  <button
                    type="button"
                    onClick={() => toggle("products")}
                    aria-expanded={panel === "products"}
                    className={`header-link flex items-center gap-[0.3em] cursor-pointer transition-colors hover:text-[var(--primary)] ${
                      active === item.label || panel === "products" ? "text-[var(--primary)]" : "text-[var(--heading)]"
                    }`}
                  >
                    {item.label}
                    <ChevronDown
                      aria-hidden
                      className={`w-[1em] h-[1em] transition-transform ${panel === "products" ? "rotate-180" : ""}`}
                    />
                  </button>
                  {panel === "products" && (
                    <ul className={`${panelCls} left-0 py-2 min-w-[14em]`}>
                      {PRODUCT_CATEGORIES.map((c) => (
                        <li key={c}>
                          <Link
                            href="#products"
                            onClick={() => go(item.label)}
                            className="header-link block px-5 py-2 text-[var(--heading)] hover:bg-[var(--section-bg)] hover:text-[var(--primary)]"
                          >
                            {c}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ) : (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => go(item.label)}
                  className={`header-link transition-colors hover:text-[var(--primary)] ${
                    active === item.label ? "text-[var(--primary)]" : "text-[var(--heading)]"
                  }`}
                >
                  {item.label}
                </Link>
              ),
            )}
          </nav>

          {/* Actions */}
          <div className="relative flex items-center gap-2 xl:gap-[0.7vw] flex-shrink-0">
            <button
              type="button"
              onClick={() => toggle("search")}
              aria-label="Search products"
              aria-expanded={panel === "search"}
              className={circleBtnCls}
            >
              <Search className="w-[55%] h-[55%]" strokeWidth={2} />
            </button>
            <Link href="#products" aria-label="Products cart" className={`${circleBtnCls} max-sm:hidden md:max-xl:hidden`}>
              <ShoppingCart className="w-[55%] h-[55%]" strokeWidth={2} />
            </Link>

            <span aria-hidden className="hidden xl:block w-px h-8 xl:h-[2vw] bg-white/60 mx-1 xl:mx-[0.3vw]" />

            {/* Language */}
            <div className="relative hidden md:block">
              <button
                type="button"
                onClick={() => toggle("language")}
                aria-label={`Language: ${lang}`}
                aria-expanded={panel === "language"}
                className="header-link flex items-center gap-[0.35em] h-9 xl:h-[1.75vw] xl:min-h-[26px] px-[0.6em] rounded-[4px] bg-white text-[var(--heading)] shadow-[0_2px_4px_rgba(0,0,0,0.25)] cursor-pointer"
              >
                {lang}
                <svg aria-hidden viewBox="0 0 10 6" className="w-[0.7em] h-[0.7em]" fill="currentColor">
                  <path d="M0 0h10L5 6z" />
                </svg>
              </button>
              {panel === "language" && (
                <ul className={`${panelCls} right-0 py-1`}>
                  {LANGUAGES.map((l) => (
                    <li key={l}>
                      <button
                        type="button"
                        aria-pressed={lang === l}
                        onClick={() => {
                          setLang(l);
                          setPanel(null);
                        }}
                        className={`header-link w-full text-left px-5 py-2 cursor-pointer hover:bg-[var(--section-bg)] ${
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

            <div className="hidden md:block ml-1 xl:ml-[0.4vw]">
              <Button href="#contact" variant="solid">
                Contact Us
              </Button>
            </div>

            <button
              type="button"
              onClick={() => toggle("menu")}
              className="xl:hidden w-10 h-10 rounded-full bg-white text-[var(--heading)] flex items-center justify-center hover:text-[var(--primary)] transition-colors cursor-pointer"
              aria-label="Toggle navigation menu"
              aria-expanded={panel === "menu"}
            >
              {panel === "menu" ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Search */}
        {panel === "search" && (
          <div className={`${panelCls} right-0 w-full sm:w-[420px] min-[1921px]:w-[25vw] p-4`}>
            <input
              type="search"
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search products"
              aria-label="Search products"
              className="header-link w-full rounded-[8px] border border-[var(--primary)] px-4 py-2 text-[var(--heading)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/30"
            />
            {term && (
              <ul className="mt-2 max-h-[50vh] overflow-y-auto" data-lenis-prevent>
                {results.map((p) => (
                  <li key={p.image}>
                    <Link
                      href="#products"
                      onClick={() => {
                        go("Products");
                        setQuery("");
                      }}
                      className="footer-text block rounded-[6px] px-3 py-2 text-[var(--heading)] hover:bg-[var(--section-bg)] hover:text-[var(--primary)]"
                    >
                      {p.name}
                    </Link>
                  </li>
                ))}
                {results.length === 0 && (
                  <li className="footer-text px-3 py-2 text-[var(--body)]">No products found</li>
                )}
              </ul>
            )}
          </div>
        )}

        {/* Mobile Drawer */}
        {panel === "menu" && (
          <div className="xl:hidden absolute left-0 right-0 top-full mt-2 rounded-2xl bg-white border border-black/10 shadow-lg p-5 max-h-[75vh] overflow-y-auto">
            <nav className="flex flex-col">
              {NAV_ITEMS.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => go(item.label)}
                  className={`header-link py-3 border-b border-black/10 last:border-b-0 hover:text-[var(--primary)] ${
                    active === item.label ? "text-[var(--primary)]" : "text-[var(--heading)]"
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </nav>
            <div className="md:hidden mt-4 flex items-center justify-between gap-3">
              <div className="flex gap-2">
                {LANGUAGES.map((l) => (
                  <button
                    key={l}
                    type="button"
                    aria-pressed={lang === l}
                    onClick={() => setLang(l)}
                    className={`header-link px-3 py-1 rounded-[4px] border cursor-pointer ${
                      lang === l
                        ? "border-[var(--primary)] text-[var(--primary)]"
                        : "border-black/15 text-[var(--heading)]"
                    }`}
                  >
                    {l}
                  </button>
                ))}
              </div>
              <span onClick={() => setPanel(null)}>
                <Button href="#contact">Contact Us</Button>
              </span>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
