"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import AOS from "aos";
import "aos/dist/aos.css";

export default function AOSProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  useEffect(() => {
    const lenis = new Lenis({
      lerp: 0.08,
      smoothWheel: true,
    });

    AOS.init({
      duration: 1000,
      once: false,
      easing: "ease-out-cubic",
      offset: 50,
      delay: 50,
      mirror: true,
    });

    let rafId = 0;
    function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    // Sync AOS with Lenis smooth scroll
    const handleScroll = () => {
      AOS.refresh();
    };
    lenis.on("scroll", handleScroll);

    // Refresh AOS when async providers (e.g. VideoProvider) mount page content
    let refreshTimer: ReturnType<typeof setTimeout> | null = null;
    const scheduleRefresh = () => {
      if (refreshTimer) clearTimeout(refreshTimer);
      refreshTimer = setTimeout(() => {
        AOS.refresh();
      }, 150);
    };

    const observer = new MutationObserver(scheduleRefresh);
    observer.observe(document.body, { childList: true, subtree: true });

    scheduleRefresh();

    return () => {
      cancelAnimationFrame(rafId);
      if (refreshTimer) clearTimeout(refreshTimer);
      observer.disconnect();
      lenis.off("scroll", handleScroll);
      lenis.destroy();
    };
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      AOS.refresh();
    }, 150);
    return () => clearTimeout(timer);
  }, [pathname]);

  return <>{children}</>;
}
