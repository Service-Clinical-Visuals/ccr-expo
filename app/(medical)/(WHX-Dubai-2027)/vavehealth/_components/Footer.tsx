"use client";

import React from "react";
import Link from "next/link";
import Typography from "./Typography";

const footerColumns = [
  {
    heading: "Product",
    links: [
      { name: "Book Demo", href: "#newsletter" },
      { name: "Watch Viral Demo", href: "#complete-solution" },
      { name: "Phased Probe", href: "#wireless-handheld" },
      { name: "Universal Probe", href: "#wireless-handheld" },
    ],
  },
  {
    heading: "Solutions",
    links: [
      { name: "For Clinicians", href: "#empowering" },
      { name: "For Medical Education", href: "#empowering" },
    ],
  },
  {
    heading: "Resources",
    links: [
      { name: "News/Press", href: "#about-vave" },
      { name: "Blogs", href: "#about-vave" },
      { name: "Webinar", href: "#smarter-imaging" },
      { name: "Educational Partners", href: "#empowering" },
    ],
  },
  {
    heading: "Company",
    links: [
      { name: "About Vave", href: "#about-vave" },
      { name: "Careers", href: "#journey" },
      { name: "Partners", href: "#join-movement" },
    ],
  },
  {
    heading: "Support",
    links: [
      { name: "FAQ", href: "#newsletter" },
      { name: "Customer Support", href: "#newsletter" },
      { name: "Contact Us", href: "#newsletter" },
    ],
  },
  {
    heading: "Social Links",
    links: [
      { name: "Linkedin", href: "#" },
      { name: "X.com", href: "#" },
      { name: "Instagram", href: "#" },
      { name: "Youtube", href: "#" },
      { name: "Facebook", href: "#" },
    ],
  },
];

const Footer = () => {
  return (
    <footer className="w-full bg-[#043855] pt-4 overflow-hidden">
      {/* White Rounded Footer Card */}
      <div className="w-full bg-white rounded-[36px] sm:rounded-[48px] lg:rounded-[64px] py-12 sm:py-16 xl:py-20 min-[2500px]:py-28 min-[3800px]:py-36">
        <div className="custom-container">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 sm:gap-10 lg:gap-8 min-[2500px]:gap-14 items-start">
            {footerColumns.map((col) => (
              <div
                key={col.heading}
                className="flex flex-col gap-5 min-[2500px]:gap-8"
              >
                <Typography variant="footer-heading" color="dark">
                  {col.heading}
                </Typography>
                <ul className="flex flex-col gap-3 min-[2500px]:gap-5">
                  {col.links.map((link) => (
                    <li key={link.name}>
                      <Link
                        href={link.href}
                        className="footer-body text-[#555555] hover:text-[#043855] transition-colors"
                      >
                        {link.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Giant VAVEHEALTH Watermark */}
      <div className="w-full max-w-full pt-8 sm:pt-12 pb-2 sm:pb-4 overflow-hidden select-none text-center">
        <div
          className="w-full max-w-full text-center font-medium uppercase leading-[0.8] tracking-[0.01em] text-white/25 text-[15.4vw] whitespace-nowrap"
          style={{ fontFamily: "var(--font-primary)" }}
        >
          VAVEHEALTH
        </div>
      </div>
    </footer>
  );
};

export default Footer;
