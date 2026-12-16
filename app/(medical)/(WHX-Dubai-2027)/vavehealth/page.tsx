"use client";

import React from "react";
import Header from "./_components/Header";
import Hero from "./_components/Hero";
import About from "./_components/About";
import Journey from "./_components/Journey";
import WirelessHandheld from "./_components/WirelessHandheld";
import ProbeScrollTransition from "./_components/ProbeScrollTransition";
import SmarterImaging from "./_components/SmarterImaging";
import Empowering from "./_components/Empowering";
import CompleteSolution from "./_components/CompleteSolution";
import Testimonials from "./_components/Testimonials";
import Newsletter from "./_components/Newsletter";
import Footer from "./_components/Footer";

export default function VaveHealthPage() {
  return (
    <div className="min-h-screen bg-[#043855] text-[var(--color-foreground)] overflow-x-hidden">
      {/* 1. Floating Pill Header Navigation */}
      <Header />

      <main className="relative flex flex-col">
        {/* 2. Hero Video Section (No Overlay Colours) */}
        <Hero />

        {/* 3. About Our Vave */}
        <About />

        {/* 4. Vave's Journey */}
        <Journey />

        {/* 5. Wireless Handheld + 360 Deg Video */}
        <WirelessHandheld />

        {/* 6 & 7. Join the Gen Vave Movement -> Limitless (GSAP Probe Scroll Transition) */}
        <ProbeScrollTransition />

        {/* 8. Smarter Imaging + Video Clip 01 + 3 Numbered Cards */}
        <SmarterImaging />

        {/* 9. Empowering the Next Generation of Healthcare */}
        <Empowering />

        {/* 10. Your Complete Ultrasound Solution + Video Clip 02 */}
        <CompleteSolution />

        {/* 11. Trusted by Experts, Loved by Learners */}
        <Testimonials />

        {/* 12. Join Gen Vave Newsletter */}
        <Newsletter />
      </main>

      {/* 13. Footer + VAVEHEALTH Watermark */}
      <Footer />
    </div>
  );
}
