"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Button from "./Button";
import Eyebrow from "./Eyebrow";

interface Product {
  name: string;
  image: string;
}

export const TABS = ["ENT", "Neurosurgery", "Plastic Surgery", "Other"] as const;
export type Tab = (typeof TABS)[number];

export const PRODUCTS: Record<Tab, Product[]> = {
  ENT: [
    { name: "McCOY Laryngoscope", image: "/medical/reda/ent1.webp" },
    { name: "McINTOSH Laryngoscope Set", image: "/medical/reda/ent2.webp" },
    { name: "Laryngoscope Blade, McINTOSH", image: "/medical/reda/ent3.webp" },
  ],
  Neurosurgery: [
    { name: "McKENZIE, Setting Pliers", image: "/medical/reda/neuro1.webp" },
    { name: "Silver Clips", image: "/medical/reda/neuro2.webp" },
    { name: "OLIVECRONA TOENNIS (Scoville)", image: "/medical/reda/neuro3.webp" },
    { name: "SMITHWICK, Setting Pliers", image: "/medical/reda/neuro4.webp" },
    { name: "CRUTCHFIELD, Skull Holder, 10cm Wide", image: "/medical/reda/neuro5.webp" },
    { name: "Single-Row Clip Holder 41020-00", image: "/medical/reda/neuro6.webp" },
  ],
  "Plastic Surgery": [
    { name: "McCOY Laryngoscope", image: "/medical/reda/plastic1.webp" },
    { name: "McINTOSH Laryngoscope Set", image: "/medical/reda/plastic2.webp" },
    { name: "Laryngoscope Blade, McINTOSH", image: "/medical/reda/plastic3.webp" },
  ],
  // No products supplied for this category yet: the section shows a contact prompt instead.
  Other: [],
};

const TAB_EVENT = "reda:product-tab";

/** Lets the header search and footer links switch the product category. */
export const selectTab = (tab: Tab) => window.dispatchEvent(new CustomEvent(TAB_EVENT, { detail: tab }));

const AUTOPLAY_MS = 4000;

function ProductCard({ product }: { product: Product }) {
  return (
    <article className="group flex flex-col items-center w-full h-full rounded-[18px] xl:rounded-[1.25vw] bg-white p-[4.3%] pb-[9%] text-center shadow-[0_1px_5px_rgba(0,0,0,0.28)] transition-shadow duration-300 hover:shadow-[0_6px_14px_-4px_rgba(223,18,127,0.4)]">
      <div className="w-full aspect-[486/414] rounded-[12px] overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          draggable={false}
          className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />
      </div>
      <h3 className="card-title font-head font-extrabold text-[var(--heading)] flex-1 flex items-center justify-center my-[0.6em]">{product.name}</h3>
      <Button href="#contact" size="md" shape="pill">
        Explore Product
      </Button>
    </article>
  );
}

export default function Products() {
  const [tab, setTab] = useState<Tab>("Neurosurgery");
  const [page, setPage] = useState(0);
  const [pages, setPages] = useState(1);
  const [paused, setPaused] = useState(false);
  const trackRef = useRef<HTMLDivElement>(null);

  const items = PRODUCTS[tab];

  const measure = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const total = Math.max(1, Math.ceil((el.scrollWidth - 2) / el.clientWidth));
    setPages(total);
    const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 2;
    setPage(atEnd ? total - 1 : Math.min(total - 1, Math.round(el.scrollLeft / el.clientWidth)));
  }, []);

  const goTo = useCallback((i: number) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollTo({ left: i * el.clientWidth, behavior: "smooth" });
  }, []);

  useEffect(() => {
    window.addEventListener("resize", measure, { passive: true });
    return () => window.removeEventListener("resize", measure);
  }, [measure]);

  // Header search and footer links select a category.
  useEffect(() => {
    const onTab = (e: Event) => {
      const next = (e as CustomEvent<Tab>).detail;
      if (TABS.includes(next)) setTab(next);
    };
    window.addEventListener(TAB_EVENT, onTab);
    return () => window.removeEventListener(TAB_EVENT, onTab);
  }, []);

  // Reset to the first page whenever the category changes.
  useEffect(() => {
    trackRef.current?.scrollTo({ left: 0, behavior: "instant" });
    measure();
  }, [tab, measure]);

  // Autoplay through pages; pauses while hovered or focused.
  useEffect(() => {
    if (paused || pages <= 1) return;
    const id = setInterval(() => goTo((page + 1) % pages), AUTOPLAY_MS);
    return () => clearInterval(id);
  }, [paused, pages, page, goTo]);

  return (
    <section id="products" className="w-full bg-white py-12 sm:py-16 lg:py-20 xl:pt-[5.2vw] xl:pb-[3.8vw]">
      <div className="custom-container">
        <div
          className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 mb-5 xl:mb-[1.2vw]"
          data-aos="fade-up"
        >
          <div>
            <Eyebrow className="mb-3 xl:mb-[0.8vw]">Our Commitment to Excellence</Eyebrow>
            <h2 className="section-title font-head font-extrabold text-black mb-3 xl:mb-[1.2vw]">
              Discover Surgical Instruments for Every Medical Speciality
            </h2>
            <p className="section-text font-body text-[var(--body)]">
              Explore REDA Instrumente&apos;s collection of surgical and diagnostic instruments
            </p>
          </div>

          {/* Category tabs */}
          <div
            role="group"
            aria-label="Product categories"
            className="flex flex-wrap gap-3 xl:gap-[1.25vw] flex-shrink-0"
          >
            {TABS.map((t) => (
              <button
                key={t}
                type="button"
                aria-pressed={tab === t}
                onClick={() => setTab(t)}
                className={`tab-text font-head font-extrabold rounded-[8px] border px-[0.6em] py-[0.6em] transition-colors cursor-pointer ${
                  tab === t
                    ? "bg-[var(--primary)] border-[var(--primary)] text-white"
                    : "bg-white border-[var(--border)] text-[var(--heading)] hover:border-[var(--primary)] hover:text-[var(--primary)]"
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        <div
          data-aos="fade-up"
          data-aos-delay="150"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
        >
          {/* Vertical padding keeps the card shadows from being clipped by the scroller */}
          <div
            ref={trackRef}
            onScroll={measure}
            className="no-scrollbar flex overflow-x-auto snap-x snap-mandatory scroll-smooth py-4 -mx-[10px] xl:-mx-[1.03vw]"
          >
            {items.map((p) => (
              <div
                key={p.image}
                className="snap-start shrink-0 basis-full sm:basis-1/2 lg:basis-1/3 px-[10px] xl:px-[1.03vw]"
              >
                <ProductCard product={p} />
              </div>
            ))}
            {items.length === 0 && (
              <div className="w-full flex flex-col items-center gap-6 py-16 px-4 text-center">
                <p className="card-title font-head font-extrabold text-[var(--heading)]">
                  Looking for another instrument? Please contact us.
                </p>
                <Button href="#contact">Further Information</Button>
              </div>
            )}
          </div>

          {/* Dots */}
          <div className="flex justify-center items-center gap-2 mt-6 xl:mt-[2.1vw] min-h-[12px]">
            {pages > 1 &&
              Array.from({ length: pages }).map((_, i) => (
                <button
                  key={i}
                  type="button"
                  aria-label={`Go to slide ${i + 1}`}
                  aria-current={page === i}
                  onClick={() => goTo(i)}
                  className={`relative before:absolute before:-inset-y-3 before:-inset-x-1 rounded-full transition-all duration-300 cursor-pointer ${
                    page === i
                      ? "w-[12px] h-[12px] min-[2560px]:w-[20px] min-[2560px]:h-[20px] bg-[var(--primary)]"
                      : "w-[8px] h-[8px] min-[2560px]:w-[13px] min-[2560px]:h-[13px] bg-[var(--primary)]/25 hover:bg-[var(--primary)]/60"
                  }`}
                />
              ))}
          </div>
        </div>
      </div>
    </section>
  );
}
