"use client";

import React from "react";
import Link from "next/link";
import Typography from "./Typography";
import { Phone, Mail, MapPin } from "lucide-react";
import {
  FaYoutube,
  FaLinkedin,
  FaInstagram,
  FaSquareFacebook,
  FaXTwitter,
} from "react-icons/fa6";

const quickLinks = [
  { name: "Home", href: "#home" },
  { name: "About Us", href: "#about" },
  { name: "Products", href: "#products" },
  { name: "Services", href: "#surgical-benefits" },
  { name: "News", href: "#news" },
  { name: "Contact", href: "#contact" },
];

const productLinks = [
  { name: "Arthroscopy", href: "#products" },
  { name: "Orthodontics", href: "#products" },
  { name: "Surgical Lights", href: "#products" },
  { name: "Sterile Containers", href: "#products" },
  { name: "General Surgery & Dental", href: "#products" },
];

const legalLinks = [
  { name: "Imprint", href: "#" },
  { name: "Data protection", href: "#" },
  { name: "Terms and Conditions", href: "#" },
  { name: "AEBs", href: "#" },
];

const Footer = () => {
  return (
    <footer
      id="contact"
      className="w-full bg-[var(--color-surface)] pt-8 sm:pt-10 2k:pt-14 4k:pt-20 pb-4 sm:pb-5 2k:pb-8 4k:pb-10 overflow-hidden"
    >
      <div className="custom-container">
        {/* Top Columns Grid (tablet 768-1035px uses 2 cols; desktop 1036px+ uses 12-col layout) */}
        <div className="grid grid-cols-1 md:grid-cols-2 min-[1036px]:!grid-cols-12 gap-8 sm:gap-10 2k:gap-14 4k:gap-20 items-stretch">
          {/* Col 1: Logo & About Summary (full-height vertical border; content vertically centered) */}
          <div className="min-[1036px]:col-span-4 min-[1036px]:border-r-2 min-[1036px]:border-[#E4E4E4] min-[1036px]:pr-8 flex flex-col justify-center gap-5 sm:gap-6 2k:gap-9">
            <Link href="#home" className="inline-block overflow-visible" aria-label="DEWIMED Home">
              <img
                src="/medical/dewimed/logo.webp"
                alt="DEWIMED Smart Innovation Logo"
                className="h-10 sm:h-12 2k:h-20 4k:h-28 w-auto object-contain transform scale-125 sm:scale-135 2k:scale-150 origin-left transition-transform"
              />
            </Link>
            <Typography
              variant="footer-body"
              color="muted"
              className="leading-relaxed max-w-md 2k:max-w-2xl"
            >
              DEWIMED supplies high-quality medical instruments and equipment, backed by over 40 years of experience and reliable maintenance and repair services.
            </Typography>
          </div>

          {/* Col 2: Links */}
          <div className="min-[1036px]:col-span-2 flex flex-col gap-3 2k:gap-5 4k:gap-7">
            <Typography variant="footer-heading" color="dark" className="uppercase tracking-wide">
              Links :
            </Typography>
            <ul className="flex flex-col gap-2 2k:gap-3.5 4k:gap-5">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="footer-body text-[var(--color-muted)] hover:text-[var(--color-primary)] transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Products */}
          <div className="min-[1036px]:col-span-2 flex flex-col gap-3 2k:gap-5 4k:gap-7">
            <Typography variant="footer-heading" color="dark" className="uppercase tracking-wide">
              Products :
            </Typography>
            <ul className="flex flex-col gap-2 2k:gap-3.5 4k:gap-5">
              {productLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="footer-body text-[var(--color-muted)] hover:text-[var(--color-primary)] transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Contact Us */}
          <div className="min-[1036px]:col-span-2 flex flex-col gap-3 2k:gap-5 4k:gap-7">
            <Typography variant="footer-heading" color="dark" className="uppercase tracking-wide">
              Contact Us :
            </Typography>
            <div className="flex flex-col gap-3 2k:gap-4 4k:gap-6">
              <a
                href="tel:+497462923930"
                className="flex items-center gap-2.5 2k:gap-4 text-[var(--color-muted)] hover:text-[var(--color-primary)] transition-colors"
              >
                <Phone className="w-4 h-4 sm:w-5 sm:h-5 xl:w-6 xl:h-6 2k:w-8 2k:h-8 4k:w-11 4k:h-11 text-[var(--color-secondary)] shrink-0" />
                <span className="footer-body">+49 (0) 7462 / 923 93 0</span>
              </a>

              <a
                href="mailto:info@dewimed.de"
                className="flex items-center gap-2.5 2k:gap-4 text-[var(--color-muted)] hover:text-[var(--color-primary)] transition-colors"
              >
                <Mail className="w-4 h-4 sm:w-5 sm:h-5 xl:w-6 xl:h-6 2k:w-8 2k:h-8 4k:w-11 4k:h-11 text-[var(--color-secondary)] shrink-0" />
                <span className="footer-body underline">info@dewimed.de</span>
              </a>

              <div className="flex items-start gap-2.5 2k:gap-4 text-[var(--color-muted)]">
                <MapPin className="w-4 h-4 sm:w-5 sm:h-5 xl:w-6 xl:h-6 2k:w-8 2k:h-8 4k:w-11 4k:h-11 text-[var(--color-secondary)] shrink-0 mt-1" />
                <span className="footer-body leading-snug">
                  Medizintechnik GmbH
                  <br />
                  Unter Hasslen 14,
                  <br />
                  78532 Tuttlingen, Germany
                </span>
              </div>
            </div>
          </div>

          {/* Col 5: Follow Us & ISO Badge */}
          <div className="min-[1036px]:col-span-2 flex flex-col justify-between gap-6 2k:gap-10">
            <div className="flex flex-col gap-3 2k:gap-5">
              <Typography variant="footer-heading" color="dark" className="uppercase tracking-wide">
                Follow Us :
              </Typography>
              <div className="flex items-center gap-3.5 sm:gap-4 2k:gap-6 4k:gap-8 text-[var(--color-secondary)]">
                <a href="#" aria-label="YouTube" className="hover:text-[var(--color-accent)] transition-colors">
                  <FaYoutube className="w-5 h-5 sm:w-6 sm:h-6 xl:w-7 xl:h-7 2k:w-10 2k:h-10 4k:w-14 4k:h-14" />
                </a>
                <a href="#" aria-label="LinkedIn" className="hover:text-[var(--color-accent)] transition-colors">
                  <FaLinkedin className="w-5 h-5 sm:w-6 sm:h-6 xl:w-7 xl:h-7 2k:w-10 2k:h-10 4k:w-14 4k:h-14" />
                </a>
                <a href="#" aria-label="Instagram" className="hover:text-[var(--color-accent)] transition-colors">
                  <FaInstagram className="w-5 h-5 sm:w-6 sm:h-6 xl:w-7 xl:h-7 2k:w-10 2k:h-10 4k:w-14 4k:h-14" />
                </a>
                <a href="#" aria-label="Facebook" className="hover:text-[var(--color-accent)] transition-colors">
                  <FaSquareFacebook className="w-5 h-5 sm:w-6 sm:h-6 xl:w-7 xl:h-7 2k:w-10 2k:h-10 4k:w-14 4k:h-14" />
                </a>
                <a href="#" aria-label="X" className="hover:text-[var(--color-accent)] transition-colors">
                  <FaXTwitter className="w-5 h-5 sm:w-6 sm:h-6 xl:w-7 xl:h-7 2k:w-10 2k:h-10 4k:w-14 4k:h-14" />
                </a>
              </div>
            </div>

            {/* ISO 13485 Certification Image at bottom right above hr line */}
            <img
              src="/medical/dewimed/c.webp"
              alt="ISO 13485 Certified Quality mdc"
              className="self-start min-[1036px]:self-end h-20 sm:h-24 xl:h-28 2k:h-40 4k:h-56 w-auto object-contain"
            />
          </div>
        </div>

        {/* Bottom Copyright & Legal Bar */}
        <div className="w-full border-t-2 border-[#E4E4E4] pt-3 2k:pt-4 mt-6 sm:mt-8 2k:mt-10 flex flex-col sm:flex-row justify-between items-center gap-3">
          <Typography variant="footer-body" color="muted">
            © DEWIMED I REMA 2026
          </Typography>

          <div className="flex flex-wrap items-center justify-center gap-2 2k:gap-4">
            {legalLinks.map((link, idx) => (
              <span key={link.name} className="inline-flex items-center gap-2 2k:gap-4">
                <Link
                  href={link.href}
                  className="footer-body underline text-[var(--color-muted)] hover:text-[var(--color-primary)] transition-colors"
                >
                  {link.name}
                </Link>
                {idx < legalLinks.length - 1 && (
                  <span className="footer-body text-[var(--color-muted)]">|</span>
                )}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
