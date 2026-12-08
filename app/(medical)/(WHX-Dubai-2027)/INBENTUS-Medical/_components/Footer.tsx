"use client";

import React, { useState } from "react";
import Link from "next/link";
import Typography from "./Typography";
import { MapPin, Phone, Mail, Send } from "lucide-react";

const quickLinks = [
  { name: "About Us", href: "#about" },
  { name: "Product", href: "#solutions" },
  { name: "Service", href: "#innovation" },
  { name: "Warranty", href: "#innovation" },
  { name: "Academy", href: "#innovation" },
  { name: "News", href: "#news" },
  { name: "Contact Us", href: "#contact" },
];

const productLinks = [
  { name: "Versatile", href: "#solutions" },
  { name: "Viatore", href: "#solutions" },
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
    <footer
      id="contact"
      className="w-full bg-[#000642] text-white pt-8 sm:pt-10 min-[2500px]:pt-14 min-[3800px]:pt-20 pb-0 overflow-hidden relative"
    >
      <div className="custom-container">
        {/* Main Footer Grid: 2 cols mobile, 3 cols tablet (768-1035px), 12-col layout desktop (1036px+) */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-12 gap-8 sm:gap-10 min-[2500px]:gap-14 items-start">
          {/* Col 1: Logo & About (vertically centered to the right columns on desktop) */}
          <div className="col-span-2 md:col-span-3 lg:col-span-4 lg:self-center flex flex-col gap-5">
            <Link
              href="#home"
              className="inline-block w-fit cursor-pointer"
              aria-label="INBENTUS Home"
            >
              <img
                src="/medical/INBENTUS%20Medical/footer_logo.webp"
                alt="INBENTUS Medical Technology"
                className="h-10 sm:h-11 lg:h-12 min-[2500px]:h-[72px] min-[3800px]:h-[100px] w-auto object-contain"
              />
            </Link>

            <Typography
              variant="footer-body"
              color="white"
              className="text-white/90 w-full max-w-full lg:max-w-md min-[2500px]:max-w-xl"
            >
              INBENTUS is a Spain-based medical technology company specializing
              in advanced mechanical ventilators and innovative respiratory care
              solutions. It combines cutting-edge technology, engineering
              expertise and clinical innovation to deliver reliable respiratory
              support across diverse healthcare environments.
            </Typography>
          </div>

          {/* Col 2: Quick Links */}
          <div className="col-span-1 lg:col-span-2 flex flex-col gap-4 min-[2500px]:gap-6">
            <Typography variant="footer-heading" color="white">
              Quick Links
            </Typography>
            <ul className="flex flex-col gap-2.5 min-[2500px]:gap-4">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="footer-body text-white/85 hover:text-[#96C0DD] transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Product */}
          <div className="col-span-1 lg:col-span-1 flex flex-col gap-4 min-[2500px]:gap-6">
            <Typography variant="footer-heading" color="white">
              Product
            </Typography>
            <ul className="flex flex-col gap-2.5 min-[2500px]:gap-4">
              {productLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="footer-body text-white/85 hover:text-[#96C0DD] transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Contact Us */}
          <div className="col-span-2 md:col-span-1 lg:col-span-2 flex flex-col gap-4 min-[2500px]:gap-6">
            <Typography variant="footer-heading" color="white">
              Contact Us
            </Typography>
            <div className="flex flex-col gap-3.5 min-[2500px]:gap-5">
              <div className="flex items-start gap-2.5 min-[2500px]:gap-4">
                <MapPin className="w-5 h-5 min-[2500px]:w-7 min-[2500px]:h-7 min-[3800px]:w-10 min-[3800px]:h-10 shrink-0 text-white mt-0.5" />
                <Typography
                  variant="footer-body"
                  color="white"
                  className="text-white/90"
                >
                  Calle Central nº13 (Torre Godoy), 1ºA, 30.100, Espinardo Murcia
                  - Spain
                </Typography>
              </div>

              <a
                href="tel:+34868965272"
                className="flex items-center gap-2.5 min-[2500px]:gap-4 text-white/90 hover:text-[#96C0DD] transition-colors"
              >
                <Phone className="w-5 h-5 min-[2500px]:w-7 min-[2500px]:h-7 min-[3800px]:w-10 min-[3800px]:h-10 shrink-0 text-white" />
                <Typography variant="footer-body" color="none">
                  +34 868 965 272
                </Typography>
              </a>

              <a
                href="mailto:info@inbentus.com"
                className="flex items-center gap-2.5 min-[2500px]:gap-4 text-white/90 hover:text-[#96C0DD] transition-colors"
              >
                <Mail className="w-5 h-5 min-[2500px]:w-7 min-[2500px]:h-7 min-[3800px]:w-10 min-[3800px]:h-10 shrink-0 text-white" />
                <Typography variant="footer-body" color="none">
                  info@inbentus.com
                </Typography>
              </a>
            </div>
          </div>

          {/* Col 5: Stay Updated */}
          <div className="col-span-2 md:col-span-2 lg:col-span-3 flex flex-col gap-4 min-[2500px]:gap-6">
            <Typography variant="footer-heading" color="white">
              Stay Updated
            </Typography>

            <form
              onSubmit={handleSubscribe}
              className="flex items-center gap-2.5 w-full"
            >
              <input
                type="email"
                required
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (subscribed) setSubscribed(false);
                }}
                placeholder="Enter your email address"
                aria-label="Email address"
                className="flex-1 min-w-0 h-11 min-[2500px]:h-16 min-[3800px]:h-20 px-4 min-[2500px]:px-6 border border-white rounded-[8px] bg-transparent text-white placeholder:text-white/80 outline-none text-sm sm:text-base min-[2500px]:text-2xl min-[3800px]:text-3xl"
              />
              <button
                type="submit"
                aria-label="Subscribe"
                style={{ "--btn-hover-bg": "#FFFFFF" } as React.CSSProperties}
                className="btn-sweep btn-sweep-btt w-14 h-11 min-[2500px]:w-20 min-[2500px]:h-16 min-[3800px]:w-24 min-[3800px]:h-20 border border-white rounded-[8px] flex items-center justify-center text-white hover:text-[#000642] shrink-0 cursor-pointer"
              >
                <Send className="w-5 h-5 min-[2500px]:w-7 min-[2500px]:h-7 min-[3800px]:w-9 min-[3800px]:h-9" />
              </button>
            </form>

            {subscribed && (
              <p className="text-xs sm:text-sm text-[#96C0DD]">
                Thank you for subscribing to INBENTUS updates.
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Giant Watermark Wordmark (top 96% visible, bottom 4% clipped below footer) */}
      <div className="w-full max-w-full overflow-hidden select-none pointer-events-none mt-4 sm:mt-6 min-[2500px]:mt-8">
        <div className="w-full max-w-full font-primary font-bold text-white/20 text-center leading-[0.76] tracking-[-0.02em] text-[20.5vw] whitespace-nowrap translate-y-[15%]">
          INBENTUS
        </div>
      </div>
    </footer>
  );
};

export default Footer;
