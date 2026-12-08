"use client";

import React, { useEffect, useRef, useState } from "react";
import SectionHeader from "./SectionHeader";

const STATS = [
  { label: "Customer Satisfaction Rate", value: 96 },
  { label: "Surgical Success Rate", value: 98 },
  { label: "Product Innovation Index", value: 95 },
  { label: "Client Retention Rate", value: 98 },
];

const FEATURES = [
  {
    icon: "/medical/ingenious/icon2.webp",
    title: "Heritage of Innovation",
    text: "Ingenious Medical has been at the forefront of medical innovation, continuously pushing the boundaries of what's possible in surgical environments.",
  },
  {
    icon: "/medical/ingenious/icon3.webp",
    title: "Comprehensive Product Range",
    text: "With a broad spectrum of products tailored to various medical specialties, Ingenious Medical is a one-stop shop for state-of-the-art medical equipment.",
  },
  {
    icon: "/medical/ingenious/icon4.webp",
    title: "Dedication to Quality",
    text: "Our family-owned business is built on a foundation of rigorous quality control and a dedication to producing only the finest medical tools.",
  },
  {
    icon: "/medical/ingenious/icon5.webp",
    title: "Global Training and Support",
    text: "Understanding that exceptional medical products require exceptional skill, Ingenious Medical offers extensive training and educational resources.",
  },
];

/** Progress bars fill once they scroll into view. */
function StatBars() {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.3 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className="flex flex-col gap-7 xl:gap-[1.8vw]">
      {STATS.map((s, i) => (
        <div key={s.label}>
          <div className="flex items-end justify-between gap-4 mb-[0.5em] small-text font-body font-medium text-[var(--heading)]">
            <span>{s.label}</span>
            <span className="text-[0.95em]">{s.value}%</span>
          </div>
          <div
            role="progressbar"
            aria-label={s.label}
            aria-valuenow={s.value}
            aria-valuemin={0}
            aria-valuemax={100}
            className="w-full h-[14px] xl:h-[0.75vw] min-h-[12px] rounded-full border border-[var(--primary)] p-[2px] xl:p-[0.15vw]"
          >
            <div
              className="h-full rounded-full bg-[var(--primary)] transition-[width] duration-[1400ms] ease-out"
              style={{ width: shown ? `${s.value}%` : "0%", transitionDelay: `${i * 150}ms` }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}

export default function WhyChooseUs() {
  return (
    <section id="why-us" className="w-full bg-white py-16 sm:py-20 xl:py-[4.8vw]">
      <div className="custom-container">
        <SectionHeader
          eyebrow="Why Choose Us?"
          title="Experience The Ingenious Medical Advantage In Every Procedure"
          text="With A Robust Legacy And A Focus On The Future, Ingenious Medical GmbH Is The Trusted Ally For Healthcare Professionals Worldwide. Our Precise Medical Instruments And Innovative AR Technologies Are Designed For Those Who Demand Excellence In Every Operation."
          cta={{ label: "Learn More", href: "#contact" }}
        />

        <div className="grid grid-cols-1 xl:grid-cols-[31.5%_1fr] gap-12 xl:gap-[4vw] 2xl:gap-[7vw] items-center">
          <div className="max-w-[640px] xl:max-w-none" data-aos="fade-right">
            <StatBars />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 xl:gap-x-[4.1vw] gap-y-8 xl:gap-y-[2.3vw]">
            {FEATURES.map((f, i) => (
              <div
                key={f.title}
                className="flex items-start gap-5 xl:gap-[1.1vw] pb-6 xl:pb-[1.7vw] border-b border-[#F3EDE4]"
                data-aos="fade-up"
                data-aos-delay={i * 100}
              >
                <img
                  src={f.icon}
                  alt=""
                  aria-hidden
                  className="w-[80px] h-[80px] xl:w-[5.75vw] xl:h-[5.75vw] flex-shrink-0 object-contain mt-[0.6em]"
                />
                <div>
                  <h3 className="card-title font-head font-semibold text-[var(--heading)] mb-[0.5em]">{f.title}</h3>
                  <p className="small-text font-body text-[var(--body)] leading-[1.65]">{f.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
