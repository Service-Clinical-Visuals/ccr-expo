"use client";

import React from "react";
import Link from "next/link";
import { Phone, Mail, MapPin, Instagram, Facebook, Linkedin, Youtube } from "lucide-react";
import Typography from "./Typography";

const corporateLinks = [
  { name: "Home", href: "#home" },
  { name: "Company", href: "#company" },
  { name: "Products", href: "#products" },
  { name: "Downloads", href: "#advantages" },
];

const productLinks = [
  { name: "Anaesthesia", href: "#products" },
  { name: "Ventilation", href: "#products" },
  { name: "Hospital pipeline equipment", href: "#products" },
  { name: "Oxygen therapy", href: "#products" },
];

const socialLinks = [
  { name: "Instagram", href: "#", icon: Instagram },
  { name: "Facebook", href: "#", icon: Facebook },
  { name: "LinkedIn", href: "#", icon: Linkedin },
  { name: "YouTube", href: "#", icon: Youtube },
];

/**
 * Footer Component
 */
const Footer = () => {
  return (
    <footer
      id="contact"
      className="w-full bg-[#124379] text-white pt-8 sm:pt-9 min-[2500px]:pt-14 min-[3800px]:pt-20 pb-5 min-[2500px]:pb-8 min-[3800px]:pb-12 overflow-hidden"
    >
      <div className="custom-container flex flex-col gap-7 sm:gap-8 min-[2500px]:gap-12 min-[3800px]:gap-16">
        {/* Main Footer Links Grid */}
        <div className="grid grid-cols-1 sm:max-[767px]:grid-cols-2 md:max-[1035px]:grid-cols-3 min-[1036px]:grid-cols-5 gap-8 lg:gap-10 min-[2500px]:gap-14 min-[3800px]:gap-20 items-start">
          {/* Col 1: Logo & Description (vertically centered relative to right columns) */}
          <div className="flex flex-col gap-4 sm:gap-5 sm:max-[767px]:col-span-2 md:max-[1035px]:col-span-3 min-[1036px]:col-span-1 min-[1036px]:self-center">
            <Link href="#home" className="inline-block overflow-visible" aria-label="HERSILL Home">
              <img
                src="/medical/hersill-sl/logo.webp"
                alt="HERSILL Logo"
                className="h-12 sm:h-14 min-[1920px]:h-16 min-[2500px]:h-[96px] min-[3800px]:h-[140px] w-auto object-contain transform scale-115 sm:scale-125 min-[2000px]:scale-130 min-[2500px]:scale-140 min-[3800px]:scale-150 origin-left transition-transform"
              />
            </Link>
            <Typography
              variant="footer-body"
              color="white"
              className="text-white/90 leading-relaxed"
            >
              HERSILL is a trusted medical equipment manufacturer committed to
              improving healthcare through innovative technology, quality
              products, and reliable medical solutions since 1973.
            </Typography>
          </div>

          {/* Col 2: Corporate */}
          <div className="flex flex-col gap-3 min-[2500px]:gap-5 min-[3800px]:gap-7 min-[1036px]:pl-8">
            <Typography variant="footer-heading" color="white">
              Corporate
            </Typography>
            <ul className="flex flex-col gap-2.5 min-[2500px]:gap-4 min-[3800px]:gap-5">
              {corporateLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="footer-body text-white/90 hover:text-white transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="#commitment"
                  className="footer-body font-bold underline underline-offset-4 text-white hover:text-white/80 transition-colors"
                >
                  See More &gt;&gt;
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Products */}
          <div className="flex flex-col gap-3 min-[2500px]:gap-5 min-[3800px]:gap-7">
            <Typography variant="footer-heading" color="white">
              Products
            </Typography>
            <ul className="flex flex-col gap-2.5 min-[2500px]:gap-4 min-[3800px]:gap-5">
              {productLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="footer-body text-white/90 hover:text-white transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="#products"
                  className="footer-body font-bold underline underline-offset-4 text-white hover:text-white/80 transition-colors"
                >
                  See More &gt;&gt;
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Contact Us */}
          <div className="flex flex-col gap-3 min-[2500px]:gap-5 min-[3800px]:gap-7">
            <Typography variant="footer-heading" color="white">
              Contact Us
            </Typography>
            <div className="flex flex-col gap-3 min-[2500px]:gap-4 min-[3800px]:gap-6">
              <a
                href="tel:+34916166000"
                className="flex items-center gap-2.5 min-[2500px]:gap-4 min-[3800px]:gap-6 hover:text-white transition-colors group"
              >
                <Phone className="w-4 h-4 min-[2500px]:w-7 min-[2500px]:h-7 min-[3800px]:w-10 min-[3800px]:h-10 shrink-0 text-white" />
                <Typography
                  variant="footer-body"
                  color="white"
                  className="text-white/90 group-hover:text-white !p-0 !m-0"
                >
                  (+34) 91 616 60 00
                </Typography>
              </a>

              <a
                href="mailto:info@hersill.com"
                className="flex items-center gap-2.5 min-[2500px]:gap-4 min-[3800px]:gap-6 hover:text-white transition-colors group"
              >
                <Mail className="w-4 h-4 min-[2500px]:w-7 min-[2500px]:h-7 min-[3800px]:w-10 min-[3800px]:h-10 shrink-0 text-white" />
                <Typography
                  variant="footer-body"
                  color="white"
                  className="text-white/90 group-hover:text-white !p-0 !m-0"
                >
                  info@hersill.com
                </Typography>
              </a>

              <div className="flex items-start gap-2.5 min-[2500px]:gap-4 min-[3800px]:gap-6">
                <MapPin className="w-4 h-4 min-[2500px]:w-7 min-[2500px]:h-7 min-[3800px]:w-10 min-[3800px]:h-10 shrink-0 text-white mt-1" />
                <Typography
                  variant="footer-body"
                  color="white"
                  className="text-white/90 leading-snug !p-0 !m-0"
                >
                  Puerto de Navacerrada, 3 Polígono Industrial Las Nieves 28935
                  Móstoles (Madrid) Spain
                </Typography>
              </div>
            </div>
          </div>

          {/* Col 5: Social Media Links */}
          <div className="flex flex-col gap-4 min-[2500px]:gap-6 min-[3800px]:gap-8">
            <Typography variant="footer-heading" color="white">
              Social Media Links
            </Typography>
            <div className="flex items-center gap-3 min-[2500px]:gap-4 min-[3800px]:gap-6 flex-wrap">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <Link
                    key={social.name}
                    href={social.href}
                    aria-label={social.name}
                    className="w-10 h-10 min-[2500px]:w-14 min-[2500px]:h-14 min-[3800px]:w-20 min-[3800px]:h-20 rounded-full bg-white text-[#124379] flex items-center justify-center shadow-[0_3px_8px_rgba(255,255,255,0.15)] hover:scale-110 transition-transform duration-300"
                  >
                    <Icon
                      className="w-5 h-5 min-[2500px]:w-7 min-[2500px]:h-7 min-[3800px]:w-10 min-[3800px]:h-10"
                      strokeWidth={2}
                    />
                  </Link>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="w-full pt-4 sm:pt-5 min-[2500px]:pt-8 min-[3800px]:pt-10 border-t border-white/25 text-center">
          <Typography variant="footer-body" color="white" className="text-white/95 text-center">
            ©HERSILL 2026 - Legal Rights Reserved
          </Typography>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
