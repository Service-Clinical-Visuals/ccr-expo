/**
 * Genostis AG Landing Page
 *
 * Built following the Inogen Master Development Methodology with
 * Genostis AG's Figma design system, typography, colors, and responsive breakpoints.
 */
"use client";

import React from "react";
import Header from "./_components/Header";
import Hero from "./_components/Hero";
import About from "./_components/About";
import Experience360 from "./_components/Experience360";
import SterilePackaging from "./_components/SterilePackaging";
import KeyFacts from "./_components/KeyFacts";
import ImplantPortfolio from "./_components/ImplantPortfolio";
import AutomatedManufacturing from "./_components/AutomatedManufacturing";
import UniqueStrengths from "./_components/UniqueStrengths";
import LatestNews from "./_components/LatestNews";
import Footer from "./_components/Footer";

export default function GenostisPage() {
  return (
    <div className="min-h-screen bg-[var(--color-background)] text-[var(--color-dark)] overflow-x-hidden">
      {/* 1. Header Navigation */}
      <Header />

      <main className="relative flex flex-col">
        {/* 2. Hero Section */}
        <Hero />

        {/* 3. About Section (Genostis: Cut Costs. Keep Confidence.) */}
        <About />

        {/* 4. 360° Experience Section */}
        <Experience360 />

        {/* 5. Sterile Packaging Section */}
        <SterilePackaging />

        {/* 6. Key Facts & Company Highlights */}
        <KeyFacts />

        {/* 7. Comprehensive Implant Portfolio (Video Clip 01 / short-1) */}
        <ImplantPortfolio />

        {/* 8. Advanced Automated Manufacturing & Production Excellence */}
        <AutomatedManufacturing />

        {/* 9. Our Unique Strengths & Advantages (Video Clip 02 / short-2) */}
        <UniqueStrengths />

        {/* 10. Latest News, Updates & Global Highlights */}
        <LatestNews />
      </main>

      {/* 11. Footer */}
      <Footer />
    </div>
  );
}
