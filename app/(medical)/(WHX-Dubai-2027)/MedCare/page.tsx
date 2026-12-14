"use client";

import React from "react";
import Header from "./_components/Header";
import Hero from "./_components/Hero";
import About from "./_components/About";
import Focus360 from "./_components/Focus360";
import Products from "./_components/Products";
import StabilityVideo from "./_components/StabilityVideo";
import Quality from "./_components/Quality";
import PrecisionVideo from "./_components/PrecisionVideo";
import Exhibitions from "./_components/Exhibitions";
import Footer from "./_components/Footer";

export default function MedCarePage() {
  return (
    <div className="min-h-screen bg-[var(--color-background)] text-[var(--color-foreground)] overflow-x-hidden">
      {/* 1. Header Navigation */}
      <Header />

      <main className="relative flex flex-col">
        {/* 2. Hero Section */}
        <Hero />

        {/* 3. About MedCare Solutions */}
        <About />

        {/* 4. Product in Focus (360° Video) */}
        <Focus360 />

        {/* 5. Products Grid */}
        <Products />

        {/* 6. Engineered for Stability (Video Section 01) */}
        <StabilityVideo />

        {/* 7. Quality Management */}
        <Quality />

        {/* 8. Precision Engineering (Video Section 02) */}
        <PrecisionVideo />

        {/* 9. Exhibitions */}
        <Exhibitions />
      </main>

      {/* 10. Footer */}
      <Footer />
    </div>
  );
}
