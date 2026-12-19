"use client";

import { useCallback, useEffect, useRef, useState } from "react";

interface CarouselOptions {
  /** Auto-advance interval in ms; omit or 0 to disable auto-scroll. */
  autoplay?: number;
  /** Extra pause condition from the caller (e.g. a video is playing). */
  paused?: boolean;
}

/**
 * Scroll-snap carousel state for a horizontal track whose direct children are
 * the slides. `pages` = number of distinct start positions (slides that can
 * sit flush left), `active` = the one currently in view.
 *
 * Auto-scroll advances one slide per interval and loops back to the start. It
 * pauses while the track is hovered, focused or touched, while it's off
 * screen, while the tab is hidden, and for users who prefer reduced motion.
 */
export default function useCarousel<T extends HTMLElement>({ autoplay = 0, paused = false }: CarouselOptions = {}) {
  const ref = useRef<T>(null);
  const [pages, setPages] = useState(1);
  const [active, setActive] = useState(0);
  const [interacting, setInteracting] = useState(false);
  const [inView, setInView] = useState(false);

  const step = useCallback(() => {
    const track = ref.current;
    const [first, second] = Array.from(track?.children ?? []) as HTMLElement[];
    if (!first) return 0;
    return second ? second.offsetLeft - first.offsetLeft : first.offsetWidth;
  }, []);

  const measure = useCallback(() => {
    const track = ref.current;
    const s = step();
    if (!track || !s) return;
    const maxScroll = track.scrollWidth - track.clientWidth;
    setPages(maxScroll > 1 ? Math.ceil(maxScroll / s - 0.05) + 1 : 1);
    setActive(Math.round(track.scrollLeft / s));
  }, [step]);

  useEffect(() => {
    const track = ref.current;
    if (!track) return;
    measure();
    track.addEventListener("scroll", measure, { passive: true });
    const ro = new ResizeObserver(measure);
    ro.observe(track);
    return () => {
      track.removeEventListener("scroll", measure);
      ro.disconnect();
    };
  }, [measure]);

  const goTo = useCallback(
    (i: number) => ref.current?.scrollTo({ left: i * step(), behavior: "smooth" }),
    [step],
  );

  // Track hover / focus / touch and visibility so auto-scroll never fights the user.
  useEffect(() => {
    const track = ref.current;
    if (!track || !autoplay) return;
    const on = () => setInteracting(true);
    const off = () => setInteracting(false);
    const onFocusOut = (e: FocusEvent) => {
      if (!track.contains(e.relatedTarget as Node)) off();
    };
    track.addEventListener("pointerenter", on);
    track.addEventListener("pointerleave", off);
    track.addEventListener("touchstart", on, { passive: true });
    track.addEventListener("touchend", off, { passive: true });
    track.addEventListener("focusin", on);
    track.addEventListener("focusout", onFocusOut);
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.3 });
    io.observe(track);
    return () => {
      track.removeEventListener("pointerenter", on);
      track.removeEventListener("pointerleave", off);
      track.removeEventListener("touchstart", on);
      track.removeEventListener("touchend", off);
      track.removeEventListener("focusin", on);
      track.removeEventListener("focusout", onFocusOut);
      io.disconnect();
    };
  }, [autoplay]);

  const current = Math.min(active, pages - 1);

  useEffect(() => {
    if (!autoplay || paused || interacting || !inView || pages <= 1) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => {
      if (document.hidden) return;
      goTo(current + 1 >= pages ? 0 : current + 1);
    }, autoplay);
    return () => window.clearInterval(id);
  }, [autoplay, paused, interacting, inView, pages, current, goTo]);

  return { ref, pages, active: current, goTo };
}
