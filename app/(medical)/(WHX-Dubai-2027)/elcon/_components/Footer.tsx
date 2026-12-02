"use client";

import React from "react";
import Link from "next/link";
import { Phone, Mail, MapPin } from "lucide-react";
import Typography from "./Typography";

const quickLinks = [
  { name: "Home", href: "#home" },
  { name: "About Us", href: "#about-us" },
  { name: "Products", href: "#products" },
  { name: "Find Product / Find elFU", href: "#cystoscopy-technology" },
  { name: "News", href: "#quality-assurance" },
  { name: "Contact Us", href: "#contact-cta" },
  { name: "Career", href: "#instrument-design" },
  { name: "Downloads", href: "#contact" },
];

const productLinks = [
  { name: "Surgical instruments", href: "#products" },
  { name: "Endoscopy", href: "#products" },
  { name: "Sterilization containers", href: "#products" },
  { name: "Engine system", href: "#products" },
  { name: "Station vessels", href: "#products" },
  { name: "Saws", href: "#products" },
];

const Footer = () => {
  return (
    <footer
      id="contact"
      className="w-full bg-[#F5F5F5] text-[#4B5563] pt-6 sm:pt-8 xl:pt-10 min-[2500px]:pt-14 min-[3800px]:pt-20 pb-4 sm:pb-5 min-[2500px]:pb-8 min-[3800px]:pb-10 overflow-hidden"
    >
      <div className="custom-container flex flex-col gap-6 sm:gap-8 min-[2500px]:gap-12 min-[3800px]:gap-16">
        {/* Main Footer Layout */}
        <div className="flex flex-col min-[1036px]:flex-row items-stretch justify-between gap-10 min-[1036px]:gap-12 xl:gap-16">
          {/* Left: Logo & Mission Statement — vertically centered to right columns */}
          <div className="w-full min-[1036px]:w-[32%] flex flex-col justify-center gap-7 sm:gap-8 min-[1280px]:gap-10 min-[2500px]:gap-14 min-[3800px]:gap-18 self-center">
            <Link
              href="#home"
              className="inline-block w-fit overflow-visible"
              aria-label="ELCON Medical Instruments Home"
            >
              <img
                src="/medical/elcon/logo.webp"
                alt="ELCON Medical Instruments GmbH"
                className="h-14 sm:h-16 min-[1280px]:h-20 min-[2500px]:h-28 min-[3800px]:h-40 w-auto object-contain mix-blend-multiply transform scale-125 sm:scale-135 min-[1280px]:scale-150 min-[2500px]:scale-165 min-[3800px]:scale-180 origin-left transition-transform"
              />
            </Link>

            <Typography variant="footer-body" color="muted" className="leading-relaxed">
              Founded in 1977, ELCON delivers quality surgical instruments and endoscopy solutions
              worldwide, backed by decades of medical technology expertise.
            </Typography>
          </div>

          {/* Vertical Divider on Laptop/Desktop */}
          <div className="hidden min-[1036px]:block w-[2px] bg-[#D9D9D9] self-stretch shrink-0" />

          {/* Right: 3 Link & Contact Columns (horizontally aligned straight at top) */}
          <div className="w-full min-[1036px]:w-[60%] grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 items-start gap-8 sm:gap-10 min-[2500px]:gap-14">
            {/* Col 1: Quick Link */}
            <div className="flex flex-col gap-3 min-[2500px]:gap-5 min-[3800px]:gap-7">
              <Typography variant="footer-heading" color="dark">
                Quick Link
              </Typography>
              <ul className="flex flex-col gap-2 min-[2500px]:gap-3.5 min-[3800px]:gap-5">
                {quickLinks.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="footer-body text-[#4B5563] hover:text-[#EA8C2B] transition-colors"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Col 2: Products */}
            <div className="flex flex-col gap-3 min-[2500px]:gap-5 min-[3800px]:gap-7">
              <Typography variant="footer-heading" color="dark">
                Products
              </Typography>
              <ul className="flex flex-col gap-2 min-[2500px]:gap-3.5 min-[3800px]:gap-5">
                {productLinks.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="footer-body text-[#4B5563] hover:text-[#EA8C2B] transition-colors"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Col 3: Contact Us */}
            <div className="flex flex-col gap-3 min-[2500px]:gap-5 min-[3800px]:gap-7 sm:col-span-2 md:col-span-1">
              <Typography variant="footer-heading" color="dark">
                Contact Us
              </Typography>
              <div className="flex flex-col gap-3 min-[2500px]:gap-4 min-[3800px]:gap-6">
                <a
                  href="tel:+49746192810"
                  className="flex items-center gap-3 min-[2500px]:gap-4 min-[3800px]:gap-6 hover:text-[#EA8C2B] transition-colors group"
                >
                  <Phone
                    className="w-3.5 h-3.5 sm:w-4 sm:h-4 md:w-[18px] md:h-[18px] min-[1036px]:w-5 min-[1036px]:h-5 min-[2500px]:w-8 min-[2500px]:h-8 min-[3800px]:w-12 min-[3800px]:h-12 shrink-0 text-[#EA8C2B]"
                    strokeWidth={2}
                  />
                  <Typography
                    variant="footer-body"
                    color="muted"
                    className="group-hover:text-[#EA8C2B] transition-colors"
                  >
                    +49 (0) 7461 9281 – 0
                  </Typography>
                </a>

                <a
                  href="mailto:info@elcon-medical.de"
                  className="flex items-center gap-3 min-[2500px]:gap-4 min-[3800px]:gap-6 hover:text-[#EA8C2B] transition-colors group"
                >
                  <Mail
                    className="w-3.5 h-3.5 sm:w-4 sm:h-4 md:w-[18px] md:h-[18px] min-[1036px]:w-5 min-[1036px]:h-5 min-[2500px]:w-8 min-[2500px]:h-8 min-[3800px]:w-12 min-[3800px]:h-12 shrink-0 text-[#EA8C2B]"
                    strokeWidth={2}
                  />
                  <Typography
                    variant="footer-body"
                    color="muted"
                    className="break-all sm:break-normal group-hover:text-[#EA8C2B] transition-colors"
                  >
                    info@elcon-medical.de
                  </Typography>
                </a>

                <div className="flex items-start gap-3 min-[2500px]:gap-4 min-[3800px]:gap-6">
                  <MapPin
                    className="w-3.5 h-3.5 sm:w-4 sm:h-4 md:w-[18px] md:h-[18px] min-[1036px]:w-5 min-[1036px]:h-5 min-[2500px]:w-8 min-[2500px]:h-8 min-[3800px]:w-12 min-[3800px]:h-12 shrink-0 text-[#EA8C2B] mt-1"
                    strokeWidth={2}
                  />
                  <Typography variant="footer-body" color="muted" className="leading-snug">
                    ELCON Medical Instruments GmbH ,Dr. Karl-Storz-Straße 26 ,D-78532 Tuttlingen
                    Germany
                  </Typography>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="w-full pt-4 sm:pt-5 min-[2500px]:pt-7 min-[3800px]:pt-10 border-t-2 border-[#D9D9D9] text-center">
          <Typography variant="footer-body" color="muted" className="text-center">
            © Copyright 2026 ELCON Medical Instruments GmbH - Privacy - Imprint
          </Typography>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
