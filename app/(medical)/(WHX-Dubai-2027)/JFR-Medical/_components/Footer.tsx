"use client";

import React, { useState } from "react";
import Link from "next/link";
import Typography from "./Typography";

const PhoneSolidIcon = ({ className = "" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M6.62 10.79a15.05 15.05 0 006.59 6.59l2.2-2.2a1 1 0 011.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 011 1V20a1 1 0 01-1 1C10.61 21 3 13.39 3 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.46.57 3.58a1 1 0 01-.25 1.01l-2.2 2.2z" />
  </svg>
);

const LocationSolidIcon = ({ className = "" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 110-5 2.5 2.5 0 010 5z" />
  </svg>
);

const MailSolidIcon = ({ className = "" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
  </svg>
);

const LinkedInSolidIcon = ({ className = "" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M19 3a2 2 0 012 2v14a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h14m-.5 15.5v-5.3a3.26 3.26 0 00-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 011.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 001.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 00-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
  </svg>
);

const YouTubeSolidIcon = ({ className = "" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M23.5 6.19a3.02 3.02 0 00-2.12-2.14C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.38.55A3.02 3.02 0 00.5 6.19 31.6 31.6 0 000 12a31.6 31.6 0 00.5 5.81 3.02 3.02 0 002.12 2.14c1.88.55 9.38.55 9.38.55s7.5 0 9.38-.55a3.02 3.02 0 002.12-2.14A31.6 31.6 0 0024 12a31.6 31.6 0 00-.5-5.81zM9.75 15.02V8.98L15.5 12l-5.75 3.02z" />
  </svg>
);

const InstagramIcon = ({ className = "" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 01-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 017.8 2m-.2 2A3.6 3.6 0 004 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 003.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 011.25 1.25A1.25 1.25 0 0117.25 8 1.25 1.25 0 0116 6.75a1.25 1.25 0 011.25-1.25M12 7a5 5 0 015 5 5 5 0 01-5 5 5 5 0 01-5-5 5 5 0 015-5m0 2a3 3 0 00-3 3 3 3 0 003 3 3 3 0 003-3 3 3 0 00-3-3z" />
  </svg>
);

const FacebookSolidIcon = ({ className = "" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M12 2.04c-5.5 0-10 4.49-10 10.02 0 5 3.66 9.15 8.44 9.9v-7H7.9v-2.9h2.54V9.85c0-2.51 1.49-3.89 3.78-3.89 1.09 0 2.23.19 2.23.19v2.47h-1.26c-1.24 0-1.63.77-1.63 1.56v1.88h2.78l-.45 2.9h-2.33v7a10 10 0 008.44-9.9c0-5.53-4.5-10.02-10-10.02z" />
  </svg>
);

const quickLinks = [
  { name: "Home", href: "#home" },
  { name: "About Us", href: "#about" },
  { name: "Products", href: "#products" },
  { name: "Downloads", href: "#downloads" },
  { name: "News", href: "#news" },
];

const productLinks = [
  { name: "Non-invasive ventilation", href: "#ventilation-tech" },
  { name: "Sleep Apnea Therapy", href: "#connected-care" },
  { name: "Accessories", href: "#products" },
];

const socialLinks = [
  { name: "LinkedIn", href: "#", Icon: LinkedInSolidIcon },
  { name: "YouTube", href: "#", Icon: YouTubeSolidIcon },
  { name: "Instagram", href: "#", Icon: InstagramIcon },
  { name: "Facebook", href: "#", Icon: FacebookSolidIcon },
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
    <footer id="contact" className="w-full overflow-hidden">
      {/* Newsletter Subscription Strip */}
      <div className="w-full bg-[#F4F4F4] py-12 xl:py-16 min-[2500px]:py-24 min-[3800px]:py-32">
        <div className="custom-container">
          <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-6 lg:gap-10">
            <div className="w-full xl:max-w-[62%] space-y-2.5">
              <Typography variant="h2" color="dark" className="leading-snug">
                Stay Connected with the Latest in Respiratory Care.
              </Typography>
              <Typography
                variant="p"
                color="secondary"
                className="text-[#111111] font-medium leading-relaxed"
              >
                Subscribe to the JFR Medical newsletter to receive the latest
                company updates, product innovations, industry news and
                exhibition announcements. Stay informed about our developments
                and advancements in respiratory healthcare.
              </Typography>
            </div>

            <form
              onSubmit={handleSubscribe}
              className="w-full xl:w-auto xl:min-w-[435px] min-[2500px]:min-w-[620px] min-[3800px]:min-w-[820px]"
            >
              <div className="bg-white rounded-[10px] min-[2500px]:rounded-[14px] shadow-[0_1px_2px_rgba(60,64,67,0.3),0_2px_6px_2px_rgba(60,64,67,0.15)] p-1.5 min-[2500px]:p-2.5 flex items-center gap-2">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (subscribed) setSubscribed(false);
                  }}
                  placeholder={
                    subscribed
                      ? "Thank you for subscribing!"
                      : "Enter Your E-Mail id"
                  }
                  aria-label="Email address"
                  className="flex-1 min-w-0 bg-transparent px-3.5 py-2 min-[2500px]:px-5 min-[2500px]:py-3 text-sm sm:text-base min-[2500px]:text-2xl min-[3800px]:text-3xl text-[#111111] placeholder:text-[#333333]/40 focus:outline-none"
                />
                <button
                  type="submit"
                  className="relative overflow-hidden group/sub bg-[#D82528] text-white button px-5 sm:px-7 py-2 min-[2500px]:px-10 min-[2500px]:py-3 min-[3800px]:px-14 min-[3800px]:py-4 shrink-0 cursor-pointer"
                >
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 bg-[#A00013] -translate-x-full group-hover/sub:translate-x-0 transition-transform duration-300 ease-out pointer-events-none"
                  />
                  <span className="relative z-10">Subscribe</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>

      {/* Main Dark Footer */}
      <div className="w-full bg-[#202020] text-white py-8 sm:py-9 xl:py-10 min-[2500px]:py-14 min-[3800px]:py-20">
        <div className="custom-container">
          <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-6 sm:gap-8 lg:gap-10 min-[2500px]:gap-14">
            {/* Col 1: Footer Logo & Summary */}
            <div className="col-span-2 md:col-span-3 xl:col-span-1 flex flex-col gap-5 min-[2500px]:gap-7">
              <Link href="#home" aria-label="JFR Medical Home" className="inline-block w-fit">
                <img
                  src="/medical/JFR-Medical/footer_logo.webp"
                  alt="JFR Medical Instruments GmbH"
                  className="h-10 sm:h-12 min-[2500px]:h-18 min-[3800px]:h-24 w-auto object-contain"
                />
              </Link>
              <Typography
                variant="footer-body"
                color="white"
                className="text-white/90 font-medium leading-relaxed"
              >
                JFR Medical Instruments is a German medical technology company
                specialising in innovative respiratory therapy and non-invasive
                ventilation solutions, combining engineering expertise, quality
                and advanced technology to support better patient care.
              </Typography>
            </div>

            {/* Col 2: Quick Links */}
            <div className="flex flex-col gap-4 min-[2500px]:gap-6 xl:pl-10">
              <Typography variant="footer-heading" color="white">
                Quick Links
              </Typography>
              <ul className="flex flex-col gap-2.5 min-[2500px]:gap-4">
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

            {/* Col 3: Products */}
            <div className="flex flex-col gap-4 min-[2500px]:gap-6">
              <Typography variant="footer-heading" color="white">
                Products
              </Typography>
              <ul className="flex flex-col gap-2.5 min-[2500px]:gap-4">
                {productLinks.map((link) => (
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

            {/* Col 4: Contact Us */}
            <div className="flex flex-col gap-4 min-[2500px]:gap-6">
              <Typography variant="footer-heading" color="white">
                Contact Us
              </Typography>
              <div className="flex flex-col gap-3.5 min-[2500px]:gap-5">
                <a
                  href="tel:+4943172987400"
                  className="flex items-center gap-3 min-[2500px]:gap-4 text-white/85 hover:text-white transition-colors"
                >
                  <PhoneSolidIcon className="w-5 h-5 min-[2500px]:w-7 min-[2500px]:h-7 min-[3800px]:w-10 min-[3800px]:h-10 shrink-0 text-white" />
                  <Typography variant="footer-body" color="white" className="text-inherit">
                    +49 431 / 7298740 0
                  </Typography>
                </a>

                <div className="flex items-start gap-3 min-[2500px]:gap-4 text-white/85">
                  <LocationSolidIcon className="w-5 h-5 min-[2500px]:w-7 min-[2500px]:h-7 min-[3800px]:w-10 min-[3800px]:h-10 shrink-0 text-white mt-1" />
                  <Typography variant="footer-body" color="white" className="text-inherit leading-snug">
                    Wasserwaage 8<br />24226 Heikendorf
                  </Typography>
                </div>

                <a
                  href="mailto:info@jfr-gmbh.de"
                  className="flex items-center gap-3 min-[2500px]:gap-4 text-white/85 hover:text-white transition-colors"
                >
                  <MailSolidIcon className="w-5 h-5 min-[2500px]:w-7 min-[2500px]:h-7 min-[3800px]:w-10 min-[3800px]:h-10 shrink-0 text-white" />
                  <Typography variant="footer-body" color="white" className="text-inherit">
                    info@jfr-gmbh.de
                  </Typography>
                </a>
              </div>
            </div>

            {/* Col 5: Social */}
            <div className="flex flex-col gap-4 min-[2500px]:gap-6">
              <Typography variant="footer-heading" color="white">
                Social
              </Typography>
              <div className="flex items-center gap-5 min-[2500px]:gap-7 min-[3800px]:gap-9">
                {socialLinks.map(({ name, href, Icon }) => (
                  <Link
                    key={name}
                    href={href}
                    aria-label={name}
                    className="text-white/85 hover:text-[#D82528] transition-colors"
                  >
                    <Icon className="w-7 h-7 sm:w-[30px] sm:h-[30px] min-[2500px]:w-11 min-[2500px]:h-11 min-[3800px]:w-14 min-[3800px]:h-14" />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Copyright Bar */}
      <div className="w-full bg-white text-black py-3.5 sm:py-4 min-[2500px]:py-5 min-[3800px]:py-7">
        <div className="custom-container flex flex-col sm:flex-row items-center justify-between gap-4">
          <Typography variant="footer-body" color="dark" className="text-center sm:text-left">
            Copyright © 2026 JFR Medical Instruments GmbH
          </Typography>
          <div className="flex items-center gap-6 min-[2500px]:gap-10">
            <Link href="#contact" className="footer-body text-black hover:text-[#D82528] transition-colors">
              Privacy Policy
            </Link>
            <Link href="#contact" className="footer-body text-black hover:text-[#D82528] transition-colors">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
