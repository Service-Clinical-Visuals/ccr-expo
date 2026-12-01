"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Phone, MapPin, Linkedin, Instagram } from "lucide-react";
import Typography from "./Typography";
import { LongArrowIcon } from "./Button";
import CursorGlow from "./CursorGlow";

const quickLinks = [
  { name: "Home", href: "#home" },
  { name: "About Us", href: "#about" },
  { name: "Products", href: "#products" },
  { name: "Services", href: "#manufacturing" },
  { name: "See More", href: "#news" },
];

/**
 * Footer Component
 *
 * 4-column responsive grid (1 col mobile, 2 cols tablet 768-1035px, 4 cols desktop 1036px+)
 * with newsletter signup and German engineering copyright bar.
 */
const Footer = () => {
  const [email, setEmail] = useState("");
  const [joined, setJoined] = useState(false);

  const handleJoin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setJoined(true);
    setEmail("");
  };

  return (
    <footer
      id="contact"
      className="w-full bg-[#0A0D0B] text-[#F8FAFC] border-t border-[#2A382E] pt-6 sm:pt-8 2k:pt-12 4k:pt-16 pb-4 sm:pb-5 2k:pb-8 4k:pb-10 overflow-hidden relative"
    >
      <CursorGlow />
      <div className="custom-container relative z-10 flex flex-col gap-6 sm:gap-8 2k:gap-10">
        {/* Responsive Grid: 2 cols mobile, 3 cols tablet (768-1035px), 5 cols desktop (1036px+) */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-[1.5fr_0.8fr_1.1fr_0.7fr_1.4fr] gap-6 sm:gap-8 lg:gap-8 xl:gap-10 2k:gap-14 items-start">
          {/* Col 1: Logo & Description — full width on mobile/tablet, vertically centered on desktop */}
          <div className="col-span-2 md:col-span-3 lg:col-span-1 flex flex-col gap-4 sm:gap-5 2k:gap-7 lg:self-center">
            <Link
              href="#home"
              aria-label="RUDOLF Medical Home"
              className="inline-block overflow-visible"
            >
              <img
                src="/medical/rudolf-medical/logo.webp"
                alt="RUDOLF Medical Logo"
                className="h-7 sm:h-9 2k:h-14 4k:h-20 w-auto max-w-[75%] lg:max-w-none object-contain transform scale-115 sm:scale-125 lg:scale-135 2k:scale-150 4k:scale-165 origin-left transition-transform"
              />
            </Link>
            <Typography
              variant="footer-body"
              color="white"
              className="text-white/75 leading-relaxed md:max-w-[85%] lg:max-w-full"
            >
              RUDOLF Medical Is A German Medical Technology Company Specializing
              In High-Quality Surgical Instruments And Advanced Medical
              Solutions. With Decades Of Expertise, The Company Combines
              Precision Engineering, Innovation And Quality To Support
              Healthcare Professionals Worldwide.
            </Typography>
          </div>

          {/* Col 2: Quick Links */}
          <div className="col-span-1 flex flex-col gap-3 2k:gap-5 lg:pl-8">
            <Typography variant="footer-heading" color="white">
              Quick Links
            </Typography>
            <ul className="flex flex-col gap-2 sm:gap-2.5 2k:gap-4">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="footer-body text-white/75 hover:text-[#9EF01A] transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Contact Us */}
          <div className="col-span-1 flex flex-col gap-3 2k:gap-5">
            <Typography variant="footer-heading" color="white">
              Contact Us
            </Typography>
            <div className="flex flex-col gap-2.5 sm:gap-3 2k:gap-4">
              <a
                href="tel:+49746399560"
                className="flex items-center gap-2 sm:gap-2.5 2k:gap-4 text-white/75 hover:text-white transition-colors"
              >
                <Phone className="w-3.5 h-3.5 sm:w-4 sm:h-4 lg:w-5 lg:h-5 2k:w-7 2k:h-7 4k:w-10 4k:h-10 shrink-0 text-white" />
                <span className="footer-body whitespace-nowrap">+49 7463 99560</span>
              </a>
              <div className="flex items-start gap-2 sm:gap-2.5 2k:gap-4 text-white/75">
                <MapPin className="w-3.5 h-3.5 sm:w-4 sm:h-4 lg:w-5 lg:h-5 2k:w-7 2k:h-7 4k:w-10 4k:h-10 shrink-0 text-white mt-1" />
                <span className="footer-body leading-snug">
                  Fridingen Donau (Tuttlingen), Germany.
                </span>
              </div>
            </div>
          </div>

          {/* Col 4: Socials */}
          <div className="col-span-2 md:col-span-1 flex flex-col gap-3 2k:gap-4">
            <Typography variant="footer-heading" color="white">
              Socials
            </Typography>
            <div className="flex items-center gap-3 2k:gap-5">
              <a
                href="#contact"
                aria-label="LinkedIn"
                className="w-8 h-8 sm:w-9 sm:h-9 lg:w-10 lg:h-10 2k:w-14 2k:h-14 4k:w-20 4k:h-20 rounded-[6px] 2k:rounded-[10px] bg-[#19201B] border border-[#2A382E] flex items-center justify-center text-white/80 hover:text-[#9EF01A] hover:border-[#89B20D] transition-colors"
              >
                <Linkedin className="w-3.5 h-3.5 sm:w-4 sm:h-4 lg:w-5 lg:h-5 2k:w-7 2k:h-7 4k:w-10 4k:h-10" />
              </a>
              <a
                href="#contact"
                aria-label="Instagram"
                className="w-8 h-8 sm:w-9 sm:h-9 lg:w-10 lg:h-10 2k:w-14 2k:h-14 4k:w-20 4k:h-20 rounded-[6px] 2k:rounded-[10px] bg-[#19201B] border border-[#2A382E] flex items-center justify-center text-white/80 hover:text-[#9EF01A] hover:border-[#89B20D] transition-colors"
              >
                <Instagram className="w-3.5 h-3.5 sm:w-4 sm:h-4 lg:w-5 lg:h-5 2k:w-7 2k:h-7 4k:w-10 4k:h-10" />
              </a>
            </div>
          </div>

          {/* Col 5: Clinical & Engineering Updates */}
          <div className="col-span-2 md:col-span-3 lg:col-span-1 flex flex-col gap-3 2k:gap-5">
            <Typography variant="footer-heading" color="white">
              Clinical &amp; Engineering Updates
            </Typography>
            <Typography
              variant="footer-body"
              color="white"
              className="text-white/75 leading-relaxed"
            >
              Direct bulletins on sterile tech revisions, new cystoscopy
              catalogs, and expo showcases.
            </Typography>

            <form
              onSubmit={handleJoin}
              className="mt-1 flex items-center gap-2 bg-[#19201B] border border-[#2A382E] rounded-[5px] p-1.5 2k:p-2.5 md:max-w-[460px] lg:max-w-full"
            >
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="surgeon@clinic-group.com"
                className="w-full bg-transparent px-2.5 py-1.5 text-[0.875rem] min-[2500px]:text-[1.25rem] min-[3800px]:text-[1.625rem] text-white placeholder:text-[#64748B] focus:outline-none"
              />
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 border border-[#89B20D] text-[#89B20D] hover:bg-[#89B20D] hover:text-[#0A0D0B] rounded-[4px] px-3 py-1.5 min-[2500px]:px-5 min-[2500px]:py-2.5 text-[0.8125rem] min-[2500px]:text-[1.125rem] min-[3800px]:text-[1.5rem] font-bold transition-colors shrink-0 cursor-pointer"
              >
                <span>{joined ? "Joined" : "Join"}</span>
                <LongArrowIcon className="w-[18px] h-3 sm:w-5 sm:h-3.5 2k:w-7 2k:h-4.5 4k:w-10 4k:h-6 shrink-0" />
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="w-full pt-4 sm:pt-5 2k:pt-7 border-t border-[#2A382E] flex flex-col md:flex-row items-center justify-between gap-2.5 md:gap-3 text-center md:text-left">
          <Typography variant="footer-body" color="white" className="text-white/70">
            © 2026 RUDOLF Medical GmbH + Co. KG. All rights reserved. &ldquo;BECAUSE WE CARE&rdquo;
          </Typography>
          <Typography variant="footer-body" color="white" className="text-white/70">
            Engineered in Fridingen an der Donau, Germany
          </Typography>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
