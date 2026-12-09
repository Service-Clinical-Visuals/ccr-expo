"use client";

import React from "react";
import Link from "next/link";
import { Phone, Mail, MapPin } from "lucide-react";
import Typography from "./Typography";

const quickLinks = [
  { name: "Home", href: "#home" },
  { name: "About Us", href: "#about-us" },
  { name: "Products", href: "#portfolio" },
  { name: "Our Services", href: "#sterile-packaging" },
  { name: "See More >>", href: "#facts", isMore: true },
];

const productLinks = [
  { name: "Osteosynthesis", href: "#portfolio" },
  { name: "Plates", href: "#portfolio" },
  { name: "Screws", href: "#portfolio" },
  { name: "Large Fragment Plates", href: "#portfolio" },
  { name: "See More >>", href: "#manufacturing", isMore: true },
];

const legalLinks = [
  { name: "Legal Notice", href: "#contact" },
  { name: "Data Protection", href: "#contact" },
  { name: "Cookies", href: "#contact" },
];

/**
 * Footer Component
 *
 * Slate-blue (#5F7581) background with subtle flowing-lines bg.png texture,
 * 5-column responsive grid (2 cols mobile, 3 cols tablet, 5 cols desktop),
 * and responsive Lucide contact icons.
 */
const Footer = () => {
  return (
    <footer
      id="contact"
      className="w-full relative text-white pt-10 sm:pt-12 xl:pt-14 min-[2500px]:pt-20 min-[3800px]:pt-28 pb-8 sm:pb-10 overflow-hidden bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: "url('/medical/Genostis AG/bg.webp')" }}
    >
      <div className="custom-container relative z-10 flex flex-col gap-10 sm:gap-12 min-[2500px]:gap-16 min-[3800px]:gap-24">
        {/* Main Footer Grid */}
        <div className="grid grid-cols-2 md:max-[1035px]:grid-cols-4 min-[1036px]:grid-cols-12 gap-x-6 gap-y-8 sm:gap-8 min-[2500px]:gap-12 min-[3800px]:gap-16 items-start">
          {/* Col 1: Logo & Company Summary (vertically centered to right columns on desktop) */}
          <div className="flex flex-col gap-6 sm:gap-8 min-[1036px]:gap-12 min-[2500px]:gap-16 col-span-2 md:max-[1035px]:col-span-4 min-[1036px]:col-span-4 min-[1036px]:self-center">
            <Link
              href="#home"
              className="inline-block overflow-visible"
              aria-label="Genostis AG Home"
            >
              <img
                src="/medical/Genostis AG/logo.webp"
                alt="Genostis AG Logo"
                className="h-10 sm:h-12 md:h-14 min-[1036px]:h-16 min-[1920px]:h-20 min-[2500px]:h-[100px] min-[3800px]:h-[150px] w-auto object-contain transform scale-[1.25] sm:scale-[1.4] min-[1036px]:scale-[1.75] min-[2500px]:scale-[2] min-[3800px]:scale-[2.25] origin-left transition-transform"
              />
            </Link>
            <Typography
              variant="footer-body"
              color="white"
              className="text-white/95 leading-[1.5] w-full max-w-full"
            >
              Swiss manufacturer of cost-effective osteosynthesis implant
              systems with EU-MDR certification and FDA clearance, ensuring
              quality, safety, reliability, and advanced surgical solutions.
            </Typography>
          </div>

          {/* Col 2: Quick Links */}
          <div className="flex flex-col gap-3 min-[2500px]:gap-5 min-[3800px]:gap-7 min-[1036px]:col-span-2">
            <Typography variant="footer-heading" color="white">
              Quick Links
            </Typography>
            <ul className="flex flex-col gap-2 min-[2500px]:gap-3.5 min-[3800px]:gap-5">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className={`footer-body text-white/90 hover:text-white transition-colors ${
                      link.isMore ? "underline font-semibold" : ""
                    }`}
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Products */}
          <div className="flex flex-col gap-3 min-[2500px]:gap-5 min-[3800px]:gap-7 min-[1036px]:col-span-2">
            <Typography variant="footer-heading" color="white">
              Products
            </Typography>
            <ul className="flex flex-col gap-2 min-[2500px]:gap-3.5 min-[3800px]:gap-5">
              {productLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className={`footer-body text-white/90 hover:text-white transition-colors ${
                      link.isMore ? "underline font-semibold" : ""
                    }`}
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Legal */}
          <div className="flex flex-col gap-3 min-[2500px]:gap-5 min-[3800px]:gap-7 min-[1036px]:col-span-2">
            <Typography variant="footer-heading" color="white">
              Legal
            </Typography>
            <ul className="flex flex-col gap-2 min-[2500px]:gap-3.5 min-[3800px]:gap-5">
              {legalLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="footer-body text-white/90 hover:text-white transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 5: Contact Us */}
          <div className="flex flex-col gap-3 min-[2500px]:gap-5 min-[3800px]:gap-7 col-span-1 min-[1036px]:col-span-2 min-w-0">
            <Typography variant="footer-heading" color="white">
              Contact Us
            </Typography>
            <div className="flex flex-col gap-2.5 min-[2500px]:gap-4 min-[3800px]:gap-6 min-w-0">
              <a
                href="tel:+41325529930"
                className="flex items-center gap-2.5 min-[1920px]:gap-3 min-[2500px]:gap-4 min-[3800px]:gap-6 hover:text-white transition-colors group min-w-0"
              >
                <Phone className="w-4 h-4 min-[1920px]:w-5 min-[1920px]:h-5 min-[2500px]:w-7 min-[2500px]:h-7 min-[3800px]:w-10 min-[3800px]:h-10 shrink-0 text-white" />
                <Typography
                  variant="footer-body"
                  color="white"
                  className="text-white/90 group-hover:text-white !p-0 !m-0 transition-colors"
                >
                  +41 32 552 99 30
                </Typography>
              </a>

              <a
                href="mailto:welcome@genostis.com"
                className="flex items-center gap-2.5 min-[1920px]:gap-3 min-[2500px]:gap-4 min-[3800px]:gap-6 hover:text-white transition-colors group min-w-0"
              >
                <Mail className="w-4 h-4 min-[1920px]:w-5 min-[1920px]:h-5 min-[2500px]:w-7 min-[2500px]:h-7 min-[3800px]:w-10 min-[3800px]:h-10 shrink-0 text-white" />
                <Typography
                  variant="footer-body"
                  color="white"
                  className="text-white/90 group-hover:text-white break-all min-[1036px]:break-normal !p-0 !m-0 transition-colors"
                >
                  welcome@genostis.com
                </Typography>
              </a>

              <div className="flex items-start gap-2.5 min-[1920px]:gap-3 min-[2500px]:gap-4 min-[3800px]:gap-6">
                <MapPin className="w-4 h-4 min-[1920px]:w-5 min-[1920px]:h-5 min-[2500px]:w-7 min-[2500px]:h-7 min-[3800px]:w-10 min-[3800px]:h-10 shrink-0 text-white mt-1" />
                <Typography
                  variant="footer-body"
                  color="white"
                  className="text-white/90 leading-snug !p-0 !m-0"
                >
                  Genostis AG
                  <br />
                  Fabrikstrasse 8
                  <br />
                  4552 Derendingen / Switzerland
                </Typography>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="w-full pt-6 sm:pt-8 min-[2500px]:pt-12 min-[3800px]:pt-16 border-t border-white/25 text-center">
          <Typography
            variant="footer-body"
            color="white"
            className="text-white/95 text-center"
          >
            © 2026 Genostis AG. All Rights Reserved.
          </Typography>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
