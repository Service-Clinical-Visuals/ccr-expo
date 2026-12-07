"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Eyebrow from "./Eyebrow";

const NEWS = [
  {
    title: "The Occupational Therapy Show 2026",
    text: "What an incredible couple of days we had at the Occupational Therapy Show, the UK's leading healthcare event for Occupational Therapists.",
    image: "/medical/gbuk/news1.webp",
    href: "#",
  },
  {
    title: "GBUK was delighted to present a workshop at the Optimised Handling Conference",
    text: "The event, co-ordinated by York City Council, attracted over 60 attendees from health and social care, fellow provider services and occupational therapy students.",
    image: "/medical/gbuk/news2.webp",
    href: "#",
  },
  {
    title: "GBUK Appointed to Northern Ireland Surgical Dressings Framework",
    text: "GBUK is pleased to announce its appointment to the Surgical Dressings Framework in Northern Ireland, commencing in November 2026 for a four-year period.",
    image: "/medical/gbuk/news3.webp",
    href: "#",
  },
];

export default function News() {
  return (
    <section id="news" className="w-full bg-white py-16 sm:py-20 xl:py-[5vw]">
      <div className="custom-container">
        <div className="text-center max-w-[1100px] min-[1921px]:max-w-[60%] mx-auto mb-10 xl:mb-[2.4vw]" data-aos="fade-up">
          <Eyebrow className="mb-4 xl:mb-5">Latest News &amp; Updates</Eyebrow>
          <h2 className="section-title font-head font-semibold text-[var(--heading)] mb-3 xl:mb-4">
            Discover the Latest Developments Shaping the Future of Healthcare
          </h2>
          <p className="section-text font-body text-[var(--body)]">
            Stay informed with the latest announcements, industry insights and company developments from GBUK Group.
            Explore product innovations, clinical events, strategic partnerships and milestones that reflect the
            company&apos;s continued commitment to advancing patient care.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 xl:gap-[1.9vw]">
          {NEWS.map((n, i) => (
            <article
              key={n.image}
              className={`group flex flex-col ${
                i === 2 ? "sm:col-span-2 sm:max-w-[calc(50%-1rem)] sm:mx-auto lg:col-span-1 lg:max-w-none lg:mx-0" : ""
              }`}
              data-aos="fade-up"
              data-aos-delay={i * 100}
            >
              <div className="w-full aspect-[516/350] rounded-[8px] overflow-hidden mb-5 xl:mb-6">
                <img
                  src={n.image}
                  alt={n.title}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>
              <h3 className="card-title font-head font-semibold text-[var(--heading)] mb-3 xl:mb-4 line-clamp-1" title={n.title}>
                {n.title}
              </h3>
              <p className="card-text font-body text-[var(--body)] mb-5 xl:mb-6 flex-1">{n.text}</p>
              <Link
                href={n.href}
                className="btn-text self-start inline-flex items-center gap-[0.5em] font-body text-[var(--heading)] hover:text-[var(--primary)] transition-colors"
              >
                <span className="underline underline-offset-[0.25em]">Read More</span>
                <ArrowRight className="w-[0.9em] h-[0.9em] transition-transform group-hover:translate-x-1" />
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
