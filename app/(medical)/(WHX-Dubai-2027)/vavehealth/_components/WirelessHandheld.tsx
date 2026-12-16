"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import DynamicVideoPlayer from "@/app/_components/DynamicVideoPlayer";
import Typography from "./Typography";
import Button from "./Button";

gsap.registerPlugin(ScrollTrigger);

const WirelessHandheld = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const videoWrapperRef = useRef<HTMLDivElement>(null);
  const rightContentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const heading = headingRef.current;
    const videoWrapper = videoWrapperRef.current;
    const rightContent = rightContentRef.current;
    if (!section || !heading || !videoWrapper || !rightContent) return;

    const mm = gsap.matchMedia();

    const setupAnimation = (isTablet: boolean) => {
      const getVideoTarget = () => {
        const prevTransform = videoWrapper.style.transform;
        videoWrapper.style.transform = "none";
        const sectionRect = section.getBoundingClientRect();
        const rect = videoWrapper.getBoundingClientRect();
        videoWrapper.style.transform = prevTransform;

        const scale = isTablet
          ? window.innerWidth / rect.width
          : Math.max(
            window.innerWidth / rect.width,
            window.innerHeight / rect.height
          );
        const x = window.innerWidth / 2 - (rect.left + rect.width / 2);
        const y =
          window.innerHeight / 2 -
          (rect.top - sectionRect.top + rect.height / 2);

        return { x, y, scale };
      };

      const header = document.querySelector("header") as HTMLElement | null;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "+=280%",
          scrub: 1.4,
          pin: true,
          pinSpacing: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (!header) return;
            if (self.isActive && self.progress > 0.05 && self.progress < 0.82) {
              header.style.opacity = "0";
              header.style.pointerEvents = "none";
            } else {
              header.style.opacity = "";
              header.style.pointerEvents = "";
            }
          },
          onLeave: () => {
            if (!header) return;
            header.style.opacity = "";
            header.style.pointerEvents = "";
          },
          onLeaveBack: () => {
            if (!header) return;
            header.style.opacity = "";
            header.style.pointerEvents = "";
          },
        },
      });

      // 1. Expand video to fill the screen & fade out text
      tl.to(
        rightContent,
        {
          opacity: 0,
          x: 60,
          duration: 0.4,
          ease: "power2.out",
        },
        0
      )
        .to(
          heading,
          {
            opacity: 0,
            y: -30,
            duration: 0.35,
            ease: "power2.out",
          },
          0
        )
        .to(
          videoWrapper,
          {
            x: () => getVideoTarget().x,
            y: () => getVideoTarget().y,
            scale: () => getVideoTarget().scale,
            borderRadius: 0,
            zIndex: 30,
            duration: 0.85,
            ease: "power2.inOut",
          },
          0
        )
        // 2. Hold full-screen video briefly
        .to({}, { duration: 0.3 })
        // 3. Return video & text back to original layout before next section arrives
        .to(
          videoWrapper,
          {
            x: 0,
            y: 0,
            scale: 1,
            borderRadius: 24,
            zIndex: 1,
            duration: 0.85,
            ease: "power2.inOut",
          },
          "return"
        )
        .to(
          rightContent,
          {
            opacity: 1,
            x: 0,
            duration: 0.45,
            ease: "power2.out",
          },
          "return+=0.35"
        )
        .to(
          heading,
          {
            opacity: 1,
            y: 0,
            duration: 0.4,
            ease: "power2.out",
          },
          "return+=0.35"
        );
    };

    mm.add("(min-width: 1036px)", () => setupAnimation(false));
    mm.add("(min-width: 768px) and (max-width: 1035px)", () =>
      setupAnimation(true)
    );

    const refreshTimer = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 300);

    return () => {
      clearTimeout(refreshTimer);
      mm.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="wireless-handheld"
      className="relative w-full py-12 sm:py-16 md:min-h-screen md:py-20 md:flex md:flex-col md:justify-center bg-[#043855] overflow-hidden"
    >
      <div className="custom-container flex flex-col gap-6 sm:gap-8 md:gap-10 min-[2500px]:gap-14 min-[3800px]:gap-20">
        <div ref={headingRef}>
          <Typography
            variant="h2"
            color="white"
            className="text-3xl sm:text-4xl md:text-[2.75rem] xl:text-[4.6875rem] min-[1035px]:max-[1500px]:!text-[3rem] min-[2500px]:text-[6.5rem] min-[3800px]:text-[8.5rem] leading-tight font-medium"
          >
            Wireless Handheld
          </Typography>
        </div>

        <div className="grid grid-cols-1 min-[1036px]:grid-cols-2 items-center gap-8 md:gap-10 min-[1036px]:gap-12 xl:gap-14 min-[2500px]:gap-20 min-[3800px]:gap-28">
          {/* Left: 360 Deg Video */}
          <div
            ref={videoWrapperRef}
            className="w-full aspect-video relative overflow-hidden rounded-[20px] sm:rounded-[24px] min-[2500px]:rounded-[36px] min-[3800px]:rounded-[48px] origin-center will-change-transform"
          >
            <DynamicVideoPlayer
              type="360"
              className="absolute inset-0 w-full h-full object-contain"
            />
          </div>

          {/* Right: Content */}
          <div
            ref={rightContentRef}
            className="flex flex-col items-start gap-4 sm:gap-5 min-[2500px]:gap-8 min-[3800px]:gap-12 will-change-transform"
          >
            <h3 className="text-2xl sm:text-3xl md:text-4xl xl:text-[4rem] min-[1035px]:max-[1500px]:!text-[2.5rem] min-[2500px]:text-[5.5rem] min-[3800px]:text-[7.5rem] leading-[1.22] font-medium text-white">
              <span className="text-[#00B8B9] text-2xl sm:text-3xl md:text-4xl xl:text-[4rem] min-[1035px]:max-[1500px]:!text-[2.5rem] min-[2500px]:text-[5.5rem] min-[3800px]:text-[7.5rem] font-medium">
                Ultrasound Probe
              </span>{" "}
              That Does It All
            </h3>

            <Typography
              variant="p"
              color="white"
              className="text-white/95 font-medium leading-[1.8]"
            >
              Introducing the Vave Universal Probe — a single POCUS device that
              delivers high-resolution handheld ultrasound imaging across shallow
              to deep scans with a variety of presets.
            </Typography>

            <div className="pt-2">
              <Button
                text="Explore Products"
                href="#smarter-imaging"
                variant="white"
                className="rounded-[24px]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WirelessHandheld;
