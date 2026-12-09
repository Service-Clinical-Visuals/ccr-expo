/**
 * Nopa Instruments Landing Page
 *
 * Implements the full Figma design using the Inogen responsive development methodology:
 * - `.custom-container` percentage widths & fluid `rem` typography
 * - Tablet layout preserved through 1035px; desktop from 1036px
 * - Clean hero video with zero color overlays
 */
"use client";

import React from "react";
import Header from "./_components/Header";
import Hero from "./_components/Hero";
import About from "./_components/About";
import Experience360 from "./_components/Experience360";
import ProductCategories from "./_components/ProductCategories";
import ProductRangeVideo from "./_components/ProductRangeVideo";
import WhyPartner from "./_components/WhyPartner";
import ManufacturerQuality from "./_components/ManufacturerQuality";
import Exhibitions from "./_components/Exhibitions";
import Footer from "./_components/Footer";

export default function NopaInstrumentsPage() {
  return (
    <div className="min-h-screen bg-[var(--color-background)] text-[var(--color-foreground)] overflow-x-hidden">
      <Header />

      <main className="relative flex flex-col">
        <Hero />
        <About />
        <Experience360 />
        <ProductCategories />
        <ProductRangeVideo />
        <WhyPartner />
        <ManufacturerQuality />
        <Exhibitions />
      </main>

      <Footer />
    </div>
  );
}
