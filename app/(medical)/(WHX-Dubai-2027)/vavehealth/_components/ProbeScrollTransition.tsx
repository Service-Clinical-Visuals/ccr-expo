"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import JoinMovement from "./JoinMovement";
import Limitless from "./Limitless";

gsap.registerPlugin(ScrollTrigger);

const ProbeScrollTransition = () => {
  const joinSectionRef = useRef<HTMLElement>(null);
  const limitlessSectionRef = useRef<HTMLElement>(null);
  const probeRef = useRef<HTMLImageElement>(null);
  const probeFloatRef = useRef<HTMLDivElement>(null);
  const targetRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const joinSection = joinSectionRef.current;
    const limitlessSection = limitlessSectionRef.current;
    const probe = probeRef.current;
    const probeFloat = probeFloatRef.current;
    const target = targetRef.current;
    if (!joinSection || !limitlessSection || !probe || !probeFloat || !target) return;

    const mm = gsap.matchMedia();

    const setupProbeTransition = (isTablet: boolean) => {
      const getDelta = () => {
        const prevProbeTransform = probe.style.transform;
        const prevTargetTransform = target.style.transform;

        probe.style.transform = "none";
        target.style.transform = "none";

        const pRect = probe.getBoundingClientRect();
        const tRect = target.getBoundingClientRect();

        probe.style.transform = prevProbeTransform;
        target.style.transform = prevTargetTransform;

        const dx = tRect.left + tRect.width / 2 - (pRect.left + pRect.width / 2);
        const dy = tRect.top + tRect.height / 2 - (pRect.top + pRect.height / 2);
        const scale = pRect.width > 0 ? tRect.width / pRect.width : 1;

        return { dx, dy, scale };
      };

      const floatTween = gsap.to(probeFloat, {
        y: -28,
        duration: 1.2,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        paused: true,
      });

      gsap.to(probe, {
        x: () => getDelta().dx,
        y: () => getDelta().dy,
        scale: () => getDelta().scale,
        rotation: 38,
        ease: "none",
        scrollTrigger: {
          trigger: joinSection,
          start: isTablet ? "top 25%" : "center 45%",
          endTrigger: isTablet ? target : limitlessSection,
          end: isTablet ? "center 65%" : "top 18%",
          scrub: 0.6,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (self.progress >= 0.9) {
              if (floatTween.paused()) floatTween.play();
            } else if (!floatTween.paused()) {
              floatTween.pause(0);
            }
          },
        },
      });
    };

    mm.add("(min-width: 1036px)", () => setupProbeTransition(false));
    mm.add("(min-width: 768px) and (max-width: 1035px)", () =>
      setupProbeTransition(true)
    );

    const refreshTimer = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 350);

    return () => {
      clearTimeout(refreshTimer);
      mm.revert();
    };
  }, []);

  return (
    <div className="relative overflow-x-clip">
      <JoinMovement
        sectionRef={joinSectionRef}
        probeRef={probeRef}
        probeFloatRef={probeFloatRef}
      />
      <Limitless sectionRef={limitlessSectionRef} targetRef={targetRef} />
    </div>
  );
};

export default ProbeScrollTransition;
