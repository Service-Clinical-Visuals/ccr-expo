"use client";

import React, { useState } from "react";
import Link from "next/link";

const QUICK_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About Us", href: "#about" },
  { label: "Products", href: "#products" },
  { label: "Brands", href: "#integration" },
];

const LEGAL = [
  { label: "Privacy Page", href: "#" },
  { label: "Terms and conditions", href: "#" },
  { label: "Terms Of Service", href: "#" },
];

const SOCIALS = [
  {
    label: "LinkedIn",
    href: "#",
    path: "M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z",
  },
  {
    label: "Instagram",
    href: "#",
    path: "M12 2.16c3.2 0 3.58.01 4.85.07 1.17.05 1.8.25 2.23.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.42.36 1.06.41 2.23.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.25 1.8-.41 2.23-.22.56-.48.96-.9 1.38-.42.42-.82.68-1.38.9-.42.16-1.06.36-2.23.41-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.8-.25-2.23-.41a3.72 3.72 0 0 1-1.38-.9 3.72 3.72 0 0 1-.9-1.38c-.16-.42-.36-1.06-.41-2.23C2.17 15.58 2.16 15.2 2.16 12s.01-3.58.07-4.85c.05-1.17.25-1.8.41-2.23.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.42-.16 1.06-.36 2.23-.41C8.42 2.17 8.8 2.16 12 2.16zM12 0C8.74 0 8.33.01 7.05.07 5.78.13 4.9.33 4.14.63c-.79.3-1.46.72-2.13 1.38A5.9 5.9 0 0 0 .63 4.14C.33 4.9.13 5.78.07 7.05.01 8.33 0 8.74 0 12s.01 3.67.07 4.95c.06 1.27.26 2.15.56 2.91.3.79.72 1.46 1.38 2.13a5.9 5.9 0 0 0 2.13 1.38c.76.3 1.64.5 2.91.56C8.33 23.99 8.74 24 12 24s3.67-.01 4.95-.07c1.27-.06 2.15-.26 2.91-.56a5.9 5.9 0 0 0 2.13-1.38 5.9 5.9 0 0 0 1.38-2.13c.3-.76.5-1.64.56-2.91.06-1.28.07-1.69.07-4.95s-.01-3.67-.07-4.95c-.06-1.27-.26-2.15-.56-2.91a5.9 5.9 0 0 0-1.38-2.13A5.9 5.9 0 0 0 19.86.63C19.1.33 18.22.13 16.95.07 15.67.01 15.26 0 12 0zm0 5.84a6.16 6.16 0 1 0 0 12.32 6.16 6.16 0 0 0 0-12.32zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.4-11.85a1.44 1.44 0 1 0 0 2.88 1.44 1.44 0 0 0 0-2.88z",
  },
  {
    label: "Facebook",
    href: "#",
    path: "M24 12.07C24 5.4 18.63 0 12 0S0 5.4 0 12.07C0 18.1 4.39 23.1 10.13 24v-8.44H7.08v-3.49h3.05V9.41c0-3.02 1.79-4.69 4.53-4.69 1.31 0 2.68.24 2.68.24v2.97h-1.51c-1.49 0-1.96.93-1.96 1.89v2.25h3.33l-.53 3.49h-2.8V24C19.61 23.1 24 18.1 24 12.07z",
  },
];

// Solid (Material-style) contact icons, matching the design
const CONTACT_ICONS = {
  phone:
    "M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z",
  pin: "M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z",
  mail: "M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z",
};

function ContactIcon({ name, className = "" }: { name: keyof typeof CONTACT_ICONS; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={`w-[1.4em] h-[1.4em] flex-shrink-0 ${className}`}>
      <path d={CONTACT_ICONS[name]} />
    </svg>
  );
}

const titleCls = "footer-title font-head font-semibold text-white whitespace-nowrap mb-3 xl:mb-[0.8vw]";
const linkCls = "footer-text font-body text-white hover:underline underline-offset-4";

export default function Footer() {
  const [email, setEmail] = useState("");

  return (
    <footer id="contact" className="geratherm-bg-footer w-full text-white overflow-hidden">
      {/* Top padding clears the wave in f-bg.png */}
      <div className="custom-container pt-[calc(10vw+2.5rem)] xl:pt-[12.8vw]">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-10 xl:gap-0 xl:grid-cols-[30%_14.8%_1fr_24.5%]">
          {/* Brand */}
          <div className="sm:col-span-2 xl:col-span-1">
            <Link href="#home" aria-label="Geratherm Home" className="inline-flex mb-4 xl:mb-[0.8vw]">
              <img
                src="/medical/geratherm/h-logo.webp"
                alt="Geratherm"
                className="w-[220px] xl:w-[16.25vw] h-auto object-contain brightness-0 invert"
              />
            </Link>
            <p className="footer-text font-body text-white max-w-[20.6em] mb-6 xl:mb-[1.45vw]">
              Geratherm is a German medical technology company delivering innovative healthcare solutions through
              precision engineering, quality and decades of experience.
            </p>
            <ul className="flex items-center gap-[27px] xl:gap-[1.4vw]">
              {SOCIALS.map((s) => (
                <li key={s.label}>
                  <a href={s.href} aria-label={s.label} className="block text-white hover:opacity-80 transition-opacity">
                    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className="w-[30px] h-[30px] xl:w-[1.6vw] xl:h-[1.6vw]">
                      <path d={s.path} />
                    </svg>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className={titleCls}>Quick Links</h4>
            <ul className="flex flex-col gap-3 xl:gap-[0.8vw]">
              {QUICK_LINKS.map((l) => (
                <li key={l.label}>
                  <Link href={l.href} className={linkCls}>
                    {l.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="#products"
                  className="footer-text font-body font-semibold text-white underline underline-offset-4 hover:opacity-80"
                >
                  See More
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className={titleCls}>Contact Us</h4>
            <ul className="flex flex-col footer-text font-body text-white">
              <li className="flex items-center gap-[0.6em] mb-[1.25em]">
                <ContactIcon name="phone" />
                <a href="tel:+4997178570430" className="hover:underline underline-offset-4 whitespace-nowrap">
                  +49 (971) 7857043-0
                </a>
              </li>
              <li className="flex items-start gap-[0.6em] mb-[0.15em]">
                <ContactIcon name="pin" className="mt-[0.1em]" />
                <span>
                  Kasernenstraße 4&nbsp; 97688 Bad Kissingen
                  <br />
                  GERMANY
                </span>
              </li>
              <li className="flex items-center gap-[0.6em]">
                <ContactIcon name="mail" />
                <a href="mailto:info@geratherm-respiratory.com" className="hover:underline underline-offset-4 break-all">
                  info(at)geratherm-respiratory.com
                </a>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="sm:col-span-2 xl:col-span-1 xl:text-right">
            <h4 className={`${titleCls} !mb-2 xl:!mb-[0.4vw]`}>Subscribe to Newsletter :</h4>
            <p className="footer-text font-body text-white !leading-[1.5] max-w-[20.5em] xl:ml-auto xl:pr-[0.6em] mb-6 xl:mb-[1.9vw]">
              Stay informed with the latest product launches, industry news, technical updates, and innovations
            </p>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setEmail("");
              }}
              className="footer-text flex items-center gap-2 w-full max-w-[21.6em] xl:ml-auto xl:mr-[0.4em] rounded-[12px] bg-white p-[0.5em] pl-[1em]"
            >
              <label htmlFor="geratherm-newsletter" className="sr-only">
                Email address
              </label>
              <input
                id="geratherm-newsletter"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter Your E-Mail id"
                className="flex-1 min-w-0 bg-transparent font-body text-[var(--heading)] placeholder:text-[#A3A9B0] focus:outline-none"
              />
              <button
                type="submit"
                className="flex-shrink-0 w-[9.45em] h-[2.45em] rounded-[4px] bg-[var(--primary)] font-body font-semibold text-white hover:bg-[var(--primary-hover)] transition-colors cursor-pointer"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        {/* Legal links */}
        {/* Stacked on phones (no dots), single row with dot separators from sm up */}
        <ul className="legal-text flex flex-col sm:flex-row sm:flex-wrap items-center justify-center gap-x-[2.05em] gap-y-3 mt-12 xl:mt-[3.1vw] font-body font-semibold">
          {LEGAL.map((l, i) => (
            <li key={l.label} className="flex items-center gap-x-[2.05em]">
              {i > 0 && <span aria-hidden className="hidden sm:block w-[0.45em] h-[0.45em] rounded-full bg-white" />}
              <Link href={l.href} className="text-white hover:underline underline-offset-4">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>

      {/* Big faded Geratherm® wordmark (full width, sits on the bottom edge) */}
      <img
        src="/medical/geratherm/f-logo.webp"
        alt=""
        aria-hidden
        className="block w-full h-auto mt-8 xl:mt-[2.7vw] select-none pointer-events-none"
      />
    </footer>
  );
}
