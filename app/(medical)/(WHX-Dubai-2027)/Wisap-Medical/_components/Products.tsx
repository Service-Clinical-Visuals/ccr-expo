"use client";

import React, { useState, useMemo } from "react";
import Typography from "./Typography";
import { Search, X, Check } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

interface ProductItem {
  id: string;
  category: "Imaging" | "Insufflation" | "Irrigation";
  title: string;
  description: string;
  image: string;
  specs: string[];
}

const products: ProductItem[] = [
  // 1st Category: Imaging (p11, p12, p13, p14)
  {
    id: "imaging-1",
    category: "Imaging",
    title: "Imaging",
    description:
      "Imaging systems (FHD / 4K), as well as endoscopes for high-resolution visualization",
    image: "/medical/Wisap Medical/p11.webp",
    specs: [
      "Full HD & 4K UHD camera platforms (AURALIS & NIRA)",
      "High-luminance LED cold light sources",
      "Precision autoclavable laparoscopes and hysteroscopes",
    ],
  },
  {
    id: "imaging-2",
    category: "Imaging",
    title: "Insufflation",
    description:
      "Hot gas insufflators for various applications, gas boilers, and accessories",
    image: "/medical/Wisap Medical/p12.webp",
    specs: [
      "Heated CO₂ insufflation for reduced fogging and hypothermia prevention",
      "High-flow pressure-controlled delivery",
      "Integrated smoke evacuation & filter compatibility",
    ],
  },
  {
    id: "imaging-3",
    category: "Imaging",
    title: "Irrigation",
    description:
      "Irrigation systems for precise fluid management for various applications",
    image: "/medical/Wisap Medical/p13.webp",
    specs: [
      "Microprocessor-controlled intrauterine & laparoscopic pressure",
      "Real-time fluid deficit monitoring (HYSTERO-PURATOR)",
      "Easy-load sterile tubing sets",
    ],
  },
  {
    id: "imaging-4",
    category: "Imaging",
    title: "Morcellation",
    description:
      "Reusable and hybrid systems for safe morcellation of benign uterine tissue",
    image: "/medical/Wisap Medical/p14.webp",
    specs: [
      "High-torque brushless motor drive",
      "Reusable and hybrid blade configurations",
      "Ergonomic handpiece with variable speed control",
    ],
  },

  // 2nd Category: Insufflation (p21, p22, p23)
  {
    id: "insufflation-1",
    category: "Insufflation",
    title: "Tetraflator",
    description:
      "Warm gas insufflator with a 45 liter flow rate, flue gas extraction and pediatric mode",
    image: "/medical/Wisap Medical/p21.webp",
    specs: [
      "45 liter/min high-flow warm gas insufflation",
      "Integrated flue gas extraction",
      "Dedicated pediatric mode for low-pressure procedures",
    ],
  },
  {
    id: "insufflation-2",
    category: "Insufflation",
    title: "Flow - Therme",
    description:
      "Warm gas supplement module, can be connected to cold gas insufflators",
    image: "/medical/Wisap Medical/p22.webp",
    specs: [
      "Compact warm gas supplement module",
      "Compatible with existing cold gas insufflators",
      "Helps reduce lens fogging and maintain normothermia",
    ],
  },
  {
    id: "insufflation-3",
    category: "Insufflation",
    title: "Heat Flow",
    description:
      "Warm gas insufflator with 50 liter flow rate, flue gas extraction, touch display and footswitch",
    image: "/medical/Wisap Medical/p23.webp",
    specs: [
      "50 liter/min warm gas insufflation flow rate",
      "Intuitive colour touch display with telemetry",
      "Integrated flue gas extraction & footswitch control",
    ],
  },

  // 3rd Category: Irrigation (p31)
  {
    id: "irrigation-1",
    category: "Irrigation",
    title: "FlexiPump",
    description:
      "for laparoscopy to irrigate the abdominal cavity with physiological saline solution",
    image: "/medical/Wisap Medical/p31.webp",
    specs: [
      "Designed for laparoscopic abdominal cavity irrigation",
      "Controlled physiological saline solution delivery",
      "Easy-load sterile tubing sets",
    ],
  },
];

const filterTabs = [
  { label: "Imaging ( 4 )", value: "Imaging" },
  { label: "Insufflation ( 3 )", value: "Insufflation" },
  { label: "Irrigation ( 1 )", value: "Irrigation" },
  { label: "All Systems", value: "All" },
];

/**
 * Products Section (Clinical Portfolio)
 *
 * ARCHITECTURAL REFERENCE:
 * - Centered header constrained to `w-full max-w-full xl:max-w-[70%] mx-auto`.
 * - Filter tabs + search input bar, responsive across mobile, tablet (<=1035px), and desktop (>=1036px).
 * - Swiper carousel: 1 slide on mobile, 2 on tablet (768px-1035px), 3 on laptop (1036px-1279px), 4 on desktop (>=1280px).
 * - Interactive "Inspect Specs" modal and "+ Inquiry" toggle.
 */
const Products = () => {
  const [activeFilter, setActiveFilter] = useState<string>("Imaging");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [inquiryIds, setInquiryIds] = useState<string[]>([]);
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(null);

  const filteredProducts = useMemo(() => {
    return products.filter((item) => {
      const matchesFilter = activeFilter === "All" || item.category === activeFilter;
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.specs.some((s) => s.toLowerCase().includes(q));
      return matchesFilter && matchesSearch;
    });
  }, [activeFilter, searchQuery]);

  const toggleInquiry = (id: string) => {
    setInquiryIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <section
      id="products"
      className="w-full py-16 xl:py-24 min-[2500px]:py-32 min-[3800px]:py-44 bg-white overflow-hidden"
    >
      <div className="custom-container flex flex-col">
        {/* Centered Header */}
        <div
          className="text-center w-full max-w-full xl:max-w-[70%] mx-auto flex flex-col items-center gap-3 min-[2500px]:gap-5"
          data-aos="fade-up"
        >
          <div className="inline-flex items-center gap-2.5 min-[2500px]:gap-4 px-4 py-2 min-[2500px]:px-6 min-[2500px]:py-3 min-[3800px]:px-8 min-[3800px]:py-4 rounded-full bg-[#4CA42F]/10 border border-[#4CA42F]/25">
            <span className="w-2 h-2 min-[2500px]:w-3 min-[2500px]:h-3 min-[3800px]:w-4 min-[3800px]:h-4 rounded-full bg-[#4CA42F] shrink-0" />
            <span className="font-semibold uppercase tracking-[0.3px] text-[#4CA42F]">
              Clinical Portfolio
            </span>
          </div>

          <Typography variant="h2" color="dark" className="leading-[1.42] tracking-[0.005em]">
            Six Core Technologies. One Unified Standard of Surgical Precision and Excellence.
          </Typography>

          <Typography variant="p" color="body" className="leading-[1.5] tracking-[0.005em]">
            Explore WISAP’s modular system architecture for laparoscopy, hysteroscopy, and gynecology. Click any system to inspect technical specifications or add it to your inquiry list.
          </Typography>
        </div>

        {/* Filter & Search Bar */}
        <div
          className="w-full mt-10 sm:mt-12 min-[2500px]:mt-16 flex flex-col min-[1036px]:flex-row items-stretch min-[1036px]:items-center justify-between gap-4"
          data-aos="fade-up"
          data-aos-delay="100"
        >
          {/* Category Tabs */}
          <div className="flex flex-wrap items-center gap-3 min-[2500px]:gap-5">
            {filterTabs.map((tab) => {
              const isActive = activeFilter === tab.value;
              return (
                <button
                  key={tab.value}
                  type="button"
                  onClick={() => setActiveFilter(tab.value)}
                  className={`relative overflow-hidden button px-5 py-2.5 min-[2500px]:px-8 min-[2500px]:py-4 min-[3800px]:px-10 min-[3800px]:py-5 rounded-[10px] min-[2500px]:rounded-[14px] border transition-colors duration-300 cursor-pointer whitespace-nowrap group/btn ${isActive
                    ? "border-[#4CA42F] text-white shadow-sm"
                    : "bg-white border-[#D4D4D4] text-[#555555] hover:border-[#4CA42F] hover:text-white"
                    }`}
                >
                  {isActive ? (
                    <motion.span
                      layoutId="wisap-active-category"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-0 bg-[#4CA42F] z-0"
                    />
                  ) : (
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 bg-[#4CA42F] translate-y-full group-hover/btn:translate-y-0 transition-transform duration-300 ease-out z-0"
                    />
                  )}
                  <span className="relative z-10 button">{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* Search Input */}
          <div className="relative w-full min-[1036px]:w-[280px] xl:w-[300px] min-[2500px]:w-[420px] min-[3800px]:w-[560px]">
            <Search
              className="w-4 h-4 min-[2500px]:w-6 min-[2500px]:h-6 min-[3800px]:w-8 min-[3800px]:h-8 text-[#9FAABA] absolute left-3.5 min-[2500px]:left-5 top-1/2 -translate-y-1/2 pointer-events-none"
              strokeWidth={1.75}
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search systems or specs..."
              className="w-full h-[42px] min-[2500px]:h-[60px] min-[3800px]:h-[80px] pl-10 min-[2500px]:pl-14 min-[3800px]:pl-18 pr-4 bg-white border border-[#C4C4C4] rounded-[12px] min-[2500px]:rounded-[16px] text-sm min-[2500px]:text-xl min-[3800px]:text-2xl text-[#202020] placeholder:text-[#9CA3AF] focus:outline-none focus:border-[#4CA42F] transition-colors"
            />
          </div>
        </div>

        {/* Product Cards Swiper with Smooth Category Transition & Drag */}
        <div className="w-full mt-8 sm:mt-10 min-[2500px]:mt-14" data-aos="fade-up" data-aos-delay="150">
          <AnimatePresence mode="wait">
            {filteredProducts.length === 0 ? (
              <motion.div
                key="empty"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.25, ease: "easeOut" }}
                className="w-full py-12 text-center text-[#64748B] border border-dashed border-[#D4D4D4] rounded-[10px]"
              >
                <Typography variant="p" color="muted">
                  No systems matched your search criteria.
                </Typography>
              </motion.div>
            ) : (
              <motion.div
                key={`${activeFilter}-${searchQuery}`}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
              >
                <Swiper
                  modules={[Pagination, Autoplay]}
                  spaceBetween={24}
                  slidesPerView={1}
                  centerInsufficientSlides={true}
                  grabCursor={true}
                  speed={600}
                  touchRatio={1.2}
                  resistanceRatio={0.65}
                  loop={activeFilter === "All" && filteredProducts.length > 4}
                  autoplay={
                    activeFilter === "All"
                      ? { delay: 3000, disableOnInteraction: false, pauseOnMouseEnter: true }
                      : false
                  }
                  pagination={{ clickable: true }}
                  breakpoints={{
                    481: { slidesPerView: 1.4, spaceBetween: 20 },
                    768: { slidesPerView: 2, spaceBetween: 24 },
                    1036: { slidesPerView: 3, spaceBetween: 24 },
                    1280: { slidesPerView: 4, spaceBetween: 24 },
                  }}
                  className="w-full !pb-12"
                >
                  {filteredProducts.map((product) => {
                    const isAdded = inquiryIds.includes(product.id);
                    return (
                      <SwiperSlide key={product.id} className="!h-auto flex">
                        <div className="w-full bg-white border border-[#D4D4D4] rounded-[10px] min-[2500px]:rounded-[16px] p-4 sm:p-5 min-[2500px]:p-7 min-[3800px]:p-9 flex flex-col justify-between gap-4 hover:shadow-lg transition-shadow duration-300">
                          {/* Image Box */}
                          <div className="w-full aspect-[4/3] bg-white border border-black/20 rounded-[8px] min-[2500px]:rounded-[12px] overflow-hidden flex items-center justify-center p-3 group/img">
                            <img
                              src={product.image}
                              alt={product.title}
                              className="w-full h-full object-contain transition-transform duration-500 ease-out group-hover/img:scale-105"
                            />
                          </div>

                          {/* Title & Description */}
                          <div className="flex flex-col gap-2">
                            <h3 className="text-[1.0625rem] min-[2500px]:text-[1.6rem] min-[3800px]:text-[2.125rem] font-semibold text-[#202020] font-secondary">
                              {product.title}
                            </h3>
                            <Typography variant="p" color="body" className="leading-[1.55] line-clamp-2">
                              {product.description}
                            </Typography>
                          </div>

                          {/* Action Buttons (Hover animation triggers strictly on button hover) */}
                          <div className="flex items-center gap-3 pt-2 mt-auto">
                            <button
                              type="button"
                              onClick={() => setSelectedProduct(product)}
                              className="relative overflow-hidden flex-1 h-[38px] min-[2500px]:h-[54px] min-[3800px]:h-[72px] bg-[#F1F5F9] text-[#1E293B] hover:text-white button rounded-[12px] min-[2500px]:rounded-[16px] transition-colors duration-300 cursor-pointer whitespace-nowrap px-3 group/btn"
                            >
                              <span
                                aria-hidden="true"
                                className="absolute inset-0 bg-[#1E293B] translate-y-full group-hover/btn:translate-y-0 transition-transform duration-300 ease-out z-0"
                              />
                              <span className="relative z-10 button !font-[family-name:var(--font-secondary)]">Inspect Specs</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => toggleInquiry(product.id)}
                              className={`relative overflow-hidden h-[38px] min-[2500px]:h-[54px] min-[3800px]:h-[72px] px-4 min-[2500px]:px-6 rounded-[12px] min-[2500px]:rounded-[16px] button transition-colors duration-300 cursor-pointer whitespace-nowrap inline-flex items-center justify-center gap-1.5 group/btn ${isAdded
                                ? "bg-[#202020] text-white"
                                : "bg-[#4CA42F] text-white"
                                }`}
                            >
                              <span
                                aria-hidden="true"
                                className={`absolute inset-0 translate-y-full group-hover/btn:translate-y-0 transition-transform duration-300 ease-out z-0 ${isAdded ? "bg-[#374151]" : "bg-[#3D8625]"
                                  }`}
                              />
                              <span className="relative z-10 button !font-[family-name:var(--font-secondary)] inline-flex items-center gap-1.5">
                                {isAdded ? (
                                  <>
                                    <Check className="w-3.5 h-3.5 min-[2500px]:w-5 min-[2500px]:h-5" strokeWidth={2.5} />
                                    <span>Added</span>
                                  </>
                                ) : (
                                  <span>+ Inquiry</span>
                                )}
                              </span>
                            </button>
                          </div>
                        </div>
                      </SwiperSlide>
                    );
                  })}
                </Swiper>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Inspect Specs Modal */}
      {selectedProduct && (
        <div
          className="fixed inset-0 z-[100] bg-black/50 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setSelectedProduct(null)}
        >
          <div
            className="bg-white rounded-[16px] max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-[#D4D4D4] relative space-y-5"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedProduct(null)}
              className="absolute top-4 right-4 p-2 text-gray-500 hover:text-[#202020] cursor-pointer"
              aria-label="Close specifications"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="w-full h-48 bg-white border border-gray-200 rounded-[10px] flex items-center justify-center p-4">
              <img
                src={selectedProduct.image}
                alt={selectedProduct.title}
                className="max-w-full max-h-full object-contain"
              />
            </div>

            <div className="space-y-2">
              <Typography variant="h3" color="dark" weight="bold">
                {selectedProduct.title}
              </Typography>
              <Typography variant="p" color="body" className="!text-base">
                {selectedProduct.description}
              </Typography>
            </div>

            <ul className="space-y-2 pt-2 border-t border-gray-200">
              {selectedProduct.specs.map((spec) => (
                <li key={spec} className="flex items-start gap-2.5 !text-sm text-[#404040]">
                  <Check className="w-4 h-4 text-[#4CA42F] shrink-0 mt-0.5" strokeWidth={2.5} />
                  <span>{spec}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}

      <style jsx global>{`
        #products .swiper-pagination-bullet {
          background-color: #d4d4d4 !important;
          opacity: 1 !important;
          width: 10px !important;
          height: 10px !important;
        }
        #products .swiper-pagination-bullet-active {
          background-color: #4ca42f !important;
          width: 24px !important;
          border-radius: 9999px !important;
        }
      `}</style>
    </section>
  );
};

export default Products;
