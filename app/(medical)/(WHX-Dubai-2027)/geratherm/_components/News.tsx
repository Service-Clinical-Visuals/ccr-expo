"use client";

import React from "react";
import Link from "next/link";
import { CircleArrowRight } from "lucide-react";
import Eyebrow from "./Eyebrow";

interface NewsItem {
  date: string;
  title: string;
  text?: string;
  image: string;
  href: string;
}

const FEATURED: NewsItem = {
  date: "09/07/2026",
  title: "Geratherm® basal: New edition of our trusted thermometer for cycle monitoring",
  text: "Our highly precise analog basal thermometer is being replaced in stores by a fully redesigned version. Completely free of chips, batteries, or cloud connectivity, Geratherm Medical GERMANY GmbH provides a durable solution that perfectly aligns with a changing market......",
  image: "/medical/geratherm/news1.webp",
  href: "#",
};

const SIDE: NewsItem[] = [
  {
    date: "01/14/2026",
    title: "Geratherm to sponsor biathlete Marlene Fichtner in the 2025/2026 season",
    image: "/medical/geratherm/news2.webp",
    href: "#",
  },
  {
    date: "01/14/2026",
    title: "Geratherm Medical AG acquires 27.5% stake in oooxygen Health GmbH",
    image: "/medical/geratherm/news3.webp",
    href: "#",
  },
];

// Square-cornered white cards with a soft all-round shadow
const cardCls =
  "group card-text relative flex flex-col sm:flex-row bg-white overflow-hidden shadow-[0_1px_7px_rgba(0,0,0,0.18)] transition-shadow duration-300 hover:shadow-[0_14px_36px_-12px_rgba(6,104,179,0.4)]";

const imgCls =
  "absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105";

/** Outlined circle arrow pinned to the card's bottom-right corner */
function ReadMore({ href, title, className = "" }: { href: string; title: string; className?: string }) {
  return (
    <Link
      href={href}
      aria-label={`Read more: ${title}`}
      className={`absolute text-[var(--primary)] hover:text-[var(--primary-hover)] transition-colors ${className}`}
    >
      <CircleArrowRight
        className="w-[2em] h-[2em] transition-transform duration-300 group-hover:translate-x-1"
        strokeWidth={1.4}
      />
    </Link>
  );
}

export default function News() {
  return (
    <section id="news" className="w-full bg-white pt-16 pb-16 sm:pt-20 sm:pb-20 xl:pt-[5.5vw] xl:pb-[5.8vw]">
      <div className="custom-container">
        <div className="text-center max-w-[60em] mx-auto mb-10 xl:mb-[2.1vw]" data-aos="fade-up">
          <Eyebrow className="mb-3 xl:mb-[0.9vw]">Latest News &amp; Updates</Eyebrow>
          <h2 className="section-title font-head font-semibold text-[var(--heading)] mb-3 xl:mb-[1.4vw]">
            What&apos;s Happening at Geratherm?
          </h2>
          <p className="section-text !leading-[1.5] font-body text-[var(--body)]">
            Stay informed about our latest company developments, product innovations, industry activities and important
            milestones as we continue to advance medical technology.
          </p>
        </div>

        {/* Both columns share the row height: the featured card sets it, the two side cards split it */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 xl:gap-[2.1vw] items-stretch">
          {/* Featured */}
          {/* Between 1024–1279px the half-width column is too narrow for side-by-side, so image goes on top */}
          <article className={`${cardCls} lg:max-xl:flex-col`} data-aos="fade-right">
            <div className="relative sm:w-[49.9%] aspect-[4/3] sm:aspect-auto lg:max-xl:w-full lg:max-xl:aspect-[16/9] flex-shrink-0 overflow-hidden">
              <img src={FEATURED.image} alt={FEATURED.title} className={imgCls} />
            </div>
            <div className="flex flex-col flex-1 pl-[1.4em] pr-[1.95em] pt-[1.6em] pb-[2.8em]">
              <time className="self-end font-body text-[var(--heading)] mb-[1.5em]">{FEATURED.date}</time>
              <h3 className="news-title font-head font-medium text-[var(--heading)] mb-[0.95em]">{FEATURED.title}</h3>
              <p className="font-body text-[var(--body)]">{FEATURED.text}</p>
            </div>
            <ReadMore href={FEATURED.href} title={FEATURED.title} className="right-[2.05em] bottom-[1.05em]" />
          </article>

          {/* Side list */}
          <div className="flex flex-col gap-8 xl:gap-[1.6vw]">
            {SIDE.map((n, i) => (
              <article
                key={n.image}
                className={`${cardCls} flex-1`}
                data-aos="fade-left"
                data-aos-delay={100 + i * 100}
              >
                <div className="relative sm:w-[35.4%] aspect-[4/3] sm:aspect-auto flex-shrink-0 overflow-hidden">
                  <img src={n.image} alt={n.title} className={imgCls} />
                </div>
                <div className="flex flex-col flex-1 pl-[1.55em] pr-[1.9em] pt-[1.4em] pb-[3.6em]">
                  <time className="self-end font-body text-[var(--heading)] mb-[0.8em]">{n.date}</time>
                  <h3 className="news-title font-head font-medium text-[var(--heading)] max-w-[15.6em]">{n.title}</h3>
                </div>
                <ReadMore href={n.href} title={n.title} className="right-[1.9em] bottom-[1.2em]" />
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
