/**
 * Wisap Medical Landing Page
 *
 * ARCHITECTURAL REFERENCE (Inogen methodology):
 * 1. Semantic Layout Structure:
 *    - <Header />: Fixed white navigation bar with desktop (>=1036px) & mobile/tablet (<=1035px) drawer.
 *    - <main className="relative flex flex-col">: Full landing flow across all 10 sections.
 *    - <Footer />: Multi-column responsive footer with newsletter form.
 */
"use client";

import React from "react";
import Header from "./_components/Header";
import Hero from "./_components/Hero";
import About from "./_components/About";
import Visualization360 from "./_components/Visualization360";
import Products from "./_components/Products";
import VisualizationSolutions from "./_components/VisualizationSolutions";
import MissionQuality from "./_components/MissionQuality";
import Portals from "./_components/Portals";
import EndoscopicPortfolio from "./_components/EndoscopicPortfolio";
import Events from "./_components/Events";
import Footer from "./_components/Footer";

export default function WisapMedicalPage() {
  return (
    <div className="min-h-screen bg-[var(--color-background)] text-[var(--color-secondary)] overflow-x-hidden">
      {/* 1. Header Navigation */}
      <Header />

      <main className="relative flex flex-col">
        {/* 2. Hero Section */}
        <Hero />

        {/* 3. About Section */}
        <About />

        {/* 4. Visualization Technology (360° Video) */}
        <Visualization360 />

        {/* 5. Clinical Portfolio (Products) */}
        <Products />

        {/* 6. Surgical Visualization Solutions (01 Video) */}
        <VisualizationSolutions />

        {/* 7. Mission & Quality Since 1959 */}
        <MissionQuality />

        {/* 8. Dedicated Support & Partnerships (Portals) */}
        <Portals />

        {/* 9. Complete Endoscopic Imaging Portfolio (02 Video) */}
        <EndoscopicPortfolio />

        {/* 10. Meet Us In Person (Events) */}
        <Events />
      </main>

      {/* 11. Footer */}
      <Footer />
    </div>
  );
}
