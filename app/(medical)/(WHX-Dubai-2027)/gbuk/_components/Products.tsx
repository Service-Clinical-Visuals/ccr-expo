"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import Eyebrow from "./Eyebrow";

interface Product {
  name: string;
  text: string;
  image: string;
}

type Category = "Endourology" | "Enteral Feeding Devices" | "Patient Handling";

// NOTE: only the first three Endourology cards are named in the design; the
// remaining names/descriptions are best guesses from the images – replace if needed.
const PRODUCTS: Record<Category, Product[]> = {
  Endourology: [
    { name: "Ureteral Catheter Open End", text: "Open-end design for guidewire insertion.", image: "/medical/gbuk/endo1.webp" },
    {
      name: "Initial Puncture Needle",
      text: "Used for percutaneous nephrostomy, cyst puncture, deep tissue access and all other percutaneous applications.",
      image: "/medical/gbuk/endo2.webp",
    },
    {
      name: "Dual lumen ureteral catheter",
      text: "The dual lumen design allows for precise guidewire insertion and efficient contrast media injection",
      image: "/medical/gbuk/endo3.webp",
    },
    {
      name: "Biopsy Forceps",
      text: "Flexible forceps for precise tissue sampling during endoscopic urological procedures.",
      image: "/medical/gbuk/endo4.webp",
    },
    {
      name: "Stone Retrieval Snare",
      text: "Flat-wire loop design for secure capture and removal of stones and fragments.",
      image: "/medical/gbuk/endo5.webp",
    },
    {
      name: "Nitinol Stone Basket",
      text: "Kink-resistant nitinol basket for atraumatic stone capture and extraction.",
      image: "/medical/gbuk/endo6.webp",
    },
    {
      name: "Helical Stone Basket",
      text: "Helical wire configuration for efficient engagement of ureteral and renal stones.",
      image: "/medical/gbuk/endo7.webp",
    },
  ],
  "Enteral Feeding Devices": [
    {
      name: "Balloon Gastrostomy Tube",
      text: "ENFit® compatible balloon gastrostomy tubes for secure long-term enteral feeding.",
      image: "/medical/gbuk/enteral.webp",
    },
    {
      name: "Nasogastric Feeding Tube",
      text: "Radiopaque, ENFit® compatible tube for safe short and medium-term nasogastric feeding.",
      image: "/medical/gbuk/enteral1.webp",
    },
    {
      name: "ENFit® Y-Port Connector",
      text: "Multi-port connector allowing simultaneous feeding, flushing and medication administration.",
      image: "/medical/gbuk/enteral3.webp",
    },
    {
      name: "pH Indicator Strips",
      text: "Quick and reliable confirmation of nasogastric tube placement at the bedside.",
      image: "/medical/gbuk/enteral4.webp",
    },
    {
      name: "Gastric Drainage Bag",
      text: "Graduated drainage bag with ENFit® connector for gastric venting and drainage.",
      image: "/medical/gbuk/enteral5.webp",
    },
  ],
  "Patient Handling": [
    {
      name: "Slide Sheets",
      text: "Low-friction sheets that make repositioning and transfers safer for patients and carers.",
      image: "/medical/gbuk/patient1.webp",
    },
    {
      name: "Folding Lateral Transfer Board",
      text: "Lightweight folding board for smooth lateral transfers between beds, trolleys and tables.",
      image: "/medical/gbuk/patient2.webp",
    },
    {
      name: "Evacuation Mattress",
      text: "Portable evacuation solution for the rapid, safe movement of non-ambulant patients.",
      image: "/medical/gbuk/patient3.webp",
    },
    {
      name: "Inflatable Lifting Cushion",
      text: "Battery-powered lifting cushion for raising fallen patients safely from the floor.",
      image: "/medical/gbuk/patient4.webp",
    },
    {
      name: "Spinal Board & Straps",
      text: "Durable spinal board with colour-coded straps for secure patient immobilisation.",
      image: "/medical/gbuk/patient5.webp",
    },
  ],
};

const TABS = ["Endourology", "Enteral Feeding Devices", "Patient Handling", "View All"] as const;
type Tab = (typeof TABS)[number];

const AUTOPLAY_MS = 4000;

function ProductCard({ product }: { product: Product }) {
  return (
    <div className="group flex flex-col w-full h-full rounded-[8px] border border-[var(--border)] bg-white p-[4%] transition-[border-color,box-shadow] duration-300 hover:border-[var(--primary)] hover:shadow-[0_10px_30px_-12px_rgba(194,24,91,0.35)]">
      <div className="relative w-full aspect-[476/335] rounded-[8px] bg-[var(--card-bg)] overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          draggable={false}
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />
      </div>
      <h3 className="card-title font-head font-semibold text-[var(--heading)] mt-[1.2em] mb-[0.6em]">{product.name}</h3>
      <p className="card-text font-body text-[var(--body)] flex-1 mb-[1.6em]">{product.text}</p>
      <Link
        href="#contact"
        className="btn-text self-start inline-flex items-center rounded-[8px] border border-[var(--primary)] px-[1.1em] py-[0.55em] font-head font-semibold text-[var(--primary)] hover:bg-[var(--primary)] hover:text-white transition-colors"
      >
        View Product Details
      </Link>
    </div>
  );
}

export default function Products() {
  const [tab, setTab] = useState<Tab>("Endourology");
  const [page, setPage] = useState(0);
  const [pages, setPages] = useState(1);
  const [paused, setPaused] = useState(false);
  const trackRef = useRef<HTMLDivElement>(null);

  const items = tab === "View All" ? Object.values(PRODUCTS).flat() : PRODUCTS[tab];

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
    <section id="products" className="w-full bg-white py-16 sm:py-20 xl:py-[4vw]">
      <div className="custom-container">
        <div className="text-center max-w-[1100px] min-[1921px]:max-w-[60%] mx-auto mb-8 xl:mb-[2vw]" data-aos="fade-up">
          <Eyebrow className="mb-4 xl:mb-5">Our Medical Products</Eyebrow>
          <h2 className="section-title font-head font-semibold text-[var(--heading)] mb-3 xl:mb-4">
            Innovative Medical Devices Designed Around Better Patient Care
          </h2>
          <p className="section-text font-body text-[var(--body)]">
            GBUK Group offers a comprehensive range of medical devices designed to support healthcare professionals
            across multiple clinical specialties. Combining quality, safety and ease of use, its products help improve
            clinical efficiency, enhance patient comfort and deliver better healthcare outcomes.
          </p>
        </div>

        {/* Category tabs */}
        <div
          role="tablist"
          aria-label="Product categories"
          className="flex flex-wrap justify-center gap-3 xl:gap-[1.4vw] mb-8 xl:mb-[2.2vw]"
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
              className={`tab-text font-head font-semibold rounded-[6px] border px-[1em] py-[0.45em] transition-colors cursor-pointer ${tab === t
                  ? "bg-[var(--primary)] border-[var(--primary)] text-white"
                  : "bg-white border-[var(--border)] text-[var(--body)] hover:border-[var(--primary)] hover:text-[var(--primary)]"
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
            className="no-scrollbar flex overflow-x-auto snap-x snap-mandatory scroll-smooth -mx-[10px] xl:-mx-[0.85vw]"
          >
            {items.map((p) => (
              <div
                key={p.image}
                className="snap-start shrink-0 basis-full sm:basis-1/2 lg:basis-1/3 px-[10px] xl:px-[0.85vw]"
              >
                <ProductCard product={p} />
              </div>
            ))}
          </div>

          {/* Dots */}
          <div className="flex justify-center items-center gap-2 mt-8 xl:mt-9 min-h-[12px]">
            {pages > 1 &&
              Array.from({ length: pages }).map((_, i) => (
                <button
                  key={i}
                  type="button"
                  aria-label={`Go to slide ${i + 1}`}
                  aria-current={page === i}
                  onClick={() => goTo(i)}
                  className={`rounded-full transition-all duration-300 cursor-pointer ${page === i
                      ? "w-[10px] h-[10px] min-[2560px]:w-[18px] min-[2560px]:h-[18px] bg-[var(--primary)]"
                      : "w-[7px] h-[7px] min-[2560px]:w-[12px] min-[2560px]:h-[12px] bg-[var(--primary)]/25 hover:bg-[var(--primary)]/60"
                    }`}
                />
              ))}
          </div>
        </div>
      </div>
    </section>
  );
}
