"use client";

import React from "react";
import Link from "next/link";
import { Phone, Mail, MapPin } from "lucide-react";
import Typography from "./Typography";

const quickLinks = [
  { name: "Home", href: "#home" },
  { name: "Company", href: "#about" },
  { name: "Products", href: "#products" },
  { name: "News", href: "#news" },
  { name: "See More >>", href: "#about", underline: true },
];

const productLinks = [
  { name: "ProCell II", href: "#products" },
  { name: "ProCell II Hybrid", href: "#products" },
  { name: "ProCell III", href: "#products" },
  { name: "ProCell IV", href: "#products" },
  { name: "See More >>", href: "#products", underline: true },
];

const legalLinks = [
  { name: "Legal Notice", href: "#contact" },
  { name: "Data Protection", href: "#contact" },
  { name: "Cookies", href: "#contact" },
];

/**
 * Footer Component - Prime Medical Solutions
 *
 * 1. Dark `#323232` surface with 5-section layout (Brand spans 2 cols on desktop).
 * 2. Responsive Grid: 2 cols mobile, 3 cols tablet (`768px–1035px`), 6 cols desktop (`>=1036px`).
 * 3. Responsive Logo & Icon Scaling across `min-[1920px]`, `min-[2500px]`, and `min-[3800px]`.
 */
const Footer = () => {
  return (
    <footer
      id="contact"
      className="w-full bg-[#323232] bg-[url('/medical/Prime%20Medical/bg_grey.webp')] bg-cover bg-center bg-no-repeat text-white pt-6 sm:pt-8 xl:pt-10 min-[2500px]:pt-12 min-[3800px]:pt-16 pb-5 sm:pb-6 min-[2500px]:pb-8 min-[3800px]:pb-10 overflow-hidden"
    >
      <div className="custom-container flex flex-col gap-6 sm:gap-8 min-[2500px]:gap-10 min-[3800px]:gap-14">
        {/* Main Footer Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 sm:gap-6 lg:gap-8 min-[2500px]:gap-12 min-[3800px]:gap-16 items-stretch">
          {/* Col 1: Logo & Statement (Vertically centered relative to right columns) */}
          <div className="flex flex-col justify-center gap-4 sm:gap-5 col-span-2 md:col-span-3 lg:col-span-2">
            <Link
              href="#home"
              className="inline-block overflow-visible"
              aria-label="Prime Medical Solutions Home"
            >
              <img
                src="/medical/Prime Medical/footer_logo.webp"
                alt="Prime Medical Solutions Footer Logo"
                className="h-12 sm:h-14 min-[1920px]:h-16 min-[2500px]:h-[96px] min-[3800px]:h-[140px] w-auto object-contain origin-left"
              />
            </Link>
            <Typography
              variant="footer-body"
              color="white"
              className="text-white/85 leading-relaxed max-w-md min-[2500px]:max-w-xl"
            >
              At Prime Medical Solutions, we believe that geographic borders and financial barriers should never dictate the quality of healthcare a person receives. Connecting global patients with quality Indian healthcare at affordable costs.
            </Typography>
          </div>

          {/* Col 2: Quick Links */}
          <div className="flex flex-col gap-3 min-[2500px]:gap-5 min-[3800px]:gap-7">
            <Typography variant="footer-heading" color="white" className="capitalize">
              Quick Links
            </Typography>
            <ul className="flex flex-col gap-2 min-[2500px]:gap-3.5 min-[3800px]:gap-5">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className={`footer-body text-white/85 hover:text-white transition-colors ${
                      link.underline ? "underline underline-offset-4" : ""
                    }`}
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Products */}
          <div className="flex flex-col gap-3 min-[2500px]:gap-5 min-[3800px]:gap-7">
            <Typography variant="footer-heading" color="white" className="capitalize">
              Products
            </Typography>
            <ul className="flex flex-col gap-2 min-[2500px]:gap-3.5 min-[3800px]:gap-5">
              {productLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className={`footer-body text-white/85 hover:text-white transition-colors ${
                      link.underline ? "underline underline-offset-4" : ""
                    }`}
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Legal */}
          <div className="flex flex-col gap-3 min-[2500px]:gap-5 min-[3800px]:gap-7">
            <Typography variant="footer-heading" color="white" className="capitalize">
              Legal
            </Typography>
            <ul className="flex flex-col gap-2 min-[2500px]:gap-3.5 min-[3800px]:gap-5">
              {legalLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="footer-body text-white/85 hover:text-white transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 5: Contact Us */}
          <div className="flex flex-col gap-3 min-[2500px]:gap-5 min-[3800px]:gap-7 col-span-2 md:col-span-1">
            <Typography variant="footer-heading" color="white">
              Contact Us
            </Typography>
            <div className="flex flex-col gap-2.5 min-[2500px]:gap-4 min-[3800px]:gap-6">
              <a
                href="tel:+3211870825"
                className="flex items-center gap-2.5 min-[1920px]:gap-3 min-[2500px]:gap-4 min-[3800px]:gap-6 hover:text-white transition-colors group"
              >
                <Phone className="w-4 h-4 min-[1920px]:w-5 min-[1920px]:h-5 min-[2500px]:w-7 min-[2500px]:h-7 min-[3800px]:w-10 min-[3800px]:h-10 shrink-0 text-white" />
                <Typography
                  variant="footer-body"
                  color="white"
                  className="text-white/85 group-hover:text-white !p-0 !m-0 transition-colors"
                >
                  +32 11 87 08 25
                </Typography>
              </a>

              <a
                href="mailto:info@primemedicalsolutions.eu"
                className="flex items-center gap-2.5 min-[1920px]:gap-3 min-[2500px]:gap-4 min-[3800px]:gap-6 hover:text-white transition-colors group"
              >
                <Mail className="w-4 h-4 min-[1920px]:w-5 min-[1920px]:h-5 min-[2500px]:w-7 min-[2500px]:h-7 min-[3800px]:w-10 min-[3800px]:h-10 shrink-0 text-white" />
                <Typography
                  variant="footer-body"
                  color="white"
                  className="text-white/85 group-hover:text-white break-all sm:break-normal !p-0 !m-0 transition-colors"
                >
                  info@primemedicalsolutions.eu
                </Typography>
              </a>

              <div className="flex items-start gap-2.5 min-[1920px]:gap-3 min-[2500px]:gap-4 min-[3800px]:gap-6">
                <MapPin className="w-4 h-4 min-[1920px]:w-5 min-[1920px]:h-5 min-[2500px]:w-7 min-[2500px]:h-7 min-[3800px]:w-10 min-[3800px]:h-10 shrink-0 text-white mt-1" />
                <Typography
                  variant="footer-body"
                  color="white"
                  className="text-white/85 leading-snug !p-0 !m-0"
                >
                  Hendrik Van Veldekesingel 150/18, 3500 HASSELT (B)
                </Typography>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="w-full pt-5 sm:pt-6 min-[2500px]:pt-8 min-[3800px]:pt-10 border-t border-white/25 text-center">
          <Typography
            variant="footer-body"
            color="white"
            className="text-white/85 text-center"
          >
            © 2026 PRIME Medical Solutions. All Rights Reserved.
          </Typography>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
