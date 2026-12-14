"use client";

import React, { useState } from "react";
import Link from "next/link";
import { FaPhone, FaLocationDot, FaEnvelope, FaLinkedin, FaInstagram, FaFacebook } from "react-icons/fa6";
import Typography from "./Typography";
import Button from "./Button";

const quickLinks = [
  { name: "Home", href: "#home" },
  { name: "About Us", href: "#about" },
  { name: "Products", href: "#products" },
  { name: "Production", href: "#production" },
  { name: "See More", href: "#exhibitions", highlight: true },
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
    <footer id="contact" className="w-full bg-white overflow-hidden">
      {/* Curved Arch Transition into Footer Background (#CBD0DA) */}
      <div className="w-full overflow-hidden leading-none bg-white -mb-px">
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
          className="w-full h-16 sm:h-24 md:h-28 lg:h-36 uw:h-48 fk:h-64 block"
        >
          <path
            d="M0 120Q720 0 1440 120H0Z"
            fill="#CBD0DA"
          />
        </svg>
      </div>

      {/* Main Footer Content */}
      <div className="w-full bg-[#CBD0DA] pt-6 sm:pt-8 pb-8 sm:pb-10 uw:pt-12 uw:pb-14 fk:pt-16 fk:pb-20">
        <div className="custom-container flex flex-col gap-10 sm:gap-12 uw:gap-16 fk:gap-24">
          {/* 5-Column Responsive Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 xl:gap-10 uw:gap-14 fk:gap-20 items-start">
            {/* Col 1: Logo & Description (vertically centered relative to right columns on >=1036px) */}
            <div className="sm:col-span-2 lg:col-span-3 lg:self-center flex flex-col gap-5 sm:gap-6 uw:gap-8 fk:gap-10">
              <Link
                href="#home"
                className="inline-block w-fit overflow-visible"
                aria-label="MedCare Solutions Home"
              >
                <img
                  src="/medical/MedCare/logo.webp"
                  alt="MedCare Solutions Logo"
                  className="h-24 sm:h-28 lg:h-32 twok:h-40 uw:h-48 fk:h-64 w-auto object-contain transform scale-125 sm:scale-130 lg:scale-135 twok:scale-140 uw:scale-145 fk:scale-150 origin-left transition-transform"
                />
              </Link>
              <Typography
                variant="footer-body"
                color="dark"
                className="leading-[1.65] pt-2 lg:pt-3 uw:pt-5 fk:pt-8"
              >
                MedCare Solutions GmbH develops and manufactures high-quality
                orthopaedic implants and surgical instruments, delivering
                innovative solutions for orthopaedics and traumatology.
              </Typography>
            </div>

            {/* Col 2: Quick Links */}
            <div className="lg:col-span-2 flex flex-col gap-3.5 uw:gap-5 fk:gap-7">
              <Typography variant="footer-heading" color="black">
                Quick Links
              </Typography>
              <ul className="flex flex-col gap-2.5 uw:gap-4 fk:gap-5">
                {quickLinks.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className={`footer-body text-[#111111] hover:text-[#2B3A67] transition-colors ${link.highlight ? "font-bold underline underline-offset-4" : ""
                        }`}
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Col 3: Contact Us */}
            <div className="lg:col-span-3 flex flex-col gap-3.5 uw:gap-5 fk:gap-7">
              <Typography variant="footer-heading" color="black">
                Contact Us
              </Typography>
              <div className="flex flex-col gap-3 uw:gap-4 fk:gap-6">
                <a
                  href="tel:+4974658689800"
                  className="flex items-center gap-3 uw:gap-4 fk:gap-6 hover:text-[#2B3A67] transition-colors group"
                >
                  <FaPhone className="w-4 h-4 sm:w-5 sm:h-5 uw:w-7 uw:h-7 fk:w-10 fk:h-10 shrink-0 text-[#111111] group-hover:text-[#2B3A67]" />
                  <Typography
                    variant="footer-body"
                    color="dark"
                    className="group-hover:text-[#2B3A67]"
                  >
                    +49 7465 868980-0
                  </Typography>
                </a>

                <div className="flex items-start gap-3 uw:gap-4 fk:gap-6">
                  <FaLocationDot className="w-4 h-4 sm:w-5 sm:h-5 uw:w-7 uw:h-7 fk:w-10 fk:h-10 shrink-0 text-[#111111] mt-1" />
                  <Typography variant="footer-body" color="dark" className="leading-snug">
                    In der Burg 2, 78576 Emmingen-Liptingen
                  </Typography>
                </div>

                <a
                  href="mailto:info@medcare-solutions.de"
                  className="flex items-center gap-3 uw:gap-4 fk:gap-6 hover:text-[#2B3A67] transition-colors group"
                >
                  <FaEnvelope className="w-4 h-4 sm:w-5 sm:h-5 uw:w-7 uw:h-7 fk:w-10 fk:h-10 shrink-0 text-[#111111] group-hover:text-[#2B3A67]" />
                  <Typography
                    variant="footer-body"
                    color="dark"
                    className="break-all sm:break-normal group-hover:text-[#2B3A67]"
                  >
                    info@medcare-solutions.de
                  </Typography>
                </a>
              </div>
            </div>

            {/* Col 4: Socials */}
            <div className="lg:col-span-1 flex flex-col gap-3.5 uw:gap-5 fk:gap-7">
              <Typography variant="footer-heading" color="black">
                Socials
              </Typography>
              <div className="flex items-center gap-5 uw:gap-7 fk:gap-10">
                <a
                  href="#"
                  aria-label="LinkedIn"
                  className="text-[#111111] hover:text-[#2B3A67] transition-colors"
                >
                  <FaLinkedin className="w-6 h-6 sm:w-7 sm:h-7 uw:w-10 uw:h-10 fk:w-14 fk:h-14" />
                </a>
                <a
                  href="#"
                  aria-label="Instagram"
                  className="text-[#111111] hover:text-[#2B3A67] transition-colors"
                >
                  <FaInstagram className="w-6 h-6 sm:w-7 sm:h-7 uw:w-10 uw:h-10 fk:w-14 fk:h-14" />
                </a>
                <a
                  href="#"
                  aria-label="Facebook"
                  className="text-[#111111] hover:text-[#2B3A67] transition-colors"
                >
                  <FaFacebook className="w-6 h-6 sm:w-7 sm:h-7 uw:w-10 uw:h-10 fk:w-14 fk:h-14" />
                </a>
              </div>
            </div>

            {/* Col 5: Newsletter */}
            <div className="sm:col-span-2 lg:col-span-3 flex flex-col lg:items-end gap-3.5 uw:gap-5 fk:gap-7">
              <Typography
                variant="footer-heading"
                color="black"
                className="lg:text-right"
              >
                Subscribe to Newsletter :
              </Typography>
              <Typography
                variant="footer-body"
                color="dark"
                className="lg:text-right leading-[1.5]"
              >
                Stay informed with the latest product launches, industry news,
                technical updates, and innovations
              </Typography>

              <form
                onSubmit={handleSubscribe}
                className="w-full bg-white rounded-[16px] uw:rounded-[22px] p-1.5 sm:p-2 uw:p-3 flex items-center justify-between gap-2 shadow-xs"
              >
                <input
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (subscribed) setSubscribed(false);
                  }}
                  placeholder={
                    subscribed ? "Subscribed!" : "Enter Your E-Mail id"
                  }
                  aria-label="Enter Your E-Mail id"
                  className="w-full min-w-0 bg-transparent px-3 py-1.5 uw:px-5 uw:py-2.5 font-[family-name:var(--font-secondary)] text-sm sm:text-base uw:text-xl fk:text-2xl text-[#111111] placeholder:text-[#333333]/40 focus:outline-none"
                />
                <Button text="Subscribe" type="submit" className="shrink-0" />
              </form>
            </div>
          </div>

          {/* Bottom Copyright & Legal Bar */}
          <div className="w-full pt-6 sm:pt-8 uw:pt-12 fk:pt-16 border-t border-[#111111]/60 flex flex-col sm:flex-row items-center justify-between gap-4">
            <Typography variant="footer-body" color="dark">
              @ 2026 Copyright bereitgestellt durch MC Media GbR
            </Typography>
            <div className="flex items-center gap-6 sm:gap-10 uw:gap-14">
              <Link
                href="#"
                className="footer-body text-[#111111] hover:text-[#2B3A67] transition-colors"
              >
                Privacy Policy
              </Link>
              <Link
                href="#"
                className="footer-body text-[#111111] hover:text-[#2B3A67] transition-colors"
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
