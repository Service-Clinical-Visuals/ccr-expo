"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Button from "./Button";
import Eyebrow from "./Eyebrow";

interface Product {
  name: string;
  subtitle: string;
  text: string;
  image: string;
}

const P = {
  physioMem: {
    name: "PhysioMem® PM 100 4G",
    subtitle: "The New Generation Of Tele-ECG",
    text: "Using The PhysioMem® PM 100 4G, A Patient With Cardiac Arrhythmia Can Record An ECG At Any Time And In Any Place.",
    image: "/medical/getemed/p1.webp",
  },
  vg2100: {
    name: "VitaGuard® VG 2100",
    subtitle: "The Heartrate And Apnea Monitor",
    text: "The VitaGuard® VG 2100 Monitors Respiration And Heart Rate, Providing Caregivers Security In Clinical Environments.",
    image: "/medical/getemed/p2.webp",
  },
  vg5: {
    name: "VitaGuard® VG 5",
    subtitle: "Precise Monitoring Of Parameter",
    text: "The VitaGuard® VG 5 Series Is The Most Versatile Generation Of Our Monitors And Sets New Standards In Point-Of-Care Monitoring.",
    image: "/medical/getemed/p3.webp",
  },
  heartXRecorder: {
    name: "HeartX® Recorder",
    subtitle: "Holter ECG-Recorder",
    text: "The HeartX® Recorder Is Designed For Ease Of Use And Offers A Comfortable And Convenient Solution For Both Patients And Clinical Staff.",
    image: "/medical/getemed/p4.webp",
  },
  inCareNet: {
    name: "InCareNet HF",
    subtitle: "Long-Term ECG Analysis",
    text: "Get Accurate ECG Insights Through Reliable Long-Term Monitoring And Professional Analysis, Supporting Faster Diagnosis And Better Patient Care.",
    image: "/medical/getemed/p5.webp",
  },
  cardioDay: {
    name: "CardioDay®",
    subtitle: "The Analysis Software",
    text: "CardioDay® Holter Analysis Software Is Developed With User And Researcher Input, Trusted By Thousands Of Customers Worldwide.",
    image: "/medical/getemed/p6.webp",
  },
  heartXHolter: {
    name: "HeartX® Holter",
    subtitle: "Long-Term ECG Analysis Made Simple",
    text: "Get Fast, Reliable ECG Analysis For Accurate Diagnosis And Efficient Patient Monitoring.",
    image: "/medical/getemed/p7.webp",
  },
} satisfies Record<string, Product>;

export const TABS = ["All Product", "Monitoring", "Cardiology", "Telemonitoring"] as const;
export type Tab = (typeof TABS)[number];

/** Header nav dispatches this event to jump to a product category. */
export const TAB_EVENT = "getemed:product-tab";

const PRODUCTS: Record<Tab, Product[]> = {
  "All Product": [P.physioMem, P.vg2100, P.vg5, P.heartXRecorder, P.inCareNet, P.cardioDay, P.heartXHolter],
  Monitoring: [P.vg2100, P.vg5],
  Cardiology: [P.heartXRecorder, P.heartXHolter, P.cardioDay],
  Telemonitoring: [P.physioMem, P.vg2100],
};

const AUTOPLAY_MS = 4000;

function ProductCard({ product }: { product: Product }) {
  return (
    <div className="group flex flex-col w-full h-full rounded-[8px] border border-[var(--border)] bg-white p-[4%] transition-[border-color,box-shadow] duration-300 hover:border-[var(--primary)] hover:shadow-[0_10px_30px_-12px_rgba(0,121,163,0.35)]">
      <div className="relative w-full aspect-[348/280] rounded-[8px] bg-[var(--card-bg)] overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          draggable={false}
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />
      </div>
      <h3 className="card-title font-head font-semibold text-[var(--primary)] mt-[0.9em] mb-[0.2em]">{product.name}</h3>
      <p className="card-sub font-body text-[var(--heading)] mb-[1.2em]">{product.subtitle}</p>
      <p className="card-text font-body text-[var(--body)] flex-1 mb-[2em]">{product.text}</p>
      <Button href="#contact" className="self-center min-w-0 w-[70%] max-w-full">
        View Product
      </Button>
    </div>
  );
}

export default function Products() {
  const [tab, setTab] = useState<Tab>("All Product");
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
    measure();
    window.addEventListener("resize", measure, { passive: true });
    return () => window.removeEventListener("resize", measure);
  }, [measure]);

  // Header nav (Monitoring / Cardiology / Telemonitoring) selects a category.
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
    const el = trackRef.current;
    if (el) el.scrollTo({ left: 0 });
    measure();
  }, [tab, measure]);

  // Autoplay through pages; pauses while hovered or focused.
  useEffect(() => {
    if (paused || pages <= 1) return;
    const id = setInterval(() => goTo((page + 1) % pages), AUTOPLAY_MS);
    return () => clearInterval(id);
  }, [paused, pages, page, goTo]);

  return (
    <section id="products" className="w-full bg-white pt-8 sm:pt-10 xl:pt-[1.6vw] pb-16 sm:pb-20 xl:pb-[4vw]">
      <div className="custom-container">
        <div className="text-center mx-auto mb-8 xl:mb-[1.8vw]" data-aos="fade-up">
          <Eyebrow className="mb-3 xl:mb-4">Clinical Portfolio</Eyebrow>
          <h2 className="section-title font-head font-semibold text-[var(--heading)] max-w-[39em] mx-auto">
            Precision Vital-Signs Monitoring, Long-Term Holter ECG Diagnostics, And Connected Telemonitoring Platforms.
          </h2>
        </div>

        {/* Category tabs */}
        <div
          role="tablist"
          aria-label="Product categories"
          className="flex flex-wrap justify-center gap-3 xl:gap-[1.3vw] mb-8 xl:mb-[2.6vw]"
          data-aos="fade-up"
          data-aos-delay="100"
        >
          {TABS.map((t) => (
            <button
              key={t}
              type="button"
              role="tab"
              aria-selected={tab === t}
              onClick={() => setTab(t)}
              className={`tab-text font-head font-semibold rounded-[8px] border px-[0.9em] py-[0.5em] transition-colors cursor-pointer ${tab === t
                  ? "bg-[var(--primary)] border-[var(--primary)] text-white"
                  : "bg-white border-[var(--heading)] text-[var(--heading)] hover:border-[var(--primary)] hover:text-[var(--primary)]"
                }`}
            >
              {t}
            </button>
          ))}
        </div>

        <div
          data-aos="fade-up"
          data-aos-delay="150"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
        >
          <div
            ref={trackRef}
            onScroll={measure}
            className={`no-scrollbar flex overflow-x-auto snap-x snap-mandatory scroll-smooth -mx-[10px] xl:-mx-[0.95vw] ${items.length < 4 ? "xl:justify-center" : ""
              }`}
          >
            {items.map((p) => (
              <div
                key={p.image}
                className="snap-start shrink-0 basis-full sm:basis-1/2 lg:basis-1/3 xl:basis-1/4 px-[10px] xl:px-[0.95vw]"
              >
                <ProductCard product={p} />
              </div>
            ))}
          </div>

          {/* Dots */}
          <div className="flex justify-center items-center gap-2 mt-8 xl:mt-[2.3vw] min-h-[12px]">
            {pages > 1 &&
              Array.from({ length: pages }).map((_, i) => (
                <button
                  key={i}
                  type="button"
                  aria-label={`Go to slide ${i + 1}`}
                  aria-current={page === i}
                  onClick={() => goTo(i)}
                  className={`rounded-full transition-all duration-300 cursor-pointer ${page === i
                      ? "w-[12px] h-[12px] min-[2560px]:w-[20px] min-[2560px]:h-[20px] bg-[var(--primary)]"
                      : "w-[8px] h-[8px] min-[2560px]:w-[13px] min-[2560px]:h-[13px] bg-[var(--primary)]/30 hover:bg-[var(--primary)]/60"
                    }`}
                />
              ))}
          </div>
        </div>
      </div>
    </section>
  );
}
