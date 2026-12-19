import React from "react";
import Button from "./Button";
import { IMG } from "./data";

// Point `pdf` at the catalogue file once it's available in /public.
const CATALOGUES: { label: string; pdf?: string }[] = [
  { label: "Urology" },
  { label: "Laparoscopy" },
  { label: "Gyneacology" },
  { label: "Athroscopy" },
  { label: "Laryngoscopy" },
  { label: "Sinuscopy" },
];

export default function Catalogue() {
  return (
    <section id="catalogue" className="w-full bg-white py-12 sm:py-16 lg:py-20 xl:py-[5.6vw]">
      <div className="custom-container">
        <div className="grid grid-cols-1 lg:grid-cols-[49%_1fr] gap-8 xl:gap-[1.8vw] items-center">
          <div className="relative w-full aspect-[849/530]" data-aos="fade-right">
            <img
              src={`${IMG}/catalogue.webp`}
              alt="Surgeons wearing RG Medical LED headlights"
              className="absolute inset-0 w-full h-full object-contain"
              loading="lazy"
            />
          </div>

          <div data-aos="fade-left" data-aos-delay="150">
            <h2 className="section-title font-head font-medium text-[var(--heading)] mb-3 xl:mb-[1vw]">Our Catalogue</h2>
            <p className="section-text text-[var(--body)] max-w-[40em] mb-5 xl:mb-[1.2vw]">
              Explore the RG Medical catalogue to discover our comprehensive range of innovative medical equipment and
              advanced solutions.
            </p>

            <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3 gap-3 sm:gap-4 xl:gap-x-[1.8vw] xl:gap-y-[1.3vw] mb-6 xl:mb-[1.8vw]">
              {CATALOGUES.map((c) => (
                <li key={c.label}>
                  <a
                    href={c.pdf ?? "#contact"}
                    {...(c.pdf ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="group h-full flex items-center justify-center gap-2 sm:gap-3 xl:gap-[0.9vw] rounded-[8px] xl:rounded-[0.5vw] bg-white px-2 sm:px-3 py-3 xl:py-[0.95vw] shadow-[0_2px_8px_rgba(0,0,0,0.16)] hover:shadow-[0_4px_14px_rgba(208,26,37,0.25)] transition-shadow"
                  >
                    <img
                      src={`${IMG}/pdf.webp`}
                      alt=""
                      className="flex-shrink-0 w-6 h-6 sm:w-7 sm:h-7 xl:w-[2.1vw] xl:h-[2.1vw] object-contain transition-transform group-hover:scale-110"
                    />
                    <span className="catalog-text text-[var(--heading)] group-hover:text-[var(--primary)] transition-colors">
                      {c.label}
                    </span>
                  </a>
                </li>
              ))}
            </ul>

            <Button href="#contact">Explore More</Button>
          </div>
        </div>
      </div>
    </section>
  );
}
