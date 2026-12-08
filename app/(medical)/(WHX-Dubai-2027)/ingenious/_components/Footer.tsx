"use client";

import React, { useState } from "react";
import Link from "next/link";

const NAV = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Product", href: "#products" },
  { label: "Events", href: "#events" },
  { label: "Downloads", href: "#products" },
  { label: "News", href: "#events" },
];

// lucide-react no longer ships brand icons, so the social marks are inline SVGs.
const SOCIALS = [
  {
    label: "LinkedIn",
    href: "#",
    path: "M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z",
  },
  {
    label: "YouTube",
    href: "#",
    path: "M23.5 6.19a3.02 3.02 0 0 0-2.12-2.14C19.5 3.55 12 3.55 12 3.55s-7.5 0-9.38.5A3.02 3.02 0 0 0 .5 6.19C0 8.07 0 12 0 12s0 3.93.5 5.81a3.02 3.02 0 0 0 2.12 2.14c1.88.5 9.38.5 9.38.5s7.5 0 9.38-.5a3.02 3.02 0 0 0 2.12-2.14C24 15.93 24 12 24 12s0-3.93-.5-5.81zM9.55 15.57V8.43L15.82 12l-6.27 3.57z",
  },
  {
    label: "Instagram",
    href: "#",
    path: "M12 2.16c3.2 0 3.58.01 4.85.07 3.25.15 4.77 1.69 4.92 4.92.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.15 3.23-1.66 4.77-4.92 4.92-1.27.06-1.64.07-4.85.07s-3.58-.01-4.85-.07c-3.26-.15-4.77-1.7-4.92-4.92C2.17 15.58 2.16 15.2 2.16 12s.01-3.58.07-4.85C2.38 3.92 3.9 2.38 7.15 2.23 8.42 2.17 8.8 2.16 12 2.16zM12 0C8.74 0 8.33.01 7.05.07 2.7.27.27 2.69.07 7.05.01 8.33 0 8.74 0 12s.01 3.67.07 4.95c.2 4.36 2.62 6.78 6.98 6.98C8.33 23.99 8.74 24 12 24s3.67-.01 4.95-.07c4.35-.2 6.78-2.62 6.98-6.98.06-1.28.07-1.69.07-4.95s-.01-3.67-.07-4.95c-.2-4.35-2.62-6.78-6.98-6.98C15.67.01 15.26 0 12 0zm0 5.84a6.16 6.16 0 1 0 0 12.32 6.16 6.16 0 0 0 0-12.32zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.41-11.85a1.44 1.44 0 1 0 0 2.88 1.44 1.44 0 0 0 0-2.88z",
  },
  {
    label: "Facebook",
    href: "#",
    path: "M24 12.07C24 5.41 18.63 0 12 0S0 5.4 0 12.07C0 18.1 4.39 23.1 10.13 24v-8.44H7.08v-3.49h3.04V9.41c0-3.02 1.8-4.7 4.54-4.7 1.31 0 2.68.24 2.68.24v2.97h-1.5c-1.5 0-1.96.93-1.96 1.89v2.26h3.32l-.53 3.5h-2.8V24C19.62 23.1 24 18.1 24 12.07z",
  },
];

function Newsletter() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  return (
    <div className="w-full bg-[var(--primary-soft)] py-10 xl:py-[1.8vw]">
      <div className="custom-container flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 lg:gap-10">
        <div className="max-w-[48em] lg:max-w-[62%]" data-aos="fade-right">
          <h2 className="section-title font-head font-semibold text-[var(--heading)] mb-2 xl:mb-3">
            Get the Latest Medical Innovations in Your Inbox
          </h2>
          <p className="small-text font-body text-[var(--body)]">
            Subscribe To Our Newsletter To Receive The Latest Company News, Product Updates, Industry Insights And
            Upcoming Exhibition Announcements From Ingenious Medical.
          </p>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            setDone(true);
            setEmail("");
          }}
          className="btn-text w-full lg:w-[23.5em] flex items-center gap-2 rounded-full bg-white p-[0.35em] pl-[1.6em] shadow-[0_4px_14px_rgba(0,0,0,0.12)]"
          data-aos="fade-left"
        >
          <label htmlFor="ing-newsletter" className="sr-only">
            Email address
          </label>
          <input
            id="ing-newsletter"
            type="email"
            required
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setDone(false);
            }}
            placeholder={done ? "Thank you for subscribing!" : "Enter Your E-Mail id"}
            className="flex-1 min-w-0 bg-transparent font-body text-[0.9em] text-[var(--heading)] placeholder:text-[#9A9A9A] outline-none"
          />
          <button
            type="submit"
            className="rounded-full bg-[var(--primary)] px-[1.6em] py-[0.5em] font-head font-normal text-white hover:bg-[var(--btn-dark)] transition-colors cursor-pointer"
          >
            Subscribe
          </button>
        </form>
      </div>
    </div>
  );
}

export default function Footer() {
  return (
    <footer id="contact" className="w-full text-white">
      <Newsletter />

      <div className="bg-[var(--footer)] py-12 xl:py-[4.4vw]">
        <div className="custom-container flex flex-col items-center">
          <Link href="#home" aria-label="Ingenious Medical Home" className="inline-flex mb-8 xl:mb-[2.4vw]">
            <img
              src="/medical/ingenious/f-logo.webp"
              alt="Ingenious Medical"
              width={359}
              height={53}
              className="w-auto h-auto max-w-[240px] sm:max-w-full object-contain"
            />
          </Link>

          <nav className="flex flex-wrap justify-center gap-x-8 sm:gap-x-12 xl:gap-x-[3.7vw] gap-y-3 mb-9 xl:mb-[3.4vw]">
            {NAV.map((l, i) => (
              <Link
                key={l.label}
                href={l.href}
                className={`footer-text font-body hover:text-[var(--primary)] transition-colors ${i === 0 ? "font-semibold" : ""}`}
              >
                {l.label}
              </Link>
            ))}
          </nav>

          <ul className="flex items-center gap-5 xl:gap-[2.1vw]">
            {SOCIALS.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  aria-label={s.label}
                  className="flex items-center justify-center w-[52px] h-[52px] xl:w-[3.1vw] xl:h-[3.1vw] rounded-full border-2 border-white hover:bg-[var(--primary)] hover:border-[var(--primary)] transition-colors"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className="w-[50%] h-[50%]">
                    <path d={s.path} />
                  </svg>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="bg-[var(--primary)] py-4 xl:py-[1.1vw]">
        <p className="custom-container text-center footer-text font-body text-white">
          Copyright © 2026 Ingenious Medical. Powered by Prestige Digital Services.
        </p>
      </div>
    </footer>
  );
}
