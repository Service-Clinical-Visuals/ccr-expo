"use client";

import React, { useState } from "react";
import Link from "next/link";
import Typography from "./Typography";
import { ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

type TabKey = "versatile" | "viatore" | "compare";

const productDetails = {
  versatile: {
    image: "/medical/INBENTUS%20Medical/s1.webp",
    alt: "VERSATILE Series ICU Ventilator",
    title: "VERSATILE Series - Adult | Pediatric | Neonatal",
    subtitle: "High-performance ICU ventilator independent of wall compressed air.",
    description:
      "Developed to deliver comprehensive and adaptable respiratory support throughout the patient's hospital journey, accommodating diverse clinical needs from neonatal care to bariatric adult ventilation. Combining advanced technology with versatile ventilation capabilities, it supports reliable patient care across different stages of treatment.",
    specs: [
      "Adult | Pediatric | Neonatal",
      "Invasive & Non-Invasive (NIV)",
      "11 Ventilation Modes",
      "5-Hour Hot-Swappable Battery",
      "Integrated Pneumatic Nebulizer",
      "External Capnography & Leak Comp.",
      "Generic Ventilator Consumables",
      "High-Res Screen & Alarm Manager",
    ],
    cta: "Request VERSATILE Series Technical Dossier",
  },
  viatore: {
    image: "/medical/INBENTUS%20Medical/s2.webp",
    alt: "VIATORE Transport Ventilator",
    title: "VIATORE Series - Adult | Pediatric | Neonatal",
    subtitle:
      "Compact, rugged transport ventilator with full ICU functionalities.",
    description:
      "Engineered for use in ambulances, helicopters, airplanes, and civil or military evacuation environments, providing reliable respiratory support during critical patient transfers. Designed to bridge emergency pre-hospital care with intensive care units (ICUs), it ensures continuity of ventilation support throughout transportation and treatment. Its adaptable technology supports healthcare professionals in demanding emergency situations, helping deliver consistent patient care across diverse medical environments.",
    specs: [
      "Adult | Pediatric | Neonatal",
      "Ambulance, Heli & Air Transport",
      "Wall-Air Independent Turbine",
      "Hot-Swappable Battery Backup",
      "Invasive & Non-Invasive Modes",
      "Compact & Ruggedized Chassis",
      "Easy Maintenance, No Lock-in",
      "Generic Consumables Compatible",
    ],
    cta: "Request VIATORE Series Technical Dossier",
  },
};

const comparisonRows = [
  {
    capability: "Primary Setting",
    versatile: "Hospital ICU & Step-Down",
    viatore: "Ambulance, Air, Civil & Military Transport",
  },
  {
    capability: "Patient Range",
    versatile: "Adult, Pediatric, Neonatal",
    viatore: "Adult, Pediatric, Neonatal",
  },
  {
    capability: "Air Supply",
    versatile: "High-Performance Turbine (Wall-Air Free)",
    viatore: "High-Performance Turbine (Wall-Air Free)",
  },
  {
    capability: "Power Autonomy",
    versatile: "5h Hot-Swappable Batteries",
    viatore: "Hot-Swappable Rechargeable Batteries",
  },
  {
    capability: "Ventilation",
    versatile: "11 Modes Invasive & Non-Invasive",
    viatore: "ICU Grade Invasive & Non-Invasive",
  },
  {
    capability: "Consumables",
    versatile: "Generic / Universal Circuits",
    viatore: "Generic / Universal Circuits",
  },
];

const tabOrder: TabKey[] = ["versatile", "viatore", "compare"];

const Solutions = () => {
  const [activeTab, setActiveTab] = useState<TabKey>("versatile");
  const [direction, setDirection] = useState(1);

  const handleTabChange = (nextTab: TabKey) => {
    if (nextTab === activeTab) return;
    const prevIdx = tabOrder.indexOf(activeTab);
    const nextIdx = tabOrder.indexOf(nextTab);
    setDirection(nextIdx >= prevIdx ? 1 : -1);
    setActiveTab(nextTab);
  };

  const current =
    activeTab === "viatore" ? productDetails.viatore : productDetails.versatile;

  return (
    <section
      id="solutions"
      className="w-full py-16 xl:py-24 min-[2500px]:py-32 min-[3800px]:py-40 bg-white overflow-hidden"
    >
      <div className="custom-container flex flex-col gap-10 sm:gap-12 min-[2500px]:gap-16">
        {/* Top Row: Heading + Tab Switcher */}
        <div
          className="flex flex-col lg:flex-row lg:items-center justify-between gap-6"
          data-aos="fade-up"
        >
          <div className="space-y-2">
            <Typography variant="eyebrow" color="primary" className="block">
              INNOVATIVE VENTILATION SOLUTIONS
            </Typography>
            <Typography variant="h2" color="dark">
              Precision Technology for Better Respiratory Care.
            </Typography>
          </div>

          {/* Product Switcher Tabs with sliding pill */}
          <div className="bg-[#F4F4F4] border border-white/10 rounded-[16px] p-1.5 sm:p-2 inline-flex flex-wrap items-center justify-center gap-1 self-center">
            {(
              [
                { key: "versatile", label: "VERSATILE (ICU)" },
                { key: "viatore", label: "VIATORE (Transport)" },
                { key: "compare", label: "Compare" },
              ] as { key: TabKey; label: string }[]
            ).map((tab) => {
              const isActive = activeTab === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => handleTabChange(tab.key)}
                  className={`relative z-10 px-4 py-2 min-[2500px]:px-6 min-[2500px]:py-3 min-[3800px]:px-8 min-[3800px]:py-4 rounded-[12px] text-sm sm:text-base min-[2500px]:text-2xl min-[3800px]:text-3xl transition-colors duration-300 cursor-pointer ${
                    isActive
                      ? "text-white font-semibold"
                      : "text-[#404040] hover:text-[#000642] font-medium"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="solutionsActiveTabPill"
                      transition={{ type: "spring", stiffness: 320, damping: 30 }}
                      className="absolute inset-0 bg-[#688DA6] rounded-[12px] -z-10 shadow-xs"
                    />
                  )}
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Content Area with smooth drag-like slide transition */}
        <AnimatePresence mode="wait" custom={direction}>
          {activeTab === "compare" ? (
            <motion.div
              key="compare"
              custom={direction}
              initial={{ opacity: 0, x: direction * 48 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: direction * -48 }}
              transition={{ type: "spring", stiffness: 260, damping: 28 }}
              className="flex flex-col gap-6"
            >
              <Typography variant="h3" color="dark">
                Platform Comparison: VERSATILE vs. VIATORE
              </Typography>

              <div className="w-full overflow-x-auto">
                <table className="w-full min-w-[640px] border-collapse text-left">
                  <thead>
                    <tr className="border-b border-[#E2E8F0]">
                      <th className="py-4 pr-6 font-primary font-medium text-sm sm:text-base min-[2500px]:text-2xl min-[3800px]:text-3xl text-[#64748B]">
                        Capability
                      </th>
                      <th className="py-4 px-6 font-primary font-medium text-sm sm:text-base min-[2500px]:text-2xl min-[3800px]:text-3xl text-[#64748B]">
                        VERSATILE (ICU)
                      </th>
                      <th className="py-4 pl-6 font-primary font-medium text-sm sm:text-base min-[2500px]:text-2xl min-[3800px]:text-3xl text-[#64748B]">
                        VIATORE (Transport)
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {comparisonRows.map((row) => (
                      <tr
                        key={row.capability}
                        className="border-b border-[#E2E8F0]/80 hover:bg-[#F7FAFC]/70 transition-colors"
                      >
                        <td className="py-4 pr-6 font-medium text-sm sm:text-base min-[2500px]:text-2xl min-[3800px]:text-3xl text-[#202020]">
                          {row.capability}
                        </td>
                        <td className="py-4 px-6 text-sm sm:text-base min-[2500px]:text-2xl min-[3800px]:text-3xl text-[#404040]">
                          {row.versatile}
                        </td>
                        <td className="py-4 pl-6 text-sm sm:text-base min-[2500px]:text-2xl min-[3800px]:text-3xl text-[#404040]">
                          {row.viatore}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key={activeTab}
              custom={direction}
              initial={{ opacity: 0, x: direction * 48 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: direction * -48 }}
              transition={{ type: "spring", stiffness: 260, damping: 28 }}
              className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10 items-center"
            >
              {/* Left: Product Image */}
              <div className="w-full aspect-[4/3] rounded-[10px] border border-[#71717A] bg-white overflow-hidden flex items-center justify-center p-4 sm:p-6 group">
                <img
                  src={current.image}
                  alt={current.alt}
                  className="w-full h-full object-contain transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>

              {/* Right: Product Details */}
              <div className="flex flex-col gap-5 min-[2500px]:gap-7">
                <div className="space-y-2">
                  <Typography variant="h3" color="dark">
                    {current.title}
                  </Typography>
                  <p className="text-[#202020] font-medium text-base sm:text-lg min-[2500px]:text-2xl min-[3800px]:text-3xl">
                    {current.subtitle}
                  </p>
                </div>

                <Typography variant="p" color="muted">
                  {current.description}
                </Typography>

                {/* 2-Column Spec List */}
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4 min-[2500px]:gap-y-6 py-2">
                  {current.specs.map((spec) => (
                    <li
                      key={spec}
                      className="flex items-center gap-3 text-[#404040] text-base min-[2500px]:text-2xl min-[3800px]:text-3xl"
                    >
                      <span className="w-2 h-2 min-[2500px]:w-3 min-[2500px]:h-3 min-[3800px]:w-4 min-[3800px]:h-4 rounded-full bg-[#688DA6] shrink-0" />
                      <span>{spec}</span>
                    </li>
                  ))}
                </ul>

                <div className="pt-2">
                  <Link
                    href="#contact"
                    style={{ "--btn-hover-bg": "#000642" } as React.CSSProperties}
                    className="btn-sweep inline-flex items-center gap-2.5 min-[2500px]:gap-4 min-[3800px]:gap-5 bg-[#F7FAFC] text-[#061018] hover:text-white px-5 py-3 min-[2500px]:px-8 min-[2500px]:py-4 min-[3800px]:px-10 min-[3800px]:py-5 rounded-[12px] font-semibold text-sm min-[2500px]:text-xl min-[3800px]:text-2xl cursor-pointer"
                  >
                    <span>{current.cta}</span>
                    <ArrowRight className="w-4 h-4 min-[2500px]:w-6 min-[2500px]:h-6 min-[3800px]:w-8 min-[3800px]:h-8 shrink-0" />
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default Solutions;
