"use client";

import React from "react";
import Link from "next/link";
import Typography from "./Typography";
import { FaLinkedinIn, FaInstagram } from "react-icons/fa6";

const SolidPhoneIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.61 21 3 13.39 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.46.57 3.58a1 1 0 0 1-.24 1.01l-2.21 2.2Z" />
  </svg>
);

const SolidMailIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2Zm0 4-8 5-8-5V6l8 5 8-5v2Z" />
  </svg>
);

const SolidPinIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7Zm0 9.5A2.5 2.5 0 1 1 14.5 9 2.5 2.5 0 0 1 12 11.5Z" />
  </svg>
);

const quickLinks = [
  { name: "Home", href: "#home" },
  { name: "About Us", href: "#about" },
  { name: "Our Company", href: "#why-nopa" },
  { name: "Products", href: "#products" },
  { name: "Services", href: "#manufacturer-quality" },
  { name: "Contact", href: "#contact" },
  { name: "Become a Distributor", href: "#exhibitions" },
  { name: "FAQ", href: "#" },
];

const legalLinks = [
  { name: "Imprint", href: "#" },
  { name: "Privacy", href: "#" },
  { name: "AEB/ALB", href: "#" },
  { name: "Sitemap", href: "#" },
  { name: "Cookie Settings", href: "#" },
];

/**
 * Footer Component
 *
 * - Dark charcoal `#373737` background.
 * - Left brand column separated by a vertical red `#D20202` divider on desktop (`min-[1036px]`).
 * - Right 4 columns: Quick Link, legal, Contact, Follow Us.
 * - Bottom horizontal red `#D20202` divider + copyright notice.
 */
const Footer = () => {
  return (
    <footer
      id="contact"
      className="w-full bg-[#373737] text-white pt-8 sm:pt-9 xl:pt-10 min-[2500px]:pt-14 min-[3800px]:pt-20 pb-4 sm:pb-5 min-[2500px]:pb-8 overflow-hidden"
    >
      <div className="custom-container flex flex-col gap-6 min-[2500px]:gap-10">
        {/* Main Footer Content */}
        <div className="flex flex-col min-[1301px]:flex-row items-stretch justify-between gap-8 sm:gap-10 min-[1301px]:gap-14 min-[2500px]:gap-20">
          {/* Left: Logo & Description (vertically centered relative to right columns on desktop) */}
          <div className="w-full min-[1301px]:w-[28%] flex flex-col justify-center gap-5 sm:gap-7 min-[1301px]:gap-12 min-[2500px]:gap-16">
            <Link
              href="#home"
              className="inline-block overflow-visible w-fit"
              aria-label="Nopa Instruments Home"
            >
              <img
                src="/medical/Nopa Instruments/footer_logo.webp"
                alt="Nopa Instruments Logo"
                className="h-9 sm:h-11 md:h-12 min-[1301px]:h-[70px] min-[2500px]:h-[100px] min-[3800px]:h-[140px] w-auto object-contain transform scale-125 sm:scale-140 min-[1301px]:scale-[2] min-[2000px]:scale-[2.15] min-[2500px]:scale-[2.3] min-[3800px]:scale-[2.5] origin-left transition-transform"
              />
            </Link>

            <Typography
              variant="footer-body"
              color="white"
              className="text-white/90 leading-relaxed w-full max-w-full"
            >
              Nopa Instruments is a trusted German manufacturer of surgical,
              endoscopic, dental and veterinary instruments, supplying quality
              medical solutions to over 120 countries worldwide for more than 35
              years.
            </Typography>
          </div>

          {/* Horizontal Red Divider on Mobile & Tablet (<=1300px) */}
          <div
            aria-hidden="true"
            className="min-[1301px]:hidden w-full h-[2px] bg-[#D20202]"
          />

          {/* Vertical Red Divider on Desktop (1301px+) */}
          <div
            aria-hidden="true"
            className="hidden min-[1301px]:block w-[2px] self-stretch bg-[#D20202] shrink-0"
          />

          {/* Right: 4 Columns Grid (2x2 balanced on mobile, 4-col row on tablet & desktop) */}
          <div className="w-full min-[1301px]:flex-1 grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-8 min-[1301px]:gap-10 min-[2500px]:gap-16 items-start">
            {/* Col 1: Quick Link */}
            <div className="flex flex-col gap-3 min-[2500px]:gap-5">
              <Typography variant="footer-heading" color="white">
                Quick Link :
              </Typography>
              <ul className="flex flex-col gap-2 min-[2500px]:gap-3.5">
                {quickLinks.map((link) => (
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

            {/* Col 2: legal */}
            <div className="flex flex-col gap-3 min-[2500px]:gap-5">
              <Typography variant="footer-heading" color="white">
                legal :
              </Typography>
              <ul className="flex flex-col gap-2 min-[2500px]:gap-3.5">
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

            {/* Col 3: Contact */}
            <div className="flex flex-col gap-3 min-[2500px]:gap-5 min-w-0">
              <Typography variant="footer-heading" color="white">
                Contact :
              </Typography>
              <div className="flex flex-col gap-3 min-[2500px]:gap-4">
                <a
                  href="tel:+49746294900"
                  className="flex items-center gap-2.5 sm:gap-3 min-[2500px]:gap-4 text-white/85 hover:text-white transition-colors"
                >
                  <SolidPhoneIcon
                    className="w-4 h-4 sm:w-5 sm:h-5 min-[2500px]:w-7 min-[2500px]:h-7 min-[3800px]:w-9 min-[3800px]:h-9 shrink-0 text-white"
                  />
                  <Typography variant="footer-body" color="white" className="break-words">
                    +49 (0)7462 9490-0
                  </Typography>
                </a>

                <a
                  href="mailto:info@nopa.de"
                  className="flex items-center gap-2.5 sm:gap-3 min-[2500px]:gap-4 text-white/85 hover:text-white transition-colors"
                >
                  <SolidMailIcon
                    className="w-4 h-4 sm:w-5 sm:h-5 min-[2500px]:w-7 min-[2500px]:h-7 min-[3800px]:w-9 min-[3800px]:h-9 shrink-0 text-white"
                  />
                  <Typography variant="footer-body" color="white" className="break-all sm:break-normal">
                    info@nopa.de
                  </Typography>
                </a>

                <div className="flex items-start gap-2.5 sm:gap-3 min-[2500px]:gap-4 text-white/85">
                  <SolidPinIcon
                    className="w-4 h-4 sm:w-5 sm:h-5 min-[2500px]:w-7 min-[2500px]:h-7 min-[3800px]:w-9 min-[3800px]:h-9 shrink-0 text-white mt-1"
                  />
                  <Typography variant="footer-body" color="white">
                    nopa instruments Medizintechnik GmbH
                    <br />
                    Weilatten 7–9
                    <br />
                    78532 Tuttlingen, Germany
                  </Typography>
                </div>
              </div>
            </div>

            {/* Col 4: Follow Us */}
            <div className="flex flex-col gap-4 min-[2500px]:gap-6 min-w-0">
              <Typography variant="footer-heading" color="white">
                Follow Us :
              </Typography>
              <div className="flex items-center gap-4 sm:gap-5 min-[2500px]:gap-7">
                <a
                  href="#contact"
                  aria-label="LinkedIn"
                  className="text-white/90 hover:text-white transition-transform hover:scale-110"
                >
                  <FaLinkedinIn className="w-5 h-5 sm:w-6 sm:h-6 min-[2500px]:w-9 min-[2500px]:h-9 min-[3800px]:w-12 min-[3800px]:h-12" />
                </a>
                <a
                  href="#contact"
                  aria-label="X"
                  className="text-white/90 hover:text-white transition-transform hover:scale-110"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="w-5 h-5 sm:w-6 sm:h-6 min-[2500px]:w-9 min-[2500px]:h-9 min-[3800px]:w-12 min-[3800px]:h-12"
                    aria-hidden="true"
                  >
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                  </svg>
                </a>
                <a
                  href="#contact"
                  aria-label="Instagram"
                  className="text-white/90 hover:text-white transition-transform hover:scale-110"
                >
                  <FaInstagram className="w-5 h-5 sm:w-6 sm:h-6 min-[2500px]:w-9 min-[2500px]:h-9 min-[3800px]:w-12 min-[3800px]:h-12" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="w-full pt-4 min-[2500px]:pt-6 border-t-2 border-[#D20202] text-center">
          <Typography
            variant="footer-body"
            color="white"
            className="text-white/90 text-center"
          >
            © 2026 nopa instruments Medizintechnik GmbH
          </Typography>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
