"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  BookOpen,
  FileText,
  ShieldCheck,
  Download,
} from "lucide-react";
import Typography from "./Typography";

const PdfIcon = ({ className = "" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M20 2H8c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm0 14H8V4h12v12zM4 6H2v14c0 1.1.9 2 2 2h14v-2H4V6zm12 6V9c0-.55-.45-1-1-1h-2v5h2c.55 0 1-.45 1-1zm-2-2.5h1v2h-1v-2zM12 9c0-.55-.45-1-1-1H9v5h1.5v-1.5H11c.55 0 1-.45 1-1V9zm-1.5 1.5h-.5V9.5h.5v1zm7.5-1h-2v3.5h1v-1h1v-1h-1v-.5h1V9.5z" />
  </svg>
);

type Category =
  | "All"
  | "Product Brochures"
  | "User Manuals"
  | "Technical Documents"
  | "Certificates";

const categories: Category[] = [
  "All",
  "Product Brochures",
  "User Manuals",
  "Technical Documents",
  "Certificates",
];

const documents = [
  {
    title: "JETNOVA V Series — Product Brochure",
    category: "Product Brochures" as const,
    meta: "PDF · Product Brochures",
    Icon: PdfIcon,
    iconColor: "text-[#A00013]",
  },
  {
    title: "Cube 30 ATV & eva — User Documentation",
    category: "User Manuals" as const,
    meta: "PDF · User Manuals",
    Icon: BookOpen,
    iconColor: "text-[#00527F]",
  },
  {
    title: "JETNOVA E Series — Technical Information",
    category: "Technical Documents" as const,
    meta: "PDF · Technical Documents",
    Icon: FileText,
    iconColor: "text-[#00527F]",
  },
  {
    title: "EN ISO 13485 & MDR Quality Certificates",
    category: "Certificates" as const,
    meta: "PDF · Certificates",
    Icon: ShieldCheck,
    iconColor: "text-[#0E7C66]",
  },
];

const ResourceCentre = () => {
  const [selectedCategory, setSelectedCategory] = useState<Category>("All");

  const filteredDocs =
    selectedCategory === "All"
      ? documents
      : documents.filter((doc) => doc.category === selectedCategory);

  return (
    <section
      id="downloads"
      className="w-full py-16 xl:py-24 min-[2500px]:py-32 min-[3800px]:py-44 bg-white overflow-hidden"
    >
      <div className="custom-container flex flex-col gap-10 sm:gap-12 min-[2500px]:gap-16">
        {/* Centered Header */}
        <div
          className="text-center w-full max-w-full xl:max-w-[70%] mx-auto space-y-3 min-[2500px]:space-y-5"
          data-aos="fade-up"
        >
          <div className="flex items-center justify-center gap-2.5 min-[2500px]:gap-4 min-[3800px]:gap-5">
            <span className="w-2.5 h-2.5 min-[2500px]:w-4 min-[2500px]:h-4 min-[3800px]:w-5 min-[3800px]:h-5 rounded-full bg-[#D82528] shrink-0" />
            <Typography variant="eyebrow" color="dark">
              RESOURCE CENTRE
            </Typography>
          </div>
          <Typography variant="h2" color="dark" className="leading-snug">
            Everything You Need, All in One Place.
          </Typography>
          <Typography
            variant="p"
            color="secondary"
            className="leading-relaxed text-[#111111]"
          >
            The JETNOVA V Series combines advanced ventilation technology,
            intelligent OSA/CSA detection and versatile therapy modes to support
            diverse respiratory care needs. Its intuitive touchscreen, integrated
            monitoring and advanced connectivity deliver a flexible,
            user-friendly experience for modern respiratory therapy.
          </Typography>
        </div>

        {/* Sidebar Filters + Document List */}
        <div
          className="flex flex-col lg:flex-row gap-6 lg:gap-8 min-[2500px]:gap-12 items-stretch lg:items-center w-full"
          data-aos="fade-up"
          data-aos-delay="100"
        >
          {/* Left Filter Sidebar */}
          <div className="w-full lg:w-[25%] bg-[#F4F4F4] p-6 sm:p-8 min-[2500px]:p-10 min-[3800px]:p-14 flex flex-col gap-3 min-[2500px]:gap-5 shrink-0">
            {categories.map((cat) => {
              const isActive = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`relative w-full py-2 px-4 min-[2500px]:py-3 min-[2500px]:px-6 min-[3800px]:py-4 min-[3800px]:px-8 text-center transition-colors duration-300 cursor-pointer overflow-hidden group/cat ${
                    isActive
                      ? "text-white border border-transparent"
                      : "bg-white border border-[#C3C7CD] text-[#111111] hover:border-[#A00013] hover:text-white"
                  }`}
                >
                  {isActive ? (
                    <motion.div
                      layoutId="activeResourceCategory"
                      transition={{ type: "spring", stiffness: 360, damping: 32 }}
                      className="absolute inset-0 bg-[#A00013] z-0"
                    />
                  ) : (
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 bg-[#A00013] -translate-x-full group-hover/cat:translate-x-0 transition-transform duration-300 ease-out pointer-events-none z-0"
                    />
                  )}
                  <Typography
                    variant="p"
                    color="none"
                    weight="semibold"
                    className="relative z-10 text-inherit"
                  >
                    {cat}
                  </Typography>
                </button>
              );
            })}
          </div>

          {/* Right Document Cards */}
          <div className="w-full lg:w-[75%] flex flex-col gap-4 min-[2500px]:gap-6">
            <AnimatePresence mode="popLayout">
              {filteredDocs.map(({ title, meta, Icon, iconColor }) => (
                <motion.div
                  key={title}
                  layout
                  initial={{ opacity: 0, x: 24 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -24 }}
                  transition={{ duration: 0.28, ease: "easeOut" }}
                  className="w-full bg-white border border-[#C3C7CD] p-5 sm:p-6 min-[2500px]:p-8 min-[3800px]:p-12 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="flex items-start gap-4 min-[2500px]:gap-6">
                    <Icon
                      className={`w-7 h-7 min-[2500px]:w-10 min-[2500px]:h-10 min-[3800px]:w-14 min-[3800px]:h-14 shrink-0 mt-0.5 ${iconColor}`}
                      strokeWidth={1.75}
                    />
                    <div className="space-y-1">
                      <Typography variant="h4" color="dark" className="leading-snug">
                        {title}
                      </Typography>
                      <p className="text-sm sm:text-base min-[2500px]:text-2xl min-[3800px]:text-3xl font-medium text-[#43474D]">
                        {meta}
                      </p>
                    </div>
                  </div>

                  <a
                    href="#downloads"
                    className="relative overflow-hidden group/dl inline-flex items-center justify-center gap-2 min-[2500px]:gap-3.5 min-[3800px]:gap-5 bg-[#EBEEF5] text-[#111111] hover:text-white font-semibold text-sm min-[2500px]:text-xl min-[3800px]:text-2xl px-5 py-2 min-[2500px]:px-8 min-[2500px]:py-3 min-[3800px]:px-10 min-[3800px]:py-4 transition-colors duration-300 shrink-0 self-start sm:self-center cursor-pointer"
                  >
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 bg-[#D82528] -translate-x-full group-hover/dl:translate-x-0 transition-transform duration-300 ease-out pointer-events-none"
                    />
                    <Download className="relative z-10 w-[18px] h-[18px] min-[2500px]:w-6 min-[2500px]:h-6 min-[3800px]:w-8 min-[3800px]:h-8 shrink-0" />
                    <span className="relative z-10">Download Document</span>
                  </a>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ResourceCentre;
