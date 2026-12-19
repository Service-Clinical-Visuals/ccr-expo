"use client";

import React from "react";
import Header from "./_components/Header";
import Hero from "./_components/Hero";
import About from "./_components/About";
import Unit360Showcase from "./_components/Unit360Showcase";
import Products from "./_components/Products";
import PrecisionTechnology from "./_components/PrecisionTechnology";
import Certifications from "./_components/Certifications";
import SmartControls from "./_components/SmartControls";
import NewsSection from "./_components/NewsSection";
import Footer from "./_components/Footer";

export default function FazziniSrlPage() {
  return (
    <div className="min-h-screen bg-[var(--color-background)] text-[var(--color-foreground)] overflow-x-hidden">
      <Header />

      <main className="relative flex flex-col">
        <Hero />
        <About />
        <Unit360Showcase />
        <Products />
        <PrecisionTechnology />
        <Certifications />
        <SmartControls />
        <NewsSection />
      </main>

      <Footer />
    </div>
  );
}
