"use client";

import React from "react";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { selectTab, type Tab } from "./Products";

const QUICK_LINKS = [
  { label: "Company", href: "#about" },
  { label: "Products", href: "#products" },
  { label: "Quality", href: "#quality" },
  { label: "Contact", href: "#contact" },
];

const PRODUCT_LINKS: { label: string; tab: Tab }[] = [
  { label: "General Surgery", tab: "Other" },
  { label: "Neurosurgery", tab: "Neurosurgery" },
  { label: "ENT", tab: "ENT" },
  { label: "Plastic Surgery", tab: "Plastic Surgery" },
];

const titleCls = "footer-title font-head font-extrabold text-[var(--heading)] whitespace-nowrap mb-4 xl:mb-[1.1vw]";
const listCls = "flex flex-col gap-1 xl:gap-[0.75vw] footer-text font-body";
const linkCls = "inline-block py-1 xl:py-0 hover:text-[var(--primary)] transition-colors";
const iconCls = "w-[1.35em] h-[1.35em] flex-shrink-0";

export default function Footer() {
  return (
    <footer id="contact" className="w-full bg-[var(--section-bg)] text-[var(--body)]">
      <div className="custom-container pt-12 pb-12 xl:pt-[2.5vw] xl:pb-[3.2vw]">
        <div className="grid grid-cols-2 lg:grid-cols-[2.2fr_1fr_1fr_1.9fr] xl:grid-cols-[46.8%_14.9%_14.7%_1fr] gap-x-6 xl:gap-x-0 gap-y-10">
          {/* Brand */}
          <div className="col-span-2 lg:col-span-1">
            <Link href="#home" aria-label="REDA Instrumente Home" className="inline-flex mb-5 xl:mb-[1.2vw]">
              <img
                src="/medical/reda/f-logo.webp"
                alt="REDA Instrumente GmbH"
                className="h-[40px] xl:h-[2.3vw] w-auto object-contain"
              />
            </Link>
            <p className="footer-text font-body max-w-[39em] lg:pr-4">
              REDA Instrumente GmbH is a Germany-based medical instrument company established in 1990, specializing in
              high-quality surgical and diagnostic instruments. With international distribution and ISO 13485-certified
              quality management, it focuses on precision, reliability and customer satisfaction.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className={titleCls}>Quick Links</h3>
            <ul className={listCls}>
              {QUICK_LINKS.map((l) => (
                <li key={l.label}>
                  <Link href={l.href} className={linkCls}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Product */}
          <div>
            <h3 className={titleCls}>Product</h3>
            <ul className={listCls}>
              {PRODUCT_LINKS.map((l) => (
                <li key={l.label}>
                  <Link href="#products" onClick={() => selectTab(l.tab)} className={linkCls}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="col-span-2 lg:col-span-1">
            <h3 className={titleCls}>Contact Us</h3>
            <ul className="flex flex-col gap-3 xl:gap-[1.1vw] footer-text font-body">
              <li className="flex items-start gap-[0.7em]">
                <MapPin aria-hidden className={`${iconCls} mt-[0.15em]`} strokeWidth={1.75} />
                <address className="not-italic">
                  REDA Instrumente GmbH, Gänsäcker 34
                  <br />
                  78532 Tuttlingen, Germany
                </address>
              </li>
              <li className="flex items-center gap-[0.7em]">
                <Phone aria-hidden className={iconCls} strokeWidth={1.75} />
                <a href="tel:+49746294450" className={linkCls}>
                  +49 7462 / 94 45 0
                </a>
              </li>
              <li className="flex items-center gap-[0.7em]">
                <Mail aria-hidden className={iconCls} strokeWidth={1.75} />
                <a href="mailto:info@reda-instrumente.de" className={`${linkCls} break-all`}>
                  info@reda-instrumente.de
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="bg-white">
        <div className="custom-container py-5 xl:py-[0.9vw] footer-text font-body text-center">
          © 2026 REDA Instrumente GmbH. Alle Rechte vorbehalten.
        </div>
      </div>
    </footer>
  );
}
