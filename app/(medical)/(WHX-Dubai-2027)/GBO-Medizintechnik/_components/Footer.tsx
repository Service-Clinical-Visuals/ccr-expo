"use client";

import React from "react";
import Link from "next/link";
import { MapPin, Phone, Mail, Youtube, Facebook } from "lucide-react";
import Typography from "./Typography";

const quickLinks = [
  { name: "Home", href: "#home" },
  { name: "About Us", href: "#about" },
  { name: "Products", href: "#products" },
  { name: "OEM service range", href: "#oem-solutions" },
  { name: "News", href: "#expertise" },
  { name: "Contact Us", href: "#contact" },
];

const productLinks = [
  { name: "High-tone therapy", href: "#products" },
  { name: "PNP treatment", href: "#products" },
  { name: "Electrotherapy", href: "#products" },
  { name: "Ultrasound therapy", href: "#product-overview" },
  { name: "RF heat therapy", href: "#products" },
  { name: "Extension beds", href: "#products" },
];

/**
 * Footer Component
 *
 * - Light gray `#F5F5F5` surface with orange `#EA8C2B` vertical divider, icons, and bottom rule.
 * - Adapts cleanly across mobile, tablet (768px-1035px), and desktop (1036px+).
 */
const Footer = () => {
  return (
    <footer
      id="contact"
      className="w-full bg-[#F5F5F5] text-[#4A4A4A] pt-8 sm:pt-10 min-[2500px]:pt-14 min-[3800px]:pt-20 pb-5 sm:pb-6 min-[2500px]:pb-8 min-[3800px]:pb-12 overflow-hidden"
    >
      <div className="custom-container flex flex-col gap-6 sm:gap-8 min-[2500px]:gap-12">
        {/* Main Grid */}
        <div className="grid grid-cols-1 sm:max-[1035px]:grid-cols-2 min-[1036px]:grid-cols-12 gap-8 sm:gap-10 min-[2500px]:gap-14 items-start">
          {/* Col 1: Logo & About Summary (Vertically centered relative to right columns) */}
          <div className="sm:max-[1035px]:col-span-2 min-[1036px]:col-span-4 min-[1036px]:self-center flex flex-col gap-10 sm:gap-12 min-[1036px]:gap-14 min-[2500px]:gap-20">
            <Link
              href="#home"
              className="inline-block overflow-visible"
              aria-label="GBO Medizintechnik Home"
            >
              <img
                src="/medical/GBO%20Medizintechnik/footer_logo.webp"
                alt="GBO Medizintechnik Footer Logo"
                className="h-12 sm:max-[1035px]:h-14 min-[1036px]:h-16 min-[2500px]:h-24 min-[3800px]:h-32 w-auto object-contain transform scale-[1.8] sm:scale-[2.2] min-[1036px]:scale-[2.5] min-[2500px]:scale-[2.8] min-[3800px]:scale-[3] origin-left transition-transform"
              />
            </Link>

            <Typography variant="footer-body" color="body" className="max-w-md min-[2500px]:max-w-xl">
              gbo Medizintechnik AG combines over 25 years of experience and
              innovation to deliver high-quality physical therapy devices to
              healthcare professionals worldwide.
            </Typography>
          </div>

          {/* Vertical Orange Divider (Desktop 1036px+) */}
          <div className="hidden min-[1036px]:flex min-[1036px]:col-span-1 justify-center self-stretch">
            <div className="w-[2px] bg-[#EA8C2B] rounded-full" />
          </div>

          {/* Col 2: Quick Link */}
          <div className="min-[1036px]:col-span-2 flex flex-col gap-3 sm:gap-4 min-[2500px]:gap-6">
            <Typography variant="footer-heading" color="dark">
              Quick Link :
            </Typography>
            <ul className="flex flex-col gap-2 min-[2500px]:gap-3.5">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="footer-body text-[#4A4A4A] hover:text-[#EA8C2B] transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Products */}
          <div className="min-[1036px]:col-span-2 flex flex-col gap-3 sm:gap-4 min-[2500px]:gap-6">
            <Typography variant="footer-heading" color="dark">
              Products :
            </Typography>
            <ul className="flex flex-col gap-2 min-[2500px]:gap-3.5">
              {productLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="footer-body text-[#4A4A4A] hover:text-[#EA8C2B] transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Contact Us */}
          <div className="min-[1036px]:col-span-2 flex flex-col gap-3 sm:gap-4 min-[2500px]:gap-6">
            <Typography variant="footer-heading" color="dark">
              Contact Us :
            </Typography>
            <div className="flex flex-col gap-3 min-[2500px]:gap-5">
              <div className="flex items-start gap-2.5 min-[2500px]:gap-4">
                <MapPin className="w-4 h-4 min-[2500px]:w-7 min-[2500px]:h-7 min-[3800px]:w-9 min-[3800px]:h-9 text-[#EA8C2B] shrink-0 mt-1" />
                <Typography variant="footer-body" color="body">
                  Kleiststraße 6
                  <br />
                  64668 Rimbach
                  <br />
                  Germany
                </Typography>
              </div>

              <a
                href="tel:062538080"
                className="flex items-center gap-2.5 min-[2500px]:gap-4 hover:text-[#EA8C2B] transition-colors group"
              >
                <Phone className="w-4 h-4 min-[2500px]:w-7 min-[2500px]:h-7 min-[3800px]:w-9 min-[3800px]:h-9 text-[#EA8C2B] shrink-0" />
                <Typography
                  variant="footer-body"
                  color="body"
                  className="group-hover:text-[#EA8C2B] transition-colors"
                >
                  06253- 808 0
                </Typography>
              </a>

              <a
                href="mailto:gbo@gbo-ag.de"
                className="flex items-center gap-2.5 min-[2500px]:gap-4 hover:text-[#EA8C2B] transition-colors group"
              >
                <Mail className="w-4 h-4 min-[2500px]:w-7 min-[2500px]:h-7 min-[3800px]:w-9 min-[3800px]:h-9 text-[#EA8C2B] shrink-0" />
                <Typography
                  variant="footer-body"
                  color="body"
                  className="group-hover:text-[#EA8C2B] transition-colors"
                >
                  gbo(at)gbo-ag.de
                </Typography>
              </a>
            </div>
          </div>

          {/* Col 5: Follow Us */}
          <div className="min-[1036px]:col-span-1 flex flex-col gap-3 sm:gap-4 min-[2500px]:gap-6">
            <Typography variant="footer-heading" color="dark">
              Follow Us :
            </Typography>
            <div className="flex items-center gap-3 min-[2500px]:gap-4">
              <a
                href="#contact"
                aria-label="GBO YouTube"
                className="w-7 h-7 min-[2500px]:w-11 min-[2500px]:h-11 min-[3800px]:w-14 min-[3800px]:h-14 rounded-[6px] bg-[#EA8C2B] hover:bg-[#D47818] text-white flex items-center justify-center transition-colors"
              >
                <Youtube className="w-4 h-4 min-[2500px]:w-6 min-[2500px]:h-6 min-[3800px]:w-8 min-[3800px]:h-8" />
              </a>
              <a
                href="#contact"
                aria-label="GBO Facebook"
                className="w-7 h-7 min-[2500px]:w-11 min-[2500px]:h-11 min-[3800px]:w-14 min-[3800px]:h-14 rounded-[6px] bg-[#EA8C2B] hover:bg-[#D47818] text-white flex items-center justify-center transition-colors"
              >
                <Facebook className="w-4 h-4 min-[2500px]:w-6 min-[2500px]:h-6 min-[3800px]:w-8 min-[3800px]:h-8" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Legal & Copyright Bar */}
        <div className="w-full pt-4 sm:pt-5 min-[2500px]:pt-6 border-t border-[#EA8C2B] flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
          <Typography variant="footer-body" color="body">
            <Link href="#contact" className="hover:text-[#EA8C2B] transition-colors">
              Legal Notice
            </Link>{" "}
            |{" "}
            <Link href="#contact" className="hover:text-[#EA8C2B] transition-colors">
              Privacy Policy
            </Link>
          </Typography>

          <Typography variant="footer-body" color="body">
            Copyright © 2021 - gbo Medizintechnik AG
          </Typography>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
