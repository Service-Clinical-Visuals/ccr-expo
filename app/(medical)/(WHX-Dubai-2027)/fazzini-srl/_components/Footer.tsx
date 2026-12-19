"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Phone, MapPin } from "lucide-react";
import Typography from "./Typography";

const productLinks = [
  { name: "Hospital & medical equipment", href: "#products" },
  { name: "Office furniture", href: "#products" },
  { name: "Electro-medical equipments", href: "#products" },
  { name: "Professional medical devices", href: "#products" },
];

const quickLinks = [
  { name: "Home", href: "#home" },
  { name: "About Us", href: "#about" },
  { name: "Products", href: "#products" },
  { name: "Quality", href: "#quality" },
];

const legalLinks = [
  { name: "Privacy Policy", href: "#" },
  { name: "Our Cookie Policy", href: "#" },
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
      {/* 1. Newsletter Strip */}
      <div className="w-full bg-[#B2C5C2] py-8 sm:py-10 min-[2500px]:py-14 min-[3800px]:py-20">
        <div className="custom-container">
          <div className="flex flex-col desk:flex-row desk:items-center justify-between gap-6 desk:gap-10">
            <div className="w-full desk:max-w-[58%] space-y-2.5 min-[2500px]:space-y-4">
              <Typography variant="h2" color="black" className="!font-semibold leading-tight">
                Stay Updated with the Latest in Healthcare
              </Typography>
              <Typography variant="p" color="dark" className="leading-[1.65]">
                Subscribe To Our Newsletter And Stay Informed About The Latest Medical Equipment, Product Innovations, Company Updates And Industry Developments. Receive Valuable Insights And News Directly In Your Inbox.
              </Typography>
            </div>

            <form
              onSubmit={handleSubscribe}
              className="w-full max-w-[540px] desk:w-[435px] min-[2500px]:w-[620px] min-[3800px]:w-[820px] shrink-0"
            >
              <div className="bg-white rounded-[10px] min-[2500px]:rounded-[14px] p-1.5 min-[2500px]:p-2.5 flex items-center gap-2 shadow-xs">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (subscribed) setSubscribed(false);
                  }}
                  placeholder={subscribed ? "Subscribed!" : "Enter Your E-Mail id"}
                  aria-label="Email address"
                  className="min-w-0 flex-1 bg-transparent px-3 sm:px-4 py-2 min-[2500px]:py-3 text-[#111111] placeholder:text-[#333333]/40 focus:outline-none text-sm sm:text-base min-[2500px]:text-xl min-[3800px]:text-2xl"
                />
                <button
                  type="submit"
                  className="button btn-sweep bg-[#177564] text-white px-4 sm:px-7 py-2 sm:py-2.5 min-[2500px]:px-9 min-[2500px]:py-3.5 min-[3800px]:px-12 min-[3800px]:py-5 rounded-[5px] min-[2500px]:rounded-[8px] shrink-0 cursor-pointer"
                >
                  Subscribe
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>

      {/* 2. Main Footer */}
      <div className="w-full bg-[#177564] text-white py-8 sm:py-10 min-[2500px]:py-14 min-[3800px]:py-20">
        <div className="custom-container">
          <div className="grid grid-cols-2 md:grid-cols-4 desk:grid-cols-12 gap-x-6 gap-y-8 sm:gap-8 desk:gap-10 min-[2500px]:gap-14 items-start">
            {/* Col 1: Logo & About */}
            <div className="col-span-2 md:col-span-4 desk:col-span-4 flex flex-col gap-4 sm:gap-5 min-[2500px]:gap-7">
              <Link href="#home" className="inline-block w-fit" aria-label="Fazzini SRL Home">
                <img
                  src="/medical/Fazzini SRL/footer_logo.webp"
                  alt="Fazzini SRL Footer Logo"
                  className="h-9 sm:h-11 desk:h-[52px] min-[2500px]:h-20 min-[3800px]:h-28 w-auto object-contain"
                />
              </Link>
              <Typography
                variant="footer-body"
                color="white"
                className="text-white/95 leading-[1.65] max-w-full desk:max-w-md min-[2500px]:max-w-xl"
              >
                With More Than 25 Years Of Experience, Fazzini SRL Has Become The International Leading Supplier Of Hospital Furniture And Medical Equipment, Producing And Distributing All Over The World More Than 3.000 Medical And Electro-Medical Devices.
              </Typography>
            </div>

            {/* Col 2: Products */}
            <div className="col-span-1 md:col-span-1 desk:col-span-3 flex flex-col gap-2.5 sm:gap-3 min-[2500px]:gap-5">
              <Typography variant="footer-heading" color="white">
                Products
              </Typography>
              <ul className="flex flex-col gap-2 sm:gap-2.5 min-[2500px]:gap-4">
                {productLinks.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="footer-body text-white/90 hover:text-white transition-colors"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link
                    href="#products"
                    className="footer-body text-white font-semibold underline underline-offset-4 hover:text-white/85 transition-colors"
                  >
                    See More
                  </Link>
                </li>
              </ul>
            </div>

            {/* Col 3: Quick Links */}
            <div className="col-span-1 md:col-span-1 desk:col-span-2 flex flex-col gap-2.5 sm:gap-3 min-[2500px]:gap-5">
              <Typography variant="footer-heading" color="white">
                Quick Links
              </Typography>
              <ul className="flex flex-col gap-2 sm:gap-2.5 min-[2500px]:gap-4">
                {quickLinks.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="footer-body text-white/90 hover:text-white transition-colors"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link
                    href="#about"
                    className="footer-body text-white font-bold underline underline-offset-4 hover:text-white/85 transition-colors"
                  >
                    See More
                  </Link>
                </li>
              </ul>
            </div>

            {/* Col 4: Legal */}
            <div className="col-span-2 sm:col-span-1 md:col-span-1 desk:col-span-1 flex flex-col gap-2.5 sm:gap-3 min-[2500px]:gap-5">
              <Typography variant="footer-heading" color="white">
                Legal
              </Typography>
              <ul className="flex flex-col gap-2 sm:gap-2.5 min-[2500px]:gap-4">
                {legalLinks.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="footer-body text-white/90 hover:text-white transition-colors whitespace-nowrap"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Col 5: Contact Us */}
            <div className="col-span-2 sm:col-span-1 md:col-span-1 desk:col-span-2 flex flex-col gap-2.5 sm:gap-3 min-[2500px]:gap-5">
              <Typography variant="footer-heading" color="white">
                Contact Us
              </Typography>
              <div className="flex flex-col gap-3 sm:gap-3.5 min-[2500px]:gap-5">
                <a
                  href="tel:+39022651521"
                  className="flex items-center gap-2.5 min-[2500px]:gap-4 text-white/95 hover:text-white transition-colors"
                >
                  <Phone className="w-4 h-4 min-[2500px]:w-7 min-[2500px]:h-7 min-[3800px]:w-10 min-[3800px]:h-10 shrink-0 text-white" />
                  <Typography variant="footer-body" color="white">
                    +39 02.2651521
                  </Typography>
                </a>

                <div className="flex items-start gap-2.5 min-[2500px]:gap-4 text-white/95">
                  <MapPin className="w-5 h-5 min-[2500px]:w-7 min-[2500px]:h-7 min-[3800px]:w-10 min-[3800px]:h-10 shrink-0 text-white mt-0.5" />
                  <Typography variant="footer-body" color="white" className="leading-relaxed">
                    S.S.Padana Superiore, 317 20055 Vimodrone (MI) ITALY
                  </Typography>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 3. Certified Company & Social Strip */}
      <div className="w-full bg-[#003229] text-white py-3.5 sm:py-4 min-[2500px]:py-6 min-[3800px]:py-9">
        <div className="custom-container">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-5 sm:gap-6">
            {/* Left: Certified Company & CFAO Healthcare */}
            <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-4 sm:gap-8 desk:gap-10 min-[2500px]:gap-14">
              <div className="flex items-center gap-3 sm:gap-4 min-[2500px]:gap-6">
                <Typography variant="footer-heading" color="white" className="whitespace-nowrap">
                  Certified Company:
                </Typography>
                <img
                  src="/medical/Fazzini SRL/c1.webp"
                  alt="Certified Company ISO Badges"
                  className="h-11 sm:h-14 desk:h-[74px] min-[2500px]:h-24 min-[3800px]:h-32 w-auto object-contain"
                />
              </div>

              <div className="flex items-center gap-3 sm:gap-4 min-[2500px]:gap-6">
                <Typography variant="footer-heading" color="white" className="whitespace-nowrap">
                  CFAO Healthcare:
                </Typography>
                <img
                  src="/medical/Fazzini SRL/c2.webp"
                  alt="CFAO Healthcare"
                  className="h-9 sm:h-12 desk:h-[56px] min-[2500px]:h-20 min-[3800px]:h-28 w-auto object-contain"
                />
              </div>
            </div>

            {/* Right: Social Media */}
            <div className="flex flex-row md:flex-col items-center md:items-end justify-between md:justify-center gap-3 min-[2500px]:gap-4 pt-2 md:pt-0 border-t border-white/10 md:border-t-0">
              <Typography variant="footer-heading" color="white" className="!text-[#DBDBDB]">
                Social Media
              </Typography>
              <div className="flex items-center gap-3 min-[2500px]:gap-5">
                <a
                  href="#"
                  aria-label="Fazzini SRL on LinkedIn"
                  className="w-7 h-7 min-[2500px]:w-11 min-[2500px]:h-11 min-[3800px]:w-14 min-[3800px]:h-14 rounded-[4px] bg-white text-[#003229] flex items-center justify-center hover:bg-gray-200 transition-colors"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="w-4 h-4 min-[2500px]:w-6 min-[2500px]:h-6 min-[3800px]:w-8 min-[3800px]:h-8"
                  >
                    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                  </svg>
                </a>
                <a
                  href="#"
                  aria-label="Fazzini SRL on Facebook"
                  className="w-7 h-7 min-[2500px]:w-11 min-[2500px]:h-11 min-[3800px]:w-14 min-[3800px]:h-14 rounded-full bg-white text-[#003229] flex items-center justify-center hover:bg-gray-200 transition-colors"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="w-4 h-4 min-[2500px]:w-6 min-[2500px]:h-6 min-[3800px]:w-8 min-[3800px]:h-8"
                  >
                    <path d="M12 2.04c-5.5 0-10 4.49-10 10.02 0 5 3.66 9.15 8.44 9.9v-7H7.9v-2.9h2.54V9.85c0-2.51 1.49-3.89 3.78-3.89 1.09 0 2.23.19 2.23.19v2.47h-1.26c-1.24 0-1.63.77-1.63 1.56v1.88h2.78l-.45 2.9h-2.33v7a10 10 0 0 0 8.44-9.9c0-5.53-4.5-10.02-10-10.02z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 4. Copyright Bar */}
      <div className="w-full bg-black text-white py-3 sm:py-4 min-[2500px]:py-5 min-[3800px]:py-8 text-center">
        <div className="custom-container">
          <Typography variant="footer-body" color="white">
            © Copyright Fazzini Srl
          </Typography>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
