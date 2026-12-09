"use client";

import React, { useState } from "react";
import Typography from "./Typography";
import Button from "./Button";
import { CheckCircle2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface PortalTab {
  id: string;
  tabLabel: string;
  heading: string;
  description: string;
  points: string[];
  ctaText: string;
}

const portalTabs: PortalTab[] = [
  {
    id: "hospitals",
    tabLabel: "Hospitals & Clinics",
    heading: "Clinical Support & Info-Center for Hospitals",
    description:
      "Access instructions for use (IFU), validated reprocessing and sterilization protocols, EN ISO 13485:2016 certificates, and direct clinical application support. WISAP ensures partners have essential documentation, technical guidance and reliable resources for safe and effective product use.",
    points: [
      "Registered Info-Center access to essential MDR and ISO certificates, regulatory documentation and quality assurance resources.",
      "Access validated cleaning, disinfection and autoclaving guides for PRO-Line and HYSTERO-PURATOR instruments, ensuring safe and proper reprocessing.",
      "Provides on-site and remote application training for operating room teams, ensuring effective product use and clinical confidence.",
    ],
    ctaText: "Request Clinical Documentation",
  },
  {
    id: "oem",
    tabLabel: "OEM / PLM Solutions",
    heading: "OEM & Private Label Manufacturing (PLM)",
    description:
      "Accelerate your medtech roadmap with WISAP’s proven German engineering, MDR-ready platforms, and end-to-end manufacturing in Brunnthal near Munich. From initial concept and precision development to regulatory compliance, production and global distribution, WISAP delivers integrated expertise and dependable support to bring innovative medical technologies to market with confidence.",
    points: [
      "Custom insufflation, irrigation, and visualization subsystems engineered for precise control and seamless surgical performance.",
      "Comprehensive regulatory documentation managed in compliance with TÜV SÜD notified body requirements and standards.",
      "Scalable German precision manufacturing capabilities, supporting seamless development from initial prototypes to full-scale series production.",
    ],
    ctaText: "Contact OEM / PLM Team",
  },
  {
    id: "rma",
    tabLabel: "Technical Service (RMA)",
    heading: "Fast Technical Service & RMA Process",
    description:
      "Our streamlined RMA workflow ensures efficient diagnostics, transparent repair estimates, and dependable turnaround times, keeping your WISAP devices and surgical instruments performing reliably with minimal operational disruption.",
    points: [
      "Direct RMA ticket initiation with seamless serial-number tracking for efficient service management and repair coordination.",
      "Original German spare parts with precision calibration testing to ensure lasting performance, accuracy, and equipment reliability.",
      "Loaner unit coordination to maintain uninterrupted operating room schedules and minimize downtime during repairs or servicing.",
    ],
    ctaText: "Initiate RMA Request",
  },
  {
    id: "dealers",
    tabLabel: "Dealers & Endusers",
    heading: "Global Distribution & Sales Partnerships",
    description:
      "We build lasting, partnership-driven relationships with specialized medical technology distributors across Europe, MENA, Asia, and the Americas, delivering trusted collaboration, regional expertise, and reliable support to strengthen market presence and expand global healthcare opportunities.",
    points: [
      "Dedicated dealer portal with comprehensive product videos, marketing resources, and an easily accessible digital media library.",
      "Co-exhibiting opportunities at MEDICA, ESGE, and WHX Dubai, strengthening brand visibility and fostering valuable global industry connections.",
      "Comprehensive sales and technical service training to strengthen product knowledge, enhance expertise, and ensure effective customer support.",
    ],
    ctaText: "Apply as Distribution Partner",
  },
];

/**
 * Portals Section (Dedicated Support & Partnerships)
 *
 * ARCHITECTURAL REFERENCE:
 * - Centered header constrained to `w-full max-w-full xl:max-w-[70%] mx-auto`.
 * - Interactive 4-tab portal card (`bg-[#F8F8F8] rounded-[10px]`) with responsive tab wrapping on mobile/tablet
 *   and horizontal tab bar on desktop (`>=1036px`).
 * - Checklist icons scale responsively across breakpoints.
 */
const Portals = () => {
  const [activeTabId, setActiveTabId] = useState<string>("hospitals");
  const activeTab = portalTabs.find((t) => t.id === activeTabId) || portalTabs[0];

  return (
    <section
      id="downloads"
      className="w-full py-16 xl:py-24 min-[2500px]:py-32 min-[3800px]:py-44 bg-white overflow-hidden"
    >
      <div className="custom-container flex flex-col items-center">
        {/* Centered Header */}
        <div
          className="text-center w-full max-w-full xl:max-w-[70%] mx-auto flex flex-col items-center gap-3 min-[2500px]:gap-5"
          data-aos="fade-up"
        >
          <div className="inline-flex items-center gap-2.5 min-[2500px]:gap-4 px-4 py-2 min-[2500px]:px-6 min-[2500px]:py-3 min-[3800px]:px-8 min-[3800px]:py-4 rounded-full bg-[#4CA42F]/10 border border-[#4CA42F]/25">
            <span className="w-2 h-2 min-[2500px]:w-3 min-[2500px]:h-3 min-[3800px]:w-4 min-[3800px]:h-4 rounded-full bg-[#4CA42F] shrink-0" />
            <span className="font-semibold uppercase tracking-[0.3px] text-[#4CA42F]">
              Dedicated Support &amp; Partnerships
            </span>
          </div>

          <Typography variant="h2" color="dark" className="leading-[1.42] tracking-[0.005em]">
            Tailored Digital Portals for Every Partner and Professional Need
          </Typography>

          <Typography variant="p" color="body" className="leading-[1.5] tracking-[0.005em]">
            WISAP offers tailored portals for healthcare professionals, distributors and partners. Access product information and technical resources for seamless communication and reliable support.
          </Typography>
        </div>

        {/* Tabbed Portal Card */}
        <div
          className="w-full mt-10 sm:mt-12 min-[2500px]:mt-16 bg-[#F8F8F8] rounded-[10px] min-[2500px]:rounded-[16px] overflow-hidden"
          data-aos="fade-up"
          data-aos-delay="100"
        >
          {/* Tab Header Bar */}
          <div className="flex flex-wrap min-[1036px]:flex-nowrap items-center border-b border-[#D4D4D4] px-4 sm:px-8 pt-4 sm:pt-6 gap-4 sm:gap-8 min-[2500px]:gap-14 overflow-x-auto">
            {portalTabs.map((tab) => {
              const isActive = tab.id === activeTabId;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTabId(tab.id)}
                  className={`relative pb-4 min-[2500px]:pb-6 text-[0.9375rem] sm:text-[1.0625rem] min-[1036px]:text-[1.1875rem] min-[2500px]:text-[1.75rem] min-[3800px]:text-[2.375rem] font-primary whitespace-nowrap transition-colors cursor-pointer ${
                    isActive
                      ? "text-[#4CA42F] font-semibold"
                      : "text-[#555555] hover:text-[#202020] font-normal"
                  }`}
                >
                  {tab.tabLabel}
                  {isActive && (
                    <motion.span
                      layoutId="wisap-portal-tab-underline"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute left-0 right-0 bottom-0 h-[3px] bg-[#4CA42F]"
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Active Tab Body */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="p-6 sm:p-8 lg:p-10 min-[2500px]:p-14 min-[3800px]:p-20 flex flex-col items-start gap-5 min-[2500px]:gap-8"
            >
              <Typography variant="h2" color="dark" className="leading-[1.33]">
                {activeTab.heading}
              </Typography>

              <Typography
                variant="p"
                color="body"
                className="leading-[1.5] tracking-[0.005em] w-full max-w-full xl:max-w-[92%]"
              >
                {activeTab.description}
              </Typography>

              <ul className="flex flex-col gap-3.5 min-[2500px]:gap-5 min-[3800px]:gap-7 py-2">
                {activeTab.points.map((point) => (
                  <li key={point} className="flex items-start gap-3 min-[2500px]:gap-5">
                    <CheckCircle2
                      className="w-4 h-4 sm:w-5 sm:h-5 min-[2500px]:w-7 min-[2500px]:h-7 min-[3800px]:w-9 min-[3800px]:h-9 text-[#4CA42F] shrink-0 mt-1"
                      strokeWidth={1.75}
                    />
                    <Typography variant="p" color="body" className="leading-[1.4]">
                      {point}
                    </Typography>
                  </li>
                ))}
              </ul>

              <div className="pt-2 min-[2500px]:pt-4">
                <Button text={activeTab.ctaText} variant="outline-primary" href="#contact" />
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default Portals;
