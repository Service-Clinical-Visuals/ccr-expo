"use client";

import React from "react";
import Link from "next/link";
import Button from "./Button";
import Eyebrow from "./Eyebrow";

const NEWS = [
  {
    title: "Visit Us On The Arab Health 2025",
    date: "16. January 2025",
    text: "At This Year's Arab Health From January 27th To 30th, 2025, GETEMED Will Present Its Latest Developments, Products And Services In The Field Of Telemonitoring And Holter ECG Together With Its Partners At The Thuringia Joint Stand.",
    image: "/medical/getemed/news1.webp",
    href: "#",
  },
  {
    title: "World Heart Day",
    date: "29. September 2024",
    text: "Today Sept. 29, 2024, On World Heart Day, We Would Like To Emphasise The Importance Of A Healthy Heart And Thank Everyone Who Is Committed To This Important Issue. Together We Can Make A Difference!",
    image: "/medical/getemed/news2.webp",
    href: "#",
  },
  {
    title: "Experience AI In The Long-Term ECG At The DGK Annual Meeting",
    date: "19. March 2024",
    text: "The 90th Annual Meeting Of The German Society Of Cardiology – Cardiovascular Research Will Take Place From April 3 To 6, 2024 At The Congress Center Rosengarten In Mannheim!",
    image: "/medical/getemed/news33.webp",
    href: "#",
  },
];

export default function News() {
  return (
    <section id="news" className="w-full bg-white py-16 sm:py-20 xl:py-[4vw]">
      <div className="custom-container">
        <div className="text-center mx-auto mb-10 xl:mb-[2.7vw]" data-aos="fade-up">
          <Eyebrow className="mb-3 xl:mb-4">Latest News &amp; Updates</Eyebrow>
          <h2 className="section-title font-head font-semibold text-[var(--heading)] mb-3 xl:mb-5">
            Stay Informed. Discover What&apos;s Happening At GETEMED.
          </h2>
          <p className="section-text font-body text-[var(--body)] max-w-[60em] mx-auto">
            Explore The Latest News, Company Announcements And Industry Developments From GETEMED. From Innovative
            Medical Technologies &amp; Product Launches To Research Collaborations And Industry Events, Discover The
            Updates Shaping The Future Of Healthcare.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 xl:gap-[1.9vw]">
          {NEWS.map((n, i) => (
            <article
              key={n.image}
              className={`group flex flex-col rounded-[8px] border border-[var(--border)] bg-white p-[3%] transition-[border-color,box-shadow] duration-300 hover:border-[var(--primary)] hover:shadow-[0_10px_30px_-12px_rgba(0,121,163,0.35)] ${
                i === 2 ? "sm:col-span-2 sm:max-w-[calc(50%-1rem)] sm:mx-auto lg:col-span-1 lg:max-w-none lg:mx-0" : ""
              }`}
              data-aos="fade-up"
              data-aos-delay={i * 100}
            >
              <div className="w-full aspect-[486/300] rounded-[8px] overflow-hidden mb-[1.6em] card-text">
                <img
                  src={n.image}
                  alt={n.title}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>
              <h3 className="card-title font-head font-semibold text-[var(--primary)] line-clamp-1" title={n.title}>
                {n.title}
              </h3>
              <p className="card-sub font-body text-[var(--heading)] mt-[0.2em] mb-[1.3em]">{n.date}</p>
              <p className="card-text font-body text-[var(--body)] flex-1 mb-[2em]">{n.text}</p>
              <Link
                href={n.href}
                className="btn-text self-start ml-[2em] mb-[0.6em] font-head font-semibold text-[var(--heading)] hover:text-[var(--primary)] hover:underline underline-offset-[0.3em] decoration-[1.5px] transition-colors"
              >
                Read More
              </Link>
            </article>
          ))}
        </div>

        <div className="flex justify-center mt-10 xl:mt-[2.1vw]" data-aos="fade-up">
          <Button href="#news">Read All</Button>
        </div>
      </div>
    </section>
  );
}
