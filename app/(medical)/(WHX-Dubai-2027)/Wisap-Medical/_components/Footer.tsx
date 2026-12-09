"use client";

import React, { useState } from "react";
import Link from "next/link";
import { MapPin, Phone, Mail, Send, Check } from "lucide-react";
import Typography from "./Typography";

const quickLinks = [
  { name: "About Us", href: "#about" },
  { name: "Product", href: "#products" },
  { name: "Company", href: "#company" },
  { name: "Downloads", href: "#downloads" },
];

const productLinks = [
  { name: "Imaging", href: "#products" },
  { name: "Insufflation", href: "#products" },
  { name: "Irrigation", href: "#products" },
  { name: "Morcellation", href: "#products" },
  { name: "Thermocoagulation", href: "#products" },
  { name: "Instruments", href: "#products" },
];

/**
 * Footer Component
 *
 * ARCHITECTURAL REFERENCE:
 * - Light gray surface (`bg-[#F8F8F8]`), 5-column responsive grid (1 col mobile, 2 cols tablet <=1035px, 12-col grid >=1036px).
 * - Uses `footer-heading` and `footer-body` typography classes for consistent REM scaling.
 * - Icons (`MapPin`, `Phone`, `Mail`, `Send`) scale responsively up to Ultra-wide and 4K.
 */
const Footer = () => {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer
      id="contact"
      className="w-full bg-[#F8F8F8] text-[#202020] py-12 sm:py-14 xl:py-16 min-[2500px]:py-24 min-[3800px]:py-32 overflow-hidden"
    >
      <div className="custom-container">
        <div className="grid grid-cols-2 md:max-[1299px]:grid-cols-3 min-[1300px]:grid-cols-12 gap-x-6 gap-y-8 sm:gap-x-8 sm:gap-y-10 min-[2500px]:gap-14 items-start">
          {/* Col 1: Logo & Description */}
          <div className="col-span-2 md:max-[1299px]:col-span-3 min-[1300px]:col-span-3 flex flex-col gap-4 sm:gap-5 min-[2500px]:gap-7">
            <Link href="#home" className="inline-block w-fit" aria-label="WISAP Medical Home">
              <img
                src="/medical/Wisap Medical/logo.webp"
                alt="WISAP Medical Logo"
                className="h-9 sm:h-10 min-[1300px]:h-11 min-[2500px]:h-[68px] min-[3800px]:h-[96px] w-auto object-contain"
              />
            </Link>
            <Typography
              variant="footer-body"
              color="dark"
              className="leading-[1.62] font-[family-name:var(--font-tertiary)] w-full max-w-full"
            >
              WISAP is a Germany-based medical technology company specializing in precision-engineered surgical instruments and advanced solutions for minimally invasive procedures.
            </Typography>
          </div>

          {/* Col 2: Quick Links */}
          <div className="col-span-1 md:max-[1299px]:col-span-1 min-[1300px]:col-span-2 flex flex-col gap-3.5 sm:gap-4 min-[2500px]:gap-6">
            <Typography variant="footer-heading" color="dark">
              Quick Links
            </Typography>
            <ul className="flex flex-col gap-2.5 min-[2500px]:gap-4">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="footer-body text-[#202020] hover:text-[#4CA42F] transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Product */}
          <div className="col-span-1 md:max-[1299px]:col-span-1 min-[1300px]:col-span-2 flex flex-col gap-3.5 sm:gap-4 min-[2500px]:gap-6">
            <Typography variant="footer-heading" color="dark">
              Product
            </Typography>
            <ul className="flex flex-col gap-2.5 min-[2500px]:gap-4">
              {productLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="footer-body text-[#202020] hover:text-[#4CA42F] transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Contact Us */}
          <div className="col-span-2 md:max-[1299px]:col-span-1 min-[1300px]:col-span-2 flex flex-col gap-3.5 sm:gap-4 min-[2500px]:gap-6">
            <Typography variant="footer-heading" color="dark">
              Contact Us
            </Typography>
            <div className="flex flex-col gap-3 min-[2500px]:gap-5">
              <div className="flex items-start gap-2.5 min-[2500px]:gap-4">
                <MapPin
                  className="w-5 h-5 min-[2500px]:w-7 min-[2500px]:h-7 min-[3800px]:w-10 min-[3800px]:h-10 text-[#202020] shrink-0 mt-1"
                  strokeWidth={1.75}
                />
                <Typography variant="footer-body" color="dark" className="leading-[1.62]">
                  WISAP ® Medical Technology GmbH
                  <br />
                  Fichtenstrasse 27
                  <br />
                  85649 Brunnthal/Hofolding
                  <br />
                  Germany
                </Typography>
              </div>

              <a
                href="tel:+49810489080"
                className="flex items-center gap-2.5 min-[2500px]:gap-4 hover:text-[#4CA42F] transition-colors group"
              >
                <Phone
                  className="w-5 h-5 min-[2500px]:w-7 min-[2500px]:h-7 min-[3800px]:w-10 min-[3800px]:h-10 text-[#202020] group-hover:text-[#4CA42F] shrink-0 transition-colors"
                  strokeWidth={1.75}
                />
                <Typography
                  variant="footer-body"
                  color="dark"
                  className="group-hover:text-[#4CA42F] transition-colors"
                >
                  +49 8104 89 08 0
                </Typography>
              </a>

              <a
                href="mailto:info@wisap.de"
                className="flex items-center gap-2.5 min-[2500px]:gap-4 hover:text-[#4CA42F] transition-colors group"
              >
                <Mail
                  className="w-5 h-5 min-[2500px]:w-7 min-[2500px]:h-7 min-[3800px]:w-10 min-[3800px]:h-10 text-[#202020] group-hover:text-[#4CA42F] shrink-0 transition-colors"
                  strokeWidth={1.75}
                />
                <Typography
                  variant="footer-body"
                  color="dark"
                  className="group-hover:text-[#4CA42F] transition-colors break-all sm:break-normal"
                >
                  info@wisap.de
                </Typography>
              </a>
            </div>
          </div>

          {/* Col 5: Stay Updated */}
          <div className="col-span-2 md:max-[1299px]:col-span-3 min-[1300px]:col-span-3 flex flex-col gap-3.5 sm:gap-4 min-[2500px]:gap-6">
            <Typography variant="footer-heading" color="dark">
              Stay Updated
            </Typography>
            <form onSubmit={handleSubscribe} className="flex items-center gap-2.5 w-full max-w-md">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setSubscribed(false);
                }}
                placeholder="Enter your email address"
                className="flex-1 h-[44px] min-[2500px]:h-[60px] min-[3800px]:h-[80px] px-4 min-[2500px]:px-6 bg-transparent border border-[#202020] rounded-[8px] min-[2500px]:rounded-[12px] text-sm sm:text-base min-[2500px]:text-xl min-[3800px]:text-2xl text-[#202020] placeholder:text-[#202020]/70 focus:outline-none focus:border-[#4CA42F]"
              />
              <button
                type="submit"
                aria-label="Subscribe"
                className="relative overflow-hidden h-[44px] min-[2500px]:h-[60px] min-[3800px]:h-[80px] px-5 min-[2500px]:px-7 border border-[#202020] hover:text-white text-[#202020] rounded-[8px] min-[2500px]:rounded-[12px] flex items-center justify-center transition-colors duration-300 cursor-pointer shrink-0 group/btn"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-0 bg-[#202020] translate-y-full group-hover/btn:translate-y-0 transition-transform duration-300 ease-out z-0"
                />
                {subscribed ? (
                  <Check
                    className="relative z-10 w-5 h-5 min-[2500px]:w-7 min-[2500px]:h-7 min-[3800px]:w-9 min-[3800px]:h-9 text-[#4CA42F]"
                    strokeWidth={2}
                  />
                ) : (
                  <Send
                    className="relative z-10 w-5 h-5 min-[2500px]:w-7 min-[2500px]:h-7 min-[3800px]:w-9 min-[3800px]:h-9"
                    strokeWidth={1.75}
                  />
                )}
              </button>
            </form>
            {subscribed && (
              <span className="text-sm text-[#4CA42F] font-medium">
                Thank you for subscribing!
              </span>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
