"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Send } from "lucide-react";
import { FaLinkedin, FaWhatsapp, FaInstagram, FaFacebookSquare } from "react-icons/fa";
import Typography from "./Typography";

const quickLinks = [
  { name: "Home", href: "#home" },
  { name: "About Us", href: "#about" },
  { name: "Divisions", href: "#divisions" },
  { name: "Physio & Sport Store", href: "#product-overview" },
  { name: "Beauty & wellness store", href: "#latest-updates" },
  { name: "Contact Us", href: "#contact" },
];

const divisionLinks = [
  { name: "Medical Divisions", href: "#divisions" },
  { name: "Physio & sport store", href: "#divisions" },
  { name: "Beauty & wellness store", href: "#divisions" },
  { name: "Pharmacy", href: "#divisions" },
];

const onlineShopLinks = [
  { name: "General Terms and Conditions of Sale", href: "#contact" },
  { name: "Return and Claims Policy", href: "#contact" },
  { name: "Shipping Methods", href: "#contact" },
  { name: "Payment Methods", href: "#contact" },
];

export default function Footer() {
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
      className="w-full bg-[#DFDFDF]/40 text-[#333333] pt-8 sm:pt-10 2k:pt-14 4k:pt-20 pb-5 sm:pb-6 2k:pb-8 4k:pb-12 overflow-hidden"
    >
      <div className="custom-container flex flex-col gap-6 sm:gap-8 2k:gap-12 4k:gap-16">
        {/* Main Footer Columns: 2 cols mobile/landscape, 3 cols tablet (768px-1300px), 5 cols desktop (1301px+) */}
        <div className="footer-grid gap-8 lg:gap-10 2k:gap-14 4k:gap-20 items-start">
          {/* Col 1: Logo & Follow Us (vertically centered relative to right columns on desktop) */}
          <div className="footer-brand-col flex flex-col gap-6 sm:gap-8 2k:gap-12 4k:gap-16 min-[1301px]:self-center">
            <Link href="#home" className="inline-block overflow-visible" aria-label="Telic Group Home">
              <img
                src="/medical/telic/footer_logo.webp"
                alt="Telic Group Logo"
                className="h-12 sm:h-14 xl:h-[76px] 2k:h-[114px] 4k:h-[164px] w-auto object-contain transform scale-100 md:scale-110 min-[1301px]:scale-125 2k:scale-135 4k:scale-150 origin-left transition-transform"
              />
            </Link>

            <div className="flex flex-col gap-3 2k:gap-5 4k:gap-7">
              <Typography variant="footer-heading" color="dark">
                Follow Us
              </Typography>
              <div className="flex items-center gap-4 2k:gap-6 4k:gap-8 text-[#F36429]">
                <a
                  href="#contact"
                  aria-label="LinkedIn"
                  className="hover:opacity-80 transition-opacity"
                >
                  <FaLinkedin className="w-5 h-5 sm:w-6 sm:h-6 2k:w-10 2k:h-10 4k:w-14 4k:h-14" />
                </a>
                <a
                  href="#contact"
                  aria-label="WhatsApp"
                  className="hover:opacity-80 transition-opacity"
                >
                  <FaWhatsapp className="w-5 h-5 sm:w-6 sm:h-6 2k:w-10 2k:h-10 4k:w-14 4k:h-14" />
                </a>
                <a
                  href="#contact"
                  aria-label="Instagram"
                  className="hover:opacity-80 transition-opacity"
                >
                  <FaInstagram className="w-5 h-5 sm:w-6 sm:h-6 2k:w-10 2k:h-10 4k:w-14 4k:h-14" />
                </a>
                <a
                  href="#contact"
                  aria-label="Facebook"
                  className="hover:opacity-80 transition-opacity"
                >
                  <FaFacebookSquare className="w-5 h-5 sm:w-6 sm:h-6 2k:w-10 2k:h-10 4k:w-14 4k:h-14" />
                </a>
              </div>
            </div>
          </div>

          {/* Col 2: Quick Link */}
          <div className="flex flex-col gap-3 2k:gap-5 4k:gap-7">
            <Typography variant="footer-heading" color="dark">
              Quick Link
            </Typography>
            <ul className="flex flex-col gap-2 2k:gap-3.5 4k:gap-5">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="footer-body text-[#4B5563] hover:text-[#F36429] transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Divisions */}
          <div className="flex flex-col gap-3 2k:gap-5 4k:gap-7">
            <Typography variant="footer-heading" color="dark">
              Divisions
            </Typography>
            <ul className="flex flex-col gap-2 2k:gap-3.5 4k:gap-5">
              {divisionLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="footer-body text-[#4B5563] hover:text-[#F36429] transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Online Shop */}
          <div className="footer-shop-col flex flex-col gap-3 2k:gap-5 4k:gap-7">
            <Typography variant="footer-heading" color="dark">
              Online Shop
            </Typography>
            <ul className="flex flex-col gap-2 2k:gap-3.5 4k:gap-5">
              {onlineShopLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="footer-body text-[#4B5563] hover:text-[#F36429] transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 5: Subscribe To The Newsletter */}
          <div className="flex flex-col gap-3 2k:gap-5 4k:gap-7 footer-newsletter-col">
            <Typography variant="footer-heading" color="dark">
              Subscribe To The Newsletter
            </Typography>

            <Typography variant="footer-body" color="muted" className="leading-snug">
              Get Telic Group news in your email, offers and novelties.
            </Typography>

            <form
              onSubmit={handleSubscribe}
              className="mt-1 w-full max-w-[420px] min-[1301px]:max-w-none flex items-center bg-white rounded-[10px] 2k:rounded-2xl 4k:rounded-3xl shadow-[0_3px_8px_rgba(0,0,0,0.24)] p-1.5 2k:p-2.5 4k:p-4"
            >
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email Address..."
                aria-label="Email Address"
                className="footer-body w-full bg-transparent px-2.5 2k:px-4 4k:px-6 py-1 2k:py-2 4k:py-3 text-[#333333] placeholder:text-[#4B5563]/50 focus:outline-none"
              />
              <button
                type="submit"
                aria-label="Subscribe"
                className="w-8 h-8 2k:w-12 2k:h-12 4k:w-18 4k:h-18 rounded-[5px] 2k:rounded-lg 4k:rounded-xl bg-[#F36429] hover:bg-[#D9531E] text-white flex items-center justify-center shrink-0 transition-colors cursor-pointer"
              >
                <Send className="w-4 h-4 2k:w-6 2k:h-6 4k:w-9 4k:h-9" />
              </button>
            </form>

            {subscribed && (
              <Typography variant="span" color="primary" className="font-medium">
                Thank you for subscribing.
              </Typography>
            )}
          </div>
        </div>

        {/* Bottom Divider & Legal Bar */}
        <div className="w-full pt-4 sm:pt-5 2k:pt-7 4k:pt-10 border-t-2 border-[#4B5563]/15 flex flex-col min-[1301px]:flex-row items-center justify-between gap-4 text-center min-[1301px]:text-left">
          <Typography variant="footer-body" color="muted">
            Telic SAU. Todos los derechos reservados. Desarrollado por Gsoft Innova.
          </Typography>
          <Typography variant="footer-body" color="muted">
            Legal Notice | Privacy Policy | Cookies Policy | General Terms and
            Conditions of Sale
          </Typography>
        </div>
      </div>
    </footer>
  );
}
