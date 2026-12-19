"use client";

import React, { useEffect, useState } from "react";
import CardPlayer from "./CardPlayer";
import CarouselDots from "./CarouselDots";
import useCarousel from "./useCarousel";
import { IMG } from "./data";

// YouTube videos: the card shows the thumbnail and plays the video in place on click.
const VIDEOS = [
  { title: "RG Robotic Genius", id: "uo0enlhFr1c" },
  { title: "RG Robotic Genius", id: "NiouZC6255A" },
  { title: "RG enucleation BIPOLEP compressed", id: "lg--YF-WslY" },
  { title: "RG Morcellation after Holmium Laser Enucleation of the Prostate (HoLEP)", id: "_02lzv4cNhk" },
];

function YouTubeIcon({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 44 30" className={className}>
      <rect width="44" height="30" rx="8" fill="#D01A25" />
      <path d="M17.5 9v12l10.5-6z" fill="#fff" />
    </svg>
  );
}

export default function NewsEvents() {
  // Only one video plays at a time; starting another swaps the previous back to its thumbnail.
  const [playing, setPlaying] = useState<string | null>(null);
  // Auto-scroll stops while a video is playing so it never slides out of view.
  const { ref, pages, active, goTo } = useCarousel<HTMLUListElement>({ autoplay: 4000, paused: playing !== null });

  // Stop the video once its card is swiped / scrolled out of the slider, so it
  // doesn't keep playing (with sound) where the visitor can't see it.
  useEffect(() => {
    const track = ref.current;
    const card = playing ? track?.querySelector<HTMLElement>(`[data-video="${playing}"]`) : null;
    if (!track || !card) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) setPlaying(null);
      },
      { root: track, threshold: 0 },
    );
    io.observe(card);
    return () => io.disconnect();
  }, [playing, ref]);

  return (
    <section id="news" className="w-full bg-white py-12 sm:py-16 lg:py-20 xl:py-[6vw]">
      <div className="custom-container">
        <div className="text-center max-w-[54em] mx-auto mb-8 xl:mb-[2.6vw]" data-aos="fade-up">
          <h2 className="section-title font-head font-medium text-[var(--heading)] mb-3 xl:mb-[0.9vw]">
            Discover the Latest <span className="text-[var(--primary)]">News, Events</span> and Innovations
          </h2>
          <p className="section-text text-[var(--body)]">
            Stay updated with RG Medical&apos;s latest news, industry events, product innovations, and company milestones.
            Explore our participation in medical exhibitions, discover new developments, and learn more about our ongoing
            efforts to deliver advanced medical solutions to healthcare professionals worldwide.
          </p>
        </div>

        <ul
          ref={ref}
          aria-label="News and events videos"
          className="no-scrollbar flex gap-4 sm:gap-5 xl:gap-[1.85vw] overflow-x-auto snap-x snap-mandatory -m-2 p-2 scroll-px-2 xl:-m-[0.6vw] xl:p-[0.6vw] xl:scroll-px-[0.6vw]"
        >
          {/* No AOS animation and no overflow-hidden around the player: iOS Safari
              draws an embedded video tiny in the corner when a parent is
              transformed (AOS leaves a transform behind) or clipped with rounded corners. */}
          {VIDEOS.map((v) => (
            <li key={v.id} data-video={v.id} className="snap-start flex-shrink-0 w-[85%] sm:w-[62%] lg:w-[40.4%]">
              <article className="h-full flex flex-col rounded-[10px] xl:rounded-[0.9vw] bg-white shadow-[0_2px_8px_rgba(0,0,0,0.18)]">
                <div
                  className={`relative w-full aspect-video bg-black rounded-t-[10px] xl:rounded-t-[0.9vw] ${
                    playing === v.id ? "" : "overflow-hidden"
                  }`}
                >
                  {playing === v.id ? (
                    <CardPlayer id={v.id} title={v.title} />
                  ) : (
                    <button
                      type="button"
                      onClick={() => setPlaying(v.id)}
                      aria-label={`Play ${v.title}`}
                      className="group absolute inset-0 w-full h-full cursor-pointer"
                    >
                      <img
                        src={`https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`}
                        alt=""
                        className="absolute inset-0 w-full h-full object-cover"
                        loading="lazy"
                        onError={(e) => {
                          e.currentTarget.onerror = null;
                          e.currentTarget.src = `${IMG}/about.webp`;
                        }}
                      />
                      <span className="absolute inset-0 flex items-center justify-center bg-black/0 group-hover:bg-black/15 transition-colors">
                        <span className="flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 xl:w-[3.6vw] xl:h-[3.6vw] xl:min-w-[48px] xl:min-h-[48px] rounded-full bg-white/90 shadow-md transition-transform group-hover:scale-110">
                          <svg aria-hidden viewBox="0 0 24 24" className="w-1/2 h-1/2 ml-[8%]" fill="#D01A25">
                            <path d="M6 3.5v17L20.5 12z" />
                          </svg>
                        </span>
                      </span>
                    </button>
                  )}
                </div>
                <div className="flex-1 flex items-center justify-between gap-3 sm:gap-4 px-4 py-4 sm:px-5 sm:py-5 xl:px-[1.6vw] xl:py-[1.6vw]">
                  <h3
                    title={v.title}
                    className="card-title font-head font-medium text-[var(--heading)] line-clamp-2 min-h-[2.6em] xl:line-clamp-1 xl:min-h-0"
                  >
                    {v.title}
                  </h3>
                  <a
                    href={`https://www.youtube.com/watch?v=${v.id}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Watch ${v.title} on YouTube`}
                    className="flex-shrink-0 p-1 -m-1 transition-transform hover:scale-110"
                  >
                    <YouTubeIcon className="w-10 sm:w-11 h-auto xl:w-[3.6vw] xl:min-w-[40px]" />
                  </a>
                </div>
              </article>
            </li>
          ))}
        </ul>

        <CarouselDots pages={pages} active={active} goTo={goTo} label="News slides" className="mt-6 xl:mt-[2.2vw]" />
      </div>
    </section>
  );
}
