"use client";

import React, { useState } from "react";
import Link from "next/link";
import Typography from "./Typography";
import { Layers, FileCheck2, Wrench, GraduationCap, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const stages = [
  {
    id: "rd",
    title: "Design, R&D & Industrialization",
    shortDesc: "Hardware-software architecture, PCBs, & manufacturing.",
    eyebrow: "END-TO-END MEDTECH ENGINEERING",
    fullDesc:
      "Strong technological expertise and close medical collaboration enable INBENTUS to guide medical devices from initial concept through development, full-scale manufacturing and successful commercial launch. By combining engineering innovation with clinical insights, the company delivers reliable, high-quality solutions that meet healthcare requirements and support long-term product success.",
    bullets: [
      "Mechanical ventilation system engineering",
      "Embedded systems & medical-grade PCB design",
      "Device firmware, software integration & usability verification",
    ],
    icon: Layers,
  },
  {
    id: "regulatory",
    title: "Regulatory Affairs & Quality",
    detailTitle: "Regulatory Affairs & Quality Systems",
    shortDesc: "ISO 13485, ISO 14971 risk management, MDR & FDA pathways.",
    eyebrow: "COMPLIANCE BY DESIGN",
    fullDesc:
      "Built-in compliance architecture aligned with European and international medical device standards ensures patient safety, supports regulatory requirements, and simplifies hospital adoption. Designed to meet evolving industry guidelines, it helps streamline certification processes, strengthen product reliability, and facilitate the integration of innovative medical technologies into healthcare environments.",
    bullets: [
      "Quality Management System (ISO 13485)",
      "Medical Device Risk Management (ISO 14971)",
      "MDR & FDA regulatory reporting and post-market surveillance",
    ],
    icon: FileCheck2,
  },
  {
    id: "warranty",
    title: "Warranty & After-Sales Service",
    detailTitle: "After-Sales & Global Support",
    shortDesc: "Rapid maintenance network, consumables, no specialist lock-in.",
    eyebrow: "WARRANTY & MAINTENANCE",
    fullDesc:
      "Designed for ease of maintenance without specialist dependencies, supported by regional service coordination and widely compatible ventilator consumables. This approach simplifies servicing, reduces downtime, and ensures reliable equipment performance across healthcare environments.",
    bullets: [
      "Comprehensive warranty coverage & rapid response",
      "Modular architecture for fast part replacement",
      "Compatible with standard, generic hospital consumables",
    ],
    icon: Wrench,
  },
  {
    id: "academy",
    title: "Inbentus Academy",
    detailTitle: "Inbentus Academy",
    shortDesc:
      "Clinical ventilation training & universal medical knowledge sharing.",
    eyebrow: "UNIVERSAL KNOWLEDGE",
    fullDesc:
      "Our commitment to accessible care goes beyond equipment, providing clinicians, biomedical engineers, and hospital teams with practical ventilation training. These programs help strengthen technical knowledge, improve clinical confidence, and support the safe, effective use of ventilation technology across healthcare environments.",
    bullets: [
      "Hands-on mechanical ventilation & mode workshops",
      "Clinical protocols for Adult, Pediatric, & Neonatal care",
      "Collaborative programs with universities and hospitals",
    ],
    icon: GraduationCap,
  },
];

const Innovation = () => {
  const [activeId, setActiveId] = useState("rd");
  const [direction, setDirection] = useState(1);

  const handleStageSelect = (id: string) => {
    if (id === activeId) return;
    const prevIdx = stages.findIndex((s) => s.id === activeId);
    const nextIdx = stages.findIndex((s) => s.id === id);
    setDirection(nextIdx >= prevIdx ? 1 : -1);
    setActiveId(id);
  };

  const activeStage = stages.find((s) => s.id === activeId) || stages[0];

  return (
    <section
      id="innovation"
      className="w-full py-16 xl:py-24 min-[2500px]:py-32 min-[3800px]:py-40 bg-white overflow-hidden"
    >
      <div className="custom-container flex flex-col gap-10 sm:gap-12 min-[2500px]:gap-16">
        {/* Centered Header (xl:max-w-[70%]) */}
        <div
          className="text-center w-full max-w-full xl:max-w-[70%] mx-auto space-y-3"
          data-aos="fade-up"
        >
          <Typography variant="eyebrow" color="primary" className="block">
            END-TO-END MEDICAL INNOVATION
          </Typography>
          <Typography variant="h2" color="dark">
            Engineering Advanced Healthcare Solutions at Every Stage Worldwide.
          </Typography>
          <Typography variant="p" color="muted">
            INBENTUS supports healthcare institutions and med-tech partners
            throughout product development, regulatory compliance and clinical
            training. Its expertise ensures reliable implementation, seamless
            integration and high standards of quality, safety and performance.
          </Typography>
        </div>

        {/* Two-Column Interactive Split */}
        <div
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 min-[2500px]:gap-12 items-center"
          data-aos="fade-up"
          data-aos-delay="100"
        >
          {/* Left: 4 Selectable Stage Cards */}
          <div className="lg:col-span-5 flex flex-col gap-4 min-[2500px]:gap-6">
            {stages.map((stage) => {
              const Icon = stage.icon;
              const isSelected = stage.id === activeId;
              return (
                <button
                  key={stage.id}
                  type="button"
                  onClick={() => handleStageSelect(stage.id)}
                  style={
                    !isSelected
                      ? ({ "--btn-hover-bg": "#F7FAFC" } as React.CSSProperties)
                      : undefined
                  }
                  className={`relative z-10 w-full text-left rounded-[10px] min-[2500px]:rounded-[16px] p-5 min-[2500px]:p-8 transition-colors duration-300 flex items-start gap-4 min-[2500px]:gap-6 cursor-pointer ${
                    isSelected
                      ? "text-white"
                      : "btn-sweep bg-white border border-[#E2E8F0] hover:border-[#688DA6]/60 text-[#202020]"
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="innovationActiveStagePill"
                      transition={{ type: "spring", stiffness: 320, damping: 30 }}
                      className="absolute inset-0 bg-[#000642] border-2 border-[#688DA6] rounded-[10px] min-[2500px]:rounded-[16px] -z-10 shadow-md"
                    />
                  )}
                  <div
                    className={`w-10 h-10 min-[2500px]:w-14 min-[2500px]:h-14 min-[3800px]:w-18 min-[3800px]:h-18 rounded-[12px] flex items-center justify-center shrink-0 ${
                      isSelected
                        ? "bg-[#688DA6] text-white"
                        : "bg-[#F1F5F9] text-[#334155]"
                    }`}
                  >
                    <Icon
                      className="w-5 h-5 min-[2500px]:w-7 min-[2500px]:h-7 min-[3800px]:w-9 min-[3800px]:h-9"
                      strokeWidth={1.75}
                    />
                  </div>

                  <div className="space-y-1">
                    <h3
                      className={`font-primary font-bold text-lg sm:text-xl min-[2500px]:text-3xl min-[3800px]:text-4xl leading-snug ${
                        isSelected ? "text-white" : "text-[#202020]"
                      }`}
                    >
                      {stage.title}
                    </h3>
                    <p
                      className={`text-sm sm:text-base min-[2500px]:text-2xl min-[3800px]:text-3xl leading-relaxed ${
                        isSelected ? "text-white/90" : "text-[#404040]"
                      }`}
                    >
                      {stage.shortDesc}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right: Active Stage Detail Card with smooth drag-like slide */}
          <div className="lg:col-span-7 bg-[#F7FAFC] shadow-[0_3px_8px_rgba(0,0,0,0.24)] rounded-[10px] min-[2500px]:rounded-[16px] p-6 sm:p-8 min-[2500px]:p-12 min-[3800px]:p-16 overflow-hidden">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={activeStage.id}
                custom={direction}
                initial={{ opacity: 0, x: direction * 48 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: direction * -48 }}
                transition={{ type: "spring", stiffness: 260, damping: 28 }}
                className="h-full flex flex-col justify-between gap-6"
              >
                <div className="space-y-4 min-[2500px]:space-y-6">
                  <div className="space-y-2">
                    <Typography variant="eyebrow" color="primary" className="block">
                      {activeStage.eyebrow}
                    </Typography>
                    <Typography variant="h3" color="dark">
                      {"detailTitle" in activeStage && activeStage.detailTitle
                        ? activeStage.detailTitle
                        : activeStage.title}
                    </Typography>
                  </div>

                  <Typography variant="p" color="muted">
                    {activeStage.fullDesc}
                  </Typography>

                  <div className="flex flex-col gap-3 min-[2500px]:gap-4 pt-2">
                    {activeStage.bullets.map((bullet) => (
                      <div
                        key={bullet}
                        className="bg-white border border-[#E2E8F0]/70 rounded-[12px] px-4 py-3 min-[2500px]:px-6 min-[2500px]:py-4 flex items-center gap-3 min-[2500px]:gap-4"
                      >
                        <span className="w-2 h-2 min-[2500px]:w-3 min-[2500px]:h-3 min-[3800px]:w-4 min-[3800px]:h-4 rounded-full bg-[#688DA6] shrink-0" />
                        <span className="text-[#1E293B] text-sm sm:text-base min-[2500px]:text-2xl min-[3800px]:text-3xl">
                          {bullet}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-[#E2E8F0] flex flex-wrap items-center justify-between gap-4">
                  <span className="font-primary text-[#64748B] text-sm sm:text-base min-[2500px]:text-2xl min-[3800px]:text-3xl uppercase tracking-wide">
                    ISO 13485 · MURCIA, SPAIN
                  </span>

                  <Link
                    href="#contact"
                    style={{ "--btn-hover-bg": "#688DA6" } as React.CSSProperties}
                    className="btn-sweep inline-flex items-center gap-2 text-[#688DA6] hover:text-white px-3.5 py-2 rounded-[8px] font-semibold text-sm min-[2500px]:text-xl min-[3800px]:text-2xl cursor-pointer"
                  >
                    <span>Speak with a specialist</span>
                    <ArrowRight className="w-4 h-4 min-[2500px]:w-6 min-[2500px]:h-6 min-[3800px]:w-8 min-[3800px]:h-8 shrink-0" />
                  </Link>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Innovation;
