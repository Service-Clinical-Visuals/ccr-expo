"use client";

import React from "react";
import Link from "next/link";
import { Phone, MapPin, Mail, Linkedin, Youtube, Instagram, Facebook } from "lucide-react";
import Typography from "./Typography";

const quickLinks = [
  { name: "Home", href: "#home" },
  { name: "About Us", href: "#about" },
  { name: "Catalogue", href: "#standards" },
  { name: "Infothek", href: "#infothek" },
  { name: "Service", href: "#illumination" },
];

const productLinks = [
  { name: "Otoscopes", href: "#products" },
  { name: "Diagnostic sets", href: "#products" },
  { name: "Ophthalmoscopes", href: "#products" },
  { name: "Dermatoscopes", href: "#products" },
  { name: "See All", href: "#products", underlined: true },
];

const socialLinks = [
  { name: "LinkedIn", icon: Linkedin, href: "#" },
  { name: "YouTube", icon: Youtube, href: "#" },
  { name: "Instagram", icon: Instagram, href: "#" },
  { name: "Facebook", icon: Facebook, href: "#" },
];

/**
 * KaWe Footer Component
 *
 * - Dark navy main footer (#0F172A) with 5 responsive columns at >= 1036px.
 * - White bottom copyright & legal bar.
 * - Responsive icon scaling across mobile, tablet, desktop, ultra-wide, and 4K.
 */
const Footer = () => {
  return (
    <footer id="contact" className="w-full overflow-hidden">
      {/* Main Dark Footer */}
      <div className="w-full bg-[#0F172A] text-white py-8 sm:py-9 xl:py-10 min-[2500px]:py-14">
        <div className="custom-container">
          <div className="grid grid-cols-1 sm:max-[767px]:grid-cols-2 md:max-[1035px]:grid-cols-3 min-[1036px]:grid-cols-5 gap-8 lg:gap-10 min-[2500px]:gap-14 items-stretch">
            {/* Col 1: Brand Logo & Summary (vertically centered relative to right columns) */}
            <div className="flex flex-col justify-center gap-4 sm:gap-5 sm:max-[767px]:col-span-2 md:max-[1035px]:col-span-3 min-[1036px]:col-span-1">
              <Link href="#home" className="inline-block w-fit overflow-visible" aria-label="KaWe Home">
                <img
                  src="/medical/kawe/logo.webp"
                  alt="KaWe Logo"
                  className="h-14 sm:h-16 min-[1036px]:h-[83px] min-[2500px]:h-[115px] min-[3800px]:h-[150px] w-auto object-contain transform scale-125 sm:scale-135 min-[2000px]:scale-140 min-[2500px]:scale-150 min-[3800px]:scale-165 origin-left transition-transform"
                />
              </Link>
              <Typography
                variant="footer-body"
                color="white"
                weight="medium"
                className="text-white/90 leading-relaxed mt-2"
              >
                KaWe is a German medical technology company specializing in
                high-quality diagnostic instruments, combining precision,
                innovation and over 130 years of expertise.
              </Typography>
            </div>

            {/* Col 2: Quick Links */}
            <div className="flex flex-col gap-3 min-[2500px]:gap-5 min-[1036px]:pl-6 xl:pl-10">
              <Typography variant="footer-heading" color="white">
                Quick Links
              </Typography>
              <ul className="flex flex-col gap-2.5 min-[2500px]:gap-4">
                {quickLinks.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="footer-body text-white/85 hover:text-[#009FE3] transition-colors"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Col 3: Products */}
            <div className="flex flex-col gap-3 min-[2500px]:gap-5">
              <Typography variant="footer-heading" color="white">
                Products
              </Typography>
              <ul className="flex flex-col gap-2.5 min-[2500px]:gap-4">
                {productLinks.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className={`footer-body text-white/85 hover:text-[#009FE3] transition-colors ${
                        link.underlined ? "underline underline-offset-4 font-semibold text-white" : ""
                      }`}
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Col 4: Contact Us */}
            <div className="flex flex-col gap-3 min-[2500px]:gap-5">
              <Typography variant="footer-heading" color="white">
                Contact Us
              </Typography>
              <div className="flex flex-col gap-3.5 min-[2500px]:gap-5">
                <a
                  href="tel:+497141681880"
                  className="flex items-center gap-3 min-[2500px]:gap-4 text-white/85 hover:text-[#009FE3] transition-colors"
                >
                  <Phone className="w-5 h-5 min-[2500px]:w-7 min-[2500px]:h-7 min-[3800px]:w-9 min-[3800px]:h-9 text-white shrink-0" />
                  <Typography variant="footer-body" color="none" className="text-inherit">
                    +49 7141 68188-0
                  </Typography>
                </a>

                <div className="flex items-start gap-3 min-[2500px]:gap-4 text-white/85">
                  <MapPin className="w-5 h-5 min-[2500px]:w-7 min-[2500px]:h-7 min-[3800px]:w-9 min-[3800px]:h-9 text-white shrink-0 mt-1" />
                  <Typography variant="footer-body" color="none" className="text-inherit leading-snug">
                    Eberhardstr. 56, 71679 Asperg, Germany.
                  </Typography>
                </div>

                <a
                  href="mailto:info@kawemed.de"
                  className="flex items-center gap-3 min-[2500px]:gap-4 text-white/85 hover:text-[#009FE3] transition-colors"
                >
                  <Mail className="w-5 h-5 min-[2500px]:w-7 min-[2500px]:h-7 min-[3800px]:w-9 min-[3800px]:h-9 text-white shrink-0" />
                  <Typography variant="footer-body" color="none" className="text-inherit">
                    info@kawemed.de
                  </Typography>
                </a>
              </div>
            </div>

            {/* Col 5: Social */}
            <div className="flex flex-col gap-3 min-[2500px]:gap-5">
              <Typography variant="footer-heading" color="white">
                Social
              </Typography>
              <div className="flex items-center gap-5 sm:gap-6 min-[2500px]:gap-8">
                {socialLinks.map((social) => {
                  const Icon = social.icon;
                  return (
                    <Link
                      key={social.name}
                      href={social.href}
                      aria-label={social.name}
                      className="text-white hover:text-[#009FE3] transition-colors"
                    >
                      <Icon className="w-6 h-6 min-[2500px]:w-9 min-[2500px]:h-9 min-[3800px]:w-12 min-[3800px]:h-12" />
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom White Copyright Bar */}
      <div className="w-full bg-white text-black py-3.5 sm:py-4 min-[2500px]:py-6 border-t border-gray-100">
        <div className="custom-container flex flex-col sm:flex-row items-center justify-between gap-3">
          <Typography variant="footer-body" color="dark" className="text-center sm:text-left">
            © 2026 KIRCHNER &amp; WILHELM GmbH + Co. KG
          </Typography>

          <div className="flex items-center gap-6 sm:gap-10 min-[2500px]:gap-14">
            <Link
              href="#"
              className="footer-body text-black hover:text-[#009FE3] transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              href="#"
              className="footer-body text-black hover:text-[#009FE3] transition-colors"
            >
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
