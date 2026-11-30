"use client";

import React from "react";
import Link from "next/link";
import { Phone, Mail, MapPin, Instagram, Facebook, Linkedin } from "lucide-react";
import Typography from "./Typography";

const corporateLinks = [
  { name: "Home", href: "#home" },
  { name: "About us", href: "#company" },
  { name: "Products", href: "#products" },
  { name: "Downloads", href: "#news" },
  { name: "Contact Us", href: "#contact" },
];

const productLinks = [
  { name: "Spine", href: "#products" },
  { name: "Trauma", href: "#products" },
  { name: "CMF", href: "#products" },
  { name: "Dental", href: "#products" },
  { name: "See More >>", href: "#products", highlight: true },
];

const Footer = () => {
  return (
    <footer
      id="contact"
      className="w-full bg-[#7D1D61] text-white pt-6 sm:pt-8 xl:pt-9 min-[2500px]:pt-14 min-[3800px]:pt-18 pb-4 sm:pb-5 min-[2500px]:pb-8 min-[3800px]:pb-12 overflow-hidden"
    >
      <div className="custom-container flex flex-col gap-6 sm:gap-8 min-[2500px]:gap-12 min-[3800px]:gap-16">
        {/* Main Footer Grid: 2 cols mobile (<768px), 4 cols tablet (768px-1035px with full-width top brand row), 5 horizontal cols desktop (>=1036px) */}
        <div className="grid grid-cols-2 md:grid-cols-4 min-[1036px]:!grid-cols-[1.5fr_0.85fr_0.85fr_1.15fr_0.95fr] gap-7 sm:gap-8 min-[2500px]:gap-14 min-[3800px]:gap-20 items-start">
          {/* Col 1: Logo & About (full width on mobile/tablet, vertically centered on desktop) */}
          <div className="flex flex-col gap-3.5 sm:gap-4 col-span-2 md:col-span-4 min-[1036px]:!col-span-1 min-[1036px]:self-center">
            <Link href="#home" className="inline-block overflow-visible w-fit" aria-label="Bricon Home">
              <img
                src="/medical/bricon/footer_logo.webp"
                alt="Bricon Footer Logo"
                className="h-8 sm:h-9 md:h-10 min-[1920px]:h-12 min-[2500px]:h-[76px] min-[3800px]:h-[120px] w-auto object-contain transform scale-110 sm:scale-115 min-[2000px]:scale-125 min-[2500px]:scale-135 min-[3800px]:scale-150 origin-left transition-transform"
              />
            </Link>
            <Typography
              variant="footer-body"
              color="white"
              className="text-white/90 leading-relaxed w-full md:max-w-[80%] min-[1036px]:!max-w-full mt-1"
            >
              Bricon specialises in the development and manufacturing of high-quality spinal implants, combining German engineering, medical innovation and clinical expertise to deliver reliable orthopaedic solutions for healthcare professionals worldwide.
            </Typography>
          </div>

          {/* Col 2: Corporate */}
          <div className="flex flex-col gap-3 min-[2500px]:gap-5 min-[3800px]:gap-7 min-[1036px]:pl-8 xl:pl-14 2xl:pl-20">
            <Typography variant="footer-heading" color="white" className="capitalize tracking-wide">
              Corporate
            </Typography>
            <ul className="flex flex-col gap-2.5 min-[2500px]:gap-3.5 min-[3800px]:gap-5">
              {corporateLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="footer-body text-white/85 hover:text-[#7EBA27] transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Products */}
          <div className="flex flex-col gap-3 min-[2500px]:gap-5 min-[3800px]:gap-7 min-[1036px]:pl-4 xl:pl-10">
            <Typography variant="footer-heading" color="white" className="capitalize tracking-wide">
              Products
            </Typography>
            <ul className="flex flex-col gap-2.5 min-[2500px]:gap-3.5 min-[3800px]:gap-5">
              {productLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className={`footer-body transition-colors ${
                      link.highlight
                        ? "text-white font-bold underline underline-offset-4 hover:text-[#7EBA27]"
                        : "text-white/85 hover:text-[#7EBA27]"
                    }`}
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Contact Us */}
          <div className="flex flex-col gap-3 min-[2500px]:gap-5 min-[3800px]:gap-7 col-span-2 sm:col-span-1">
            <Typography variant="footer-heading" color="white" className="tracking-wide">
              Contact Us
            </Typography>
            <div className="flex flex-col gap-3 min-[2500px]:gap-4 min-[3800px]:gap-6">
              <a
                href="tel:+49746193360"
                className="flex items-center gap-2.5 min-[1920px]:gap-3 min-[2500px]:gap-4 min-[3800px]:gap-6 hover:text-[#7EBA27] transition-colors group"
              >
                <Phone className="w-4 h-4 sm:w-4.5 sm:h-4.5 lg:w-5 lg:h-5 min-[2500px]:w-7 min-[2500px]:h-7 min-[3800px]:w-10 min-[3800px]:h-10 shrink-0 text-[#7EBA27]" />
                <Typography
                  variant="footer-body"
                  color="white"
                  className="text-white/90 group-hover:text-white !p-0 !m-0 transition-colors"
                >
                  +49 7461/9336-0
                </Typography>
              </a>

              <a
                href="mailto:info@bricon.com"
                className="flex items-center gap-2.5 min-[1920px]:gap-3 min-[2500px]:gap-4 min-[3800px]:gap-6 hover:text-[#7EBA27] transition-colors group"
              >
                <Mail className="w-4 h-4 sm:w-4.5 sm:h-4.5 lg:w-5 lg:h-5 min-[2500px]:w-7 min-[2500px]:h-7 min-[3800px]:w-10 min-[3800px]:h-10 shrink-0 text-[#7EBA27]" />
                <Typography
                  variant="footer-body"
                  color="white"
                  className="text-white/90 group-hover:text-white break-all sm:break-normal !p-0 !m-0 transition-colors"
                >
                  info@bricon.com
                </Typography>
              </a>

              <div className="flex items-start gap-2.5 min-[1920px]:gap-3 min-[2500px]:gap-4 min-[3800px]:gap-6">
                <MapPin className="w-4 h-4 sm:w-4.5 sm:h-4.5 lg:w-5 lg:h-5 min-[2500px]:w-7 min-[2500px]:h-7 min-[3800px]:w-10 min-[3800px]:h-10 shrink-0 text-[#7EBA27] mt-1" />
                <Typography
                  variant="footer-body"
                  color="white"
                  className="text-white/90 leading-snug !p-0 !m-0"
                >
                  Bricon GmbH
                  <br />
                  Eisenbahnstrasse 100
                  <br />
                  D-78573 Wurmlingen
                </Typography>
              </div>
            </div>
          </div>

          {/* Col 5: Social Media Links */}
          <div className="flex flex-col gap-3 min-[2500px]:gap-5 min-[3800px]:gap-7 col-span-2 sm:col-span-1">
            <Typography variant="footer-heading" color="white" className="tracking-wide">
              Social Media Links
            </Typography>
            <div className="flex items-center gap-3 min-[2500px]:gap-4 min-[3800px]:gap-6 mt-1">
              <a
                href="#contact"
                aria-label="Instagram"
                className="w-8 h-8 sm:w-9 sm:h-9 lg:w-10 lg:h-10 min-[2500px]:w-14 min-[2500px]:h-14 min-[3800px]:w-20 min-[3800px]:h-20 rounded-full bg-[#7EBA27] hover:bg-[#6DA320] flex items-center justify-center text-white shadow-[0_3px_8px_rgba(255,255,255,0.15)] transition-transform duration-300 hover:-translate-y-0.5"
              >
                <Instagram className="w-4 h-4 sm:w-4.5 sm:h-4.5 lg:w-5 lg:h-5 min-[2500px]:w-7 min-[2500px]:h-7 min-[3800px]:w-10 min-[3800px]:h-10" />
              </a>
              <a
                href="#contact"
                aria-label="Facebook"
                className="w-8 h-8 sm:w-9 sm:h-9 lg:w-10 lg:h-10 min-[2500px]:w-14 min-[2500px]:h-14 min-[3800px]:w-20 min-[3800px]:h-20 rounded-full bg-[#7EBA27] hover:bg-[#6DA320] flex items-center justify-center text-white shadow-[0_3px_8px_rgba(255,255,255,0.15)] transition-transform duration-300 hover:-translate-y-0.5"
              >
                <Facebook className="w-4 h-4 sm:w-4.5 sm:h-4.5 lg:w-5 lg:h-5 min-[2500px]:w-7 min-[2500px]:h-7 min-[3800px]:w-10 min-[3800px]:h-10" />
              </a>
              <a
                href="#contact"
                aria-label="LinkedIn"
                className="w-8 h-8 sm:w-9 sm:h-9 lg:w-10 lg:h-10 min-[2500px]:w-14 min-[2500px]:h-14 min-[3800px]:w-20 min-[3800px]:h-20 rounded-full bg-[#7EBA27] hover:bg-[#6DA320] flex items-center justify-center text-white shadow-[0_3px_8px_rgba(255,255,255,0.15)] transition-transform duration-300 hover:-translate-y-0.5"
              >
                <Linkedin className="w-4 h-4 sm:w-4.5 sm:h-4.5 lg:w-5 lg:h-5 min-[2500px]:w-7 min-[2500px]:h-7 min-[3800px]:w-10 min-[3800px]:h-10" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="w-full pt-4 sm:pt-5 min-[2500px]:pt-8 min-[3800px]:pt-10 border-t border-white/25 text-center">
          <Typography variant="footer-body" color="white" className="text-white/90 text-center">
            Copyright © 2021 - Bricon GmbH - All rights reserved.
          </Typography>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
