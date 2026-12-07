"use client";

import React from "react";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";

const QUICK_LINKS = [
  { label: "About Us", href: "#about" },
  { label: "Education & Training", href: "#technical" },
  { label: "Sustainability", href: "#technical" },
  { label: "Instructions for use", href: "#products" },
];

const PRODUCTS = [
  { label: "Enteral Feeding Devices", href: "#products" },
  { label: "Patient Handling", href: "#products" },
  { label: "Vascular", href: "#products" },
  { label: "Wound Management", href: "#products" },
];

const LEGAL = [
  { label: "Policy Hub", href: "#" },
  { label: "TU Access Requests", href: "#" },
  { label: "Modern Slavery", href: "#" },
  { label: "Terms of Use", href: "#" },
];

const linkCls = "footer-text font-body text-white/90 hover:text-white hover:underline underline-offset-4 transition-colors";
const iconCls = "w-[1.15em] h-[1.15em] flex-shrink-0";

export default function Footer() {
  return (
    <footer id="contact" className="w-full bg-[var(--dark)] text-white">
      <div className="custom-container pt-10 xl:pt-[2.3vw] pb-10 xl:pb-[2.7vw]">
        <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-[1.75fr_1fr_1.1fr_1.45fr] gap-x-6 gap-y-10 xl:gap-8">
          {/* Brand */}
          <div className="col-span-2 md:col-span-3 xl:col-span-1 xl:pr-[18%]">
            <Link href="#home" aria-label="GBUK Home" className="inline-flex mb-5 xl:mb-7">
              <img
                src="/medical/gbuk/f-logo.webp"
                alt="GBUK"
                className="h-[32px] xl:h-[2.1vw] min-[1921px]:h-[2.3vw] w-auto object-contain"
              />
            </Link>
            <p className="footer-text font-body text-white/90 max-w-[460px] min-[1921px]:max-w-none">
              GBUK Group is a UK-based medical technology company established in 2008, specialising in innovative
              medical devices across multiple healthcare disciplines. Serving 45+ countries, it focuses on quality,
              innovation and improving patient care.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="footer-title font-head font-semibold whitespace-nowrap mb-4 xl:mb-6">Quick Links</h4>
            <ul className="flex flex-col gap-3 xl:gap-[0.9vw]">
              {QUICK_LINKS.map((l) => (
                <li key={l.label}>
                  <Link href={l.href} className={linkCls}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Products */}
          <div>
            <h4 className="footer-title font-head font-semibold whitespace-nowrap mb-4 xl:mb-6">Product</h4>
            <ul className="flex flex-col gap-3 xl:gap-[0.9vw]">
              {PRODUCTS.map((l) => (
                <li key={l.label}>
                  <Link href={l.href} className={linkCls}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="col-span-2 md:col-span-1">
            <h4 className="footer-title font-head font-semibold whitespace-nowrap mb-4 xl:mb-6">Contact Us</h4>
            <ul className="flex flex-col gap-3 xl:gap-[0.9vw] footer-text font-body text-white/90">
              <li className="flex items-start gap-3">
                <MapPin className={`${iconCls} mt-[0.25em]`} />
                <span>
                  Woodland House, Blackwood Hall Business Park, North Duffield, Selby, North Yorkshire, YO8 5DD, United
                  Kingdom
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className={iconCls} />
                <a href="tel:+441757288587" className="hover:text-white whitespace-nowrap">
                  +44 (0)1757 288 587
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className={iconCls} />
                <a href="mailto:info@gbukgroup.com" className="hover:text-white break-all">
                  info@gbukgroup.com
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/40">
        <div className="custom-container py-6 xl:py-[1.7vw] flex flex-col md:flex-row md:items-center md:justify-between gap-4 footer-text font-body text-white/90">
          <p className="text-center md:text-left">© GBUK 2026.</p>
          <ul className="flex flex-wrap justify-center gap-x-6 xl:gap-x-[1.8vw] gap-y-2">
            {LEGAL.map((l) => (
              <li key={l.label}>
                <Link href={l.href} className={linkCls}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
