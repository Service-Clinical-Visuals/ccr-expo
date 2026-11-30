"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Phone, MapPin, Mail, Linkedin, Youtube, Facebook } from "lucide-react";
import Typography from "./Typography";

const quickLinks = [
  { name: "Home", href: "#home" },
  { name: "About Us", href: "#about" },
  { name: "Products", href: "#products" },
  { name: "Services", href: "#services" },
];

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
    <footer id="contact" className="w-full bg-white text-white overflow-hidden">
      {/* Curved Top Arch Transition */}
      <div className="w-full overflow-hidden leading-none bg-white">
        <svg
          viewBox="0 0 1920 80"
          preserveAspectRatio="none"
          className="w-full h-8 sm:h-12 lg:h-16 2k:h-24 4k:h-32 block"
          aria-hidden="true"
        >
          <path
            d="M0,80 Q960,-40 1920,80 L1920,80 L0,80 Z"
            fill="#143E75"
          />
        </svg>
      </div>

      {/* Main Footer Body */}
      <div className="w-full bg-[#143E75] pt-8 sm:pt-10 pb-8 sm:pb-10 2k:pt-14 2k:pb-14 4k:pt-20 4k:pb-20">
        <div className="custom-container flex flex-col gap-10 sm:gap-12 2k:gap-16">
          {/* Responsive Grid: 2-col Mobile (<768px), 6-col Tablet (768-1035px), 12-col Desktop (1036px+) */}
          <div className="grid grid-cols-2 md:grid-cols-6 lg:grid-cols-12 gap-8 md:gap-8 lg:gap-10 2k:gap-14 items-start">
            {/* Col 1: Logo & Description */}
            <div className="col-span-2 md:col-span-3 lg:col-span-3 lg:order-1 flex flex-col gap-4 2k:gap-6">
              <Link href="#home" className="inline-block w-fit" aria-label="aXcent Medical Home">
                <img
                  src="/medical/axcent/footer_logo.webp"
                  alt="aXcent Medical Footer Logo"
                  className="h-12 sm:h-14 lg:h-[72px] 2k:h-[100px] 4k:h-[136px] w-auto object-contain"
                />
              </Link>
              <Typography variant="footer-body" color="white" className="text-white/90">
                aXcent Medical is a German medical technology company providing
                innovative patient monitoring, anesthesia and intensive care
                ventilation solutions to support better patient care worldwide.
              </Typography>
            </div>

            {/* Col 2: Quick Links */}
            <div className="col-span-1 md:col-span-2 lg:col-span-2 md:order-3 lg:order-2 flex flex-col gap-3 2k:gap-5">
              <Typography variant="footer-heading" color="white">
                Quick Links
              </Typography>
              <ul className="flex flex-col gap-2.5 2k:gap-4">
                {quickLinks.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="footer-body text-white/90 hover:text-[#2B9C96] transition-colors"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link
                    href="#news"
                    className="footer-body font-bold underline underline-offset-4 text-white hover:text-[#2B9C96] transition-colors"
                  >
                    See More
                  </Link>
                </li>
              </ul>
            </div>

            {/* Col 3: Contact Us */}
            <div className="col-span-2 md:col-span-2 lg:col-span-3 order-4 md:order-4 lg:order-3 flex flex-col gap-3 2k:gap-5">
              <Typography variant="footer-heading" color="white">
                Contact Us
              </Typography>
              <div className="flex flex-col gap-3.5 2k:gap-5 4k:gap-7">
                <a
                  href="tel:+4926216239040"
                  className="flex items-center gap-3 2k:gap-4 4k:gap-6 text-white/90 hover:text-white transition-colors"
                >
                  <Phone className="w-4 h-4 sm:w-5 sm:h-5 2k:w-8 2k:h-8 4k:w-11 4k:h-11 shrink-0 text-white" />
                  <Typography variant="footer-body" color="white">
                    +49 2621 6239 040
                  </Typography>
                </a>

                <div className="flex items-start gap-3 2k:gap-4 4k:gap-6 text-white/90">
                  <MapPin className="w-4 h-4 sm:w-5 sm:h-5 2k:w-8 2k:h-8 4k:w-11 4k:h-11 shrink-0 text-white mt-1" />
                  <Typography variant="footer-body" color="white">
                    Am Stellwerk 3, 56112 Lahnstein, Germany
                  </Typography>
                </div>

                <a
                  href="mailto:info@axcentmedical.com"
                  className="flex items-center gap-3 2k:gap-4 4k:gap-6 text-white/90 hover:text-white transition-colors"
                >
                  <Mail className="w-4 h-4 sm:w-5 sm:h-5 2k:w-8 2k:h-8 4k:w-11 4k:h-11 shrink-0 text-white" />
                  <Typography variant="footer-body" color="white" className="break-all sm:break-normal">
                    info@axcentmedical.com
                  </Typography>
                </a>
              </div>
            </div>

            {/* Col 4: Socials */}
            <div className="col-span-1 md:col-span-2 lg:col-span-1 order-3 md:order-5 lg:order-4 flex flex-col gap-3 2k:gap-5">
              <Typography variant="footer-heading" color="white">
                Socials
              </Typography>
              <div className="flex items-center gap-4 sm:gap-5 2k:gap-7 4k:gap-9 pt-1">
                <a
                  href="#contact"
                  aria-label="LinkedIn"
                  className="text-white hover:text-[#2B9C96] transition-colors"
                >
                  <Linkedin className="w-5 h-5 sm:w-6 sm:h-6 2k:w-9 2k:h-9 4k:w-12 4k:h-12" />
                </a>
                <a
                  href="#contact"
                  aria-label="YouTube"
                  className="text-white hover:text-[#2B9C96] transition-colors"
                >
                  <Youtube className="w-5 h-5 sm:w-6 sm:h-6 2k:w-9 2k:h-9 4k:w-12 4k:h-12" />
                </a>
                <a
                  href="#contact"
                  aria-label="Facebook"
                  className="text-white hover:text-[#2B9C96] transition-colors"
                >
                  <Facebook className="w-5 h-5 sm:w-6 sm:h-6 2k:w-9 2k:h-9 4k:w-12 4k:h-12" />
                </a>
              </div>
            </div>

            {/* Col 5: Subscribe to Newsletter */}
            <div className="col-span-2 md:col-span-3 lg:col-span-3 order-5 md:order-2 lg:order-5 flex flex-col gap-3 2k:gap-5 md:items-end md:text-right">
              <Typography variant="footer-heading" color="white">
                Subscribe to Newsletter :
              </Typography>
              <Typography variant="footer-body" color="white" className="text-white/90">
                Stay informed with the latest product launches, industry news,
                technical updates, and innovations
              </Typography>

              <form
                onSubmit={handleSubscribe}
                className="w-full max-w-full sm:max-w-[380px] 2k:max-w-[480px] 4k:max-w-[640px] bg-white rounded-[16px] 2k:rounded-[22px] p-1.5 sm:p-2 2k:p-3 flex items-center justify-between gap-2 mt-1"
              >
                <input
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (subscribed) setSubscribed(false);
                  }}
                  placeholder={subscribed ? "Subscribed!" : "Enter Your E-Mail id"}
                  className="w-full min-w-0 bg-transparent px-3 py-1.5 text-[#111111] placeholder:text-[#333333]/40 focus:outline-none footer-body"
                  required
                />
                <button
                  type="submit"
                  className="button bg-[#2B9C96] hover:bg-[#227F7A] text-white px-4 sm:px-5 py-2 2k:px-7 2k:py-3 4k:px-10 4k:py-4 rounded-[5px] 2k:rounded-[8px] shrink-0 transition-colors cursor-pointer"
                >
                  Subscribe
                </button>
              </form>
            </div>
          </div>

          {/* Bottom Copyright Bar */}
          <div className="w-full pt-6 2k:pt-10 border-t border-white/60 flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4 text-center sm:text-left">
            <Typography variant="footer-body" color="white" className="text-white/90">
              Copyright © 2026 axcent medicals. All Rights Reserved.
            </Typography>
            <div className="flex items-center gap-6 min-[2500px]:gap-10">
              <Link
                href="#contact"
                className="footer-body text-white/90 hover:text-white transition-colors"
              >
                Privacy Policy
              </Link>
              <Link
                href="#contact"
                className="footer-body text-white/90 hover:text-white transition-colors"
              >
                Terms &amp; Conditions
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
