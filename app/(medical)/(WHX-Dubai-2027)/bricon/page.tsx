"use client";

import React from "react";
import SmoothAOS from "./_components/SmoothAOS";
import Header from "./_components/Header";
import Hero from "./_components/Hero";
import About from "./_components/About";
import Experience360 from "./_components/Experience360";
import Products from "./_components/Products";
import BioactiveTech from "./_components/BioactiveTech";
import GlobalGroup from "./_components/GlobalGroup";
import BoneRegeneration from "./_components/BoneRegeneration";
import NewsUpdates from "./_components/NewsUpdates";
import Footer from "./_components/Footer";

export default function BriconPage() {
  return (
    <div className="min-h-screen bg-[var(--color-background)] text-[var(--color-text-dark)] overflow-x-hidden">
      <SmoothAOS />

      {/* 1. Header Navigation */}
      <Header />

      <main className="relative flex flex-col">
        {/* 2. Hero Section */}
        <Hero />

        {/* 3. About Section (Company & Engineering Excellence) */}
        <About />

        {/* 4. 360° Experience Section */}
        <Experience360 />

        {/* 5. Products Section (Spine, Trauma, CMF, Dental) */}
        <Products />

        {/* 6. Innovative Bioactive Technology Section */}
        <BioactiveTech />

        {/* 7. Our Global Group Section */}
        <GlobalGroup />

        {/* 8. Advanced Bone Regeneration Section */}
        <BoneRegeneration />

        {/* 9. News & Updates Section */}
        <NewsUpdates />
      </main>

      {/* 10. Footer */}
      <Footer />
    </div>
  );
}
