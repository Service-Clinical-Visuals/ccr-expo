"use client";

import React from "react";
import Header from "./_components/Header";
import Hero from "./_components/Hero";
import About from "./_components/About";
import Experience360 from "./_components/Experience360";
import Products from "./_components/Products";
import ProductOverview from "./_components/ProductOverview";
import Expertise from "./_components/Expertise";
import FeaturesTechnology from "./_components/FeaturesTechnology";
import OEMSolutions from "./_components/OEMSolutions";
import Footer from "./_components/Footer";

export default function GBOMedizintechnikPage() {
  return (
    <div className="min-h-screen bg-[var(--color-background)] text-[var(--color-body)] overflow-x-hidden">
      {/* 1. Header Navigation */}
      <Header />

      <main className="relative flex flex-col">
        {/* 2. Hero Section */}
        <Hero />

        {/* 3. Who We Are / About Section */}
        <About />

        {/* 4. 360° Section */}
        <Experience360 />

        {/* 5. Our Products Carousel */}
        <Products />

        {/* 6. Product Overview (Video 01) */}
        <ProductOverview />

        {/* 7. Our Expertise */}
        <Expertise />

        {/* 8. Features & Technology (Video 02) */}
        <FeaturesTechnology />

        {/* 9. OEM Solutions */}
        <OEMSolutions />
      </main>

      {/* 10. Footer */}
      <Footer />
    </div>
  );
}
