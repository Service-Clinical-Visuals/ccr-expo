"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ChevronDown, Mail, MapPin, PhoneCall } from "lucide-react";
import { IMG, NAV_ITEMS, PRODUCT_CATEGORIES } from "./data";

const titleCls = "footer-title font-head font-semibold whitespace-nowrap mb-3 xl:mb-[1vw]";
const listCls = "flex flex-col gap-1 xl:gap-[0.55vw] footer-text";
const linkCls = "inline-flex items-center gap-[0.3em] py-1 xl:py-0 hover:opacity-75 transition-opacity";
const iconCls = "w-[1.3em] h-[1.3em] flex-shrink-0";

export default function Footer() {
  const [productsOpen, setProductsOpen] = useState(false);

  return (
    <footer id="contact" className="w-full text-[var(--body)]">
      <div className="relative bg-[var(--footer-bg)] overflow-hidden">
        {/* Slanted red panel (desktop); on smaller screens the link block itself turns red */}
        <div aria-hidden className="rg-slant-footer hidden xl:block absolute inset-y-0 right-0 w-[67%] bg-[var(--primary-soft)]" />

        <div className="custom-container relative grid grid-cols-1 xl:grid-cols-[30%_1fr]">
          {/* Brand */}
          <div className="py-10 xl:py-[3.4vw] xl:pr-[1vw] xl:self-center">
            <Link href="#home" aria-label="RG Medical Home" className="inline-flex mb-5 xl:mb-[1.3vw]">
              <img src={`${IMG}/h-logo.webp`} alt="RG Medical" className="h-[42px] xl:h-[3vw] w-auto object-contain" />
            </Link>
            <p className="footer-text max-w-[30em]">
              RG Medical is focused on meeting the needs of the medical industry and providing unparalleled customer
              satisfaction. RG Medical surgical instruments are manufactured in Germany.
            </p>
          </div>

          {/* Links (full-bleed red block below xl) */}
          <div className="max-xl:mx-[calc(50%-50vw)] max-xl:px-[calc(50vw-50%)] max-xl:bg-[var(--primary-soft)] text-white py-10 xl:py-[2.6vw] xl:pl-[25%] grid grid-cols-2 md:grid-cols-[0.8fr_1fr_1.1fr] gap-x-6 gap-y-8 md:gap-y-10">
            <div>
              <h3 className={titleCls}>Quick Links</h3>
              <ul className={listCls}>
                {NAV_ITEMS.map((l) =>
                  l.dropdown ? (
                    <li key={l.label}>
                      <button
                        type="button"
                        onClick={() => setProductsOpen((o) => !o)}
                        aria-expanded={productsOpen}
                        className={`${linkCls} cursor-pointer`}
                      >
                        {l.label}
                        <ChevronDown
                          aria-hidden
                          className={`w-[1em] h-[1em] transition-transform ${productsOpen ? "rotate-180" : ""}`}
                        />
                      </button>
                      {productsOpen && (
                        <ul className="pl-3 mt-1 flex flex-col gap-1 opacity-90">
                          {PRODUCT_CATEGORIES.map((c) => (
                            <li key={c}>
                              <Link href="#products" className={linkCls}>
                                {c}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      )}
                    </li>
                  ) : (
                    <li key={l.label}>
                      <Link href={l.href} className={linkCls}>
                        {l.label}
                      </Link>
                    </li>
                  ),
                )}
              </ul>
            </div>

            <div>
              <h3 className={titleCls}>Products</h3>
              <ul className={listCls}>
                {PRODUCT_CATEGORIES.map((c) => (
                  <li key={c}>
                    <Link href="#products" className={linkCls}>
                      {c}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-span-2 md:col-span-1">
              <h3 className={titleCls}>Contact Info</h3>
              <ul className="flex flex-col gap-3 xl:gap-[1vw] footer-text">
                <li className="flex items-start gap-[0.7em]">
                  <MapPin aria-hidden className={`${iconCls} mt-[0.15em]`} strokeWidth={1.75} />
                  <address className="not-italic">
                    630 Pleasant Grove Rd,
                    <br />
                    Mount Juliet, TN 37122
                  </address>
                </li>
                <li className="flex items-start gap-[0.7em]">
                  <PhoneCall aria-hidden className={`${iconCls} mt-[0.15em]`} strokeWidth={1.75} />
                  <div className="flex flex-col">
                    <a href="tel:+16156921375" className={linkCls}>
                      +1 615 692 1375
                    </a>
                    <a href="tel:+5491126938766" className={linkCls}>
                      +54 9 11 2693-8766
                    </a>
                  </div>
                </li>
                <li className="flex items-center gap-[0.7em]">
                  <Mail aria-hidden className={iconCls} strokeWidth={1.75} />
                  <a href="mailto:win@rgendo.com" className={`${linkCls} break-all`}>
                    win@rgendo.com
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="bg-white">
        <div className="custom-container py-4 xl:py-[1vw] footer-text text-[var(--heading)] text-center flex flex-col sm:flex-row items-center justify-between gap-2">
          <p>
            2026&copy;{" "}
            <Link href="#home" className="text-[var(--primary)] underline underline-offset-2">
              RG Medical
            </Link>{" "}
            &ndash; Powered by InstanteNet
          </p>
          <ul className="flex items-center gap-6 xl:gap-[2.2vw]">
            <li>
              <Link href="#contact" className="hover:text-[var(--primary)] transition-colors">
                Terms of Use
              </Link>
            </li>
            <li>
              <Link href="#contact" className="hover:text-[var(--primary)] transition-colors">
                Privacy Policy
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
