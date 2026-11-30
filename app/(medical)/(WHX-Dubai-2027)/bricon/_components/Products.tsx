"use client";

import React, { useState } from "react";
import Typography from "./Typography";
import Button from "./Button";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

type Category = "Spine" | "Trauma" | "CMF" | "Dental";

interface ProductItem {
  title: string;
  description: string;
  image: string;
}

const categories: Category[] = ["Spine", "Trauma", "CMF", "Dental"];

const productData: Record<Category, ProductItem[]> = {
  Spine: [
    {
      title: "PINA CERVICUS Titan ( Cervical )",
      description:
        "The intervertebral cervical CERVICUS Invadur® cages from PINA® Medizintechnik Vertriebs AG are implants designed...",
      image: "/medical/bricon/p11.webp",
    },
    {
      title: "Shark CP Pro ( Cervical )",
      description:
        "A great leap on basis of the proven SHARK CP® system. Shark CP Pro® has a completely new developed locking mechanism...",
      image: "/medical/bricon/p12.webp",
    },
    {
      title: "SEAHORSE® ( Cervical )",
      description:
        "Cervical laminoplasty is a cervical posterior surgical procedure. Cervical laminoplasty was developed for Asian...",
      image: "/medical/bricon/p13.webp",
    },
    {
      title: "INION S-1™ ( Cervical )",
      description:
        "The Inion S-1™ Biodegradable Anterior Cervical Fusion System consists of plates and screws made of degradable...",
      image: "/medical/bricon/p14.webp",
    },
    {
      title: "SHARK Cage® ( Cervical )",
      description:
        "SHARK CAGE®, the essential part of bricon cervical spine portfolio, used for anterior cervical interbody fusion...",
      image: "/medical/bricon/p15.webp",
    },
  ],
  Trauma: [
    {
      title: "Trauma Locking Plate System",
      description:
        "Precision-engineered anatomical locking plates designed for reliable fracture fixation and optimal clinical outcomes...",
      image: "/medical/bricon/p21.webp",
    },
    {
      title: "Intramedullary Nail System",
      description:
        "Advanced German-engineered trauma fixation solutions providing high mechanical stability for long bone fractures...",
      image: "/medical/bricon/p22.webp",
    },
    {
      title: "Trauma Screw & Fixation Kit",
      description:
        "Comprehensive trauma implant and instrument sets crafted to German quality standards for surgical efficiency...",
      image: "/medical/bricon/p23.webp",
    },
  ],
  CMF: [
    {
      title: "CMF Cranial Fixation System",
      description:
        "Low-profile titanium micro-plates and screws engineered for craniomaxillofacial reconstruction and neurosurgery...",
      image: "/medical/bricon/p31.webp",
    },
    {
      title: "Mandibular Reconstruction Plate",
      description:
        "Anatomically contoured CMF plates designed for reliable stabilisation in maxillofacial trauma and reconstruction...",
      image: "/medical/bricon/p32.webp",
    },
    {
      title: "Midface & Orbital Mesh System",
      description:
        "Precision-milled orbital and midface implants supporting accurate anatomical restoration in complex CMF procedures...",
      image: "/medical/bricon/p33.webp",
    },
    {
      title: "Biodegradable CMF Fixation",
      description:
        "Resorbable polymer plates and screws eliminating the need for secondary implant removal surgeries...",
      image: "/medical/bricon/p34.webp",
    },
  ],
  Dental: [
    {
      title: "Dental Implant & Membrane System",
      description:
        "High-precision dental implantology and regenerative biomaterial solutions manufactured to strict German standards...",
      image: "/medical/bricon/p41.webp",
    },
  ],
};

const Products = () => {
  const [activeCategory, setActiveCategory] = useState<Category>("Spine");
  const activeProducts = productData[activeCategory];

  return (
    <section id="products" className="w-full py-16 xl:py-24 bg-white overflow-hidden">
      <div className="custom-container flex flex-col items-center">
        {/* Section Header: Centered with xl:max-w-[70%] */}
        <div
          className="text-center w-full max-w-full xl:max-w-[70%] mx-auto space-y-3 min-[2500px]:space-y-5 min-[3800px]:space-y-7"
          data-aos="fade-up"
        >
          <Typography variant="h2" color="dark" className="tracking-tight">
            Products Made In Germany
          </Typography>
          <Typography variant="p" color="muted" className="leading-relaxed">
            As a medical device manufacturer, Bricon operates in a dynamic environment with high expectations for quality, efficiency and cost-effectiveness. Its products follow the “Made in Germany” principle, developed, manufactured and inspected according to German engineering standards, with a commitment to perfection in every product.
          </Typography>
        </div>

        {/* Horizontal Divider */}
        <div className="w-full h-px bg-black/24 my-8 min-[2500px]:my-12 min-[3800px]:my-16" />

        {/* Category Filter Tabs */}
        <div
          className="flex flex-wrap items-center justify-center gap-3 sm:gap-5 min-[2500px]:gap-7 min-[3800px]:gap-10"
          data-aos="fade-up"
          data-aos-delay="50"
        >
          {categories.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`px-5 py-1.5 sm:px-6 sm:py-2 min-[2500px]:px-9 min-[2500px]:py-3 min-[3800px]:px-12 min-[3800px]:py-4 rounded-[10px] min-[2500px]:rounded-[14px] min-[3800px]:rounded-[18px] text-sm sm:text-base lg:text-lg min-[2500px]:text-2xl min-[3800px]:text-4xl transition-all duration-300 cursor-pointer ${
                  isActive
                    ? "bg-[#7EBA27] text-white font-medium border border-transparent shadow-sm"
                    : "bg-white text-[#2A2A2A] font-normal border border-black/24 hover:border-[#7EBA27] hover:text-[#7EBA27]"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Products Carousel */}
        <div
          className="w-full mt-10 sm:mt-12 min-[2500px]:mt-16 min-[3800px]:mt-24"
          data-aos="fade-up"
          data-aos-delay="100"
        >
          <Swiper
            key={activeCategory}
            modules={[Pagination, Autoplay]}
            spaceBetween={24}
            slidesPerView={1}
            centerInsufficientSlides={true}
            autoplay={{ delay: 4000, disableOnInteraction: false }}
            pagination={{
              clickable: true,
              renderBullet: (_index, className) => {
                return `<span class="${className} bricon-pill-bullet"></span>`;
              },
            }}
            breakpoints={{
              768: { slidesPerView: 2, spaceBetween: 24 },
              1301: { slidesPerView: 3, spaceBetween: 32 },
            }}
            className="w-full !pb-14 min-[2500px]:!pb-20 min-[3800px]:!pb-28 !overflow-hidden"
          >
            {activeProducts.map((product, idx) => (
              <SwiperSlide key={idx} className="!h-auto flex p-1.5">
                <div className="w-full bg-white rounded-[20px] min-[2500px]:rounded-[30px] min-[3800px]:rounded-[40px] p-5 sm:p-6 min-[2500px]:p-9 min-[3800px]:p-12 border border-white/25 shadow-[0_3px_8px_rgba(0,0,0,0.24)] hover:shadow-xl transition-all duration-300 flex flex-col justify-between text-left group">
                  {/* Product Image Box */}
                  <div className="w-full aspect-[16/10] rounded-[15px] min-[2500px]:rounded-[22px] min-[3800px]:rounded-[30px] border border-black/24 bg-white flex items-center justify-center p-4 sm:p-6 overflow-hidden mb-5 min-[2500px]:mb-8 min-[3800px]:mb-10 cursor-pointer">
                    <img
                      src={product.image}
                      alt={product.title}
                      className="max-w-full max-h-full object-contain transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  </div>

                  {/* Product Info */}
                  <div className="flex flex-col gap-2 min-[2500px]:gap-3.5 min-[3800px]:gap-5 flex-1">
                    <Typography variant="h3" color="dark" className="capitalize">
                      {product.title}
                    </Typography>
                    <Typography
                      variant="p"
                      color="muted"
                      className="leading-relaxed line-clamp-2 mb-3 min-[2500px]:mb-5 min-[3800px]:mb-7"
                    >
                      {product.description}
                    </Typography>
                    <div className="mt-auto">
                      <Button text="Read More" href="#contact" />
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>

      <style jsx global>{`
        .bricon-pill-bullet {
          width: 9px !important;
          height: 9px !important;
          border-radius: 36px !important;
          background-color: #d9d9d9 !important;
          opacity: 1 !important;
          display: inline-block;
          margin: 0 4px !important;
          transition: all 0.3s ease;
          border: none !important;
        }
        .swiper-pagination-bullet-active.bricon-pill-bullet {
          width: 64px !important;
          background-color: #85bd33 !important;
        }
        @media (min-width: 2500px) {
          .bricon-pill-bullet {
            width: 14px !important;
            height: 14px !important;
            margin: 0 6px !important;
          }
          .swiper-pagination-bullet-active.bricon-pill-bullet {
            width: 96px !important;
          }
        }
        @media (min-width: 3800px) {
          .bricon-pill-bullet {
            width: 18px !important;
            height: 18px !important;
            margin: 0 8px !important;
          }
          .swiper-pagination-bullet-active.bricon-pill-bullet {
            width: 128px !important;
          }
        }
        .swiper-pagination-bullets {
          bottom: 0px !important;
        }
      `}</style>
    </section>
  );
};

export default Products;
