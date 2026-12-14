"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Mail, MapPin, Phone, Send } from "lucide-react";
import { TAB_EVENT, type Tab } from "./Products";

const QUICK_LINKS: { label: string; href: string; tab?: Tab }[] = [
  { label: "Getemed", href: "#about" },
  { label: "Monitoring", href: "#products", tab: "Monitoring" },
  { label: "Cardiology", href: "#products", tab: "Cardiology" },
  { label: "Telemonitoring", href: "#products", tab: "Telemonitoring" },
  { label: "Support", href: "#contact" },
];

const PRODUCTS = [
  { label: "VitaGuard", href: "#products" },
  { label: "HeartX Holter", href: "#products" },
  { label: "inCareNet HF", href: "#products" },
];

const linkCls = "footer-text font-body text-white/90 hover:text-white hover:underline underline-offset-4 transition-colors";
const iconCls = "w-[1.25em] h-[1.25em] flex-shrink-0";

function Newsletter() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        if (!email) return;
        setSent(true);
        setEmail("");
      }}
      className="flex items-stretch gap-[0.7em] footer-text"
    >
      <label htmlFor="getemed-newsletter" className="sr-only">
        Email address
      </label>
      <input
        id="getemed-newsletter"
        type="email"
        required
        value={email}
        onChange={(e) => {
          setEmail(e.target.value);
          setSent(false);
        }}
        placeholder={sent ? "Thank you for subscribing!" : "Enter your email address"}
        className="min-w-0 flex-1 rounded-[6px] border border-white bg-transparent px-[1.2em] py-[0.6em] font-body text-white placeholder:text-white/90 focus:outline-none focus:ring-2 focus:ring-white/60"
      />
      <button
        type="submit"
        aria-label="Subscribe"
        className="flex-shrink-0 w-[3.9em] rounded-[6px] border border-white flex items-center justify-center text-white hover:bg-white hover:text-[var(--dark)] transition-colors cursor-pointer"
      >
        <Send className="w-[1.3em] h-[1.3em]" />
      </button>
    </form>
  );
}

export default function Footer() {
  return (
    <footer id="contact" className="w-full bg-[var(--dark)] text-white">
      <div className="custom-container pt-10 xl:pt-[2.4vw] pb-10 xl:pb-[2.6vw]">
        <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-[2.7fr_1.15fr_1.1fr_1.7fr_1.8fr] gap-x-6 gap-y-10 xl:gap-8">
          {/* Brand */}
          <div className="col-span-2 md:col-span-3 xl:col-span-1 xl:pr-[14%]">
            <Link href="#home" aria-label="GETEMED Home" className="inline-flex mb-5 xl:mb-[1.8vw]">
              <img
                src="/medical/getemed/f-logo.webp"
                alt="getemed"
                className="h-[34px] xl:h-[2.5vw] w-auto object-contain"
              />
            </Link>
            <p className="footer-text font-body text-white/90 max-w-[440px] min-[1921px]:max-w-none">
              GETEMED is a German medical technology company specializing in patient monitoring, cardiac diagnostics
              and innovative telemonitoring solutions.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="footer-title font-head font-semibold whitespace-nowrap mb-4 xl:mb-6">Quick Links</h4>
            <ul className="flex flex-col gap-3 xl:gap-[0.85vw]">
              {QUICK_LINKS.map((l) => (
                <li key={l.label}>
                  <Link
                    href={l.href}
                    onClick={() => l.tab && window.dispatchEvent(new CustomEvent(TAB_EVENT, { detail: l.tab }))}
                    className={linkCls}
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Products */}
          <div>
            <h4 className="footer-title font-head font-semibold whitespace-nowrap mb-4 xl:mb-6">Product</h4>
            <ul className="flex flex-col gap-3 xl:gap-[0.85vw]">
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
            <ul className="flex flex-col gap-3 xl:gap-[0.85vw] footer-text font-body text-white/90">
              <li className="flex items-start gap-3">
                <MapPin className={`${iconCls} mt-[0.2em]`} />
                <span>
                  GETEMED Medizin
                  <br />
                  Oderstr. 77
                  <br />
                  14513 Teltow - Germany
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className={iconCls} />
                <a href="tel:+49332839420" className="hover:text-white whitespace-nowrap">
                  +49 3328 3942-0
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className={iconCls} />
                <a href="mailto:info@getemed.de" className="hover:text-white break-all">
                  info@getemed.de
                </a>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="col-span-2 md:col-span-3 xl:col-span-1">
            <h4 className="footer-title font-head font-semibold whitespace-nowrap mb-4 xl:mb-6">Stay Updated</h4>
            <div className="max-w-[460px] xl:max-w-none">
              <Newsletter />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/40">
        <div className="custom-container py-6 xl:py-[1.8vw] footer-text font-body text-white/90 text-center">
          © 2026 GETEMED Medizin- und Informationstechnik AG. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
