"use client";

import React from "react";
import Header from "./_components/Header";
import Hero from "./_components/Hero";
import About from "./_components/About";
import Experience360 from "./_components/Experience360";
import Products from "./_components/Products";
import SmartPressureCare from "./_components/SmartPressureCare";
import LatestNews from "./_components/LatestNews";
import Footer from "./_components/Footer";

/**
 * Prime Medical Solutions Landing Page
 */
export default function PrimeMedicalPage() {
  return (
    <div className="min-h-screen bg-[var(--color-background)] text-[var(--color-foreground)] overflow-x-hidden">
      <Header />

      <main className="relative flex flex-col">
        <Hero />
        <About />
        <Experience360 />
        <Products />
        <SmartPressureCare />
        <LatestNews />
      </main>

      <Footer />
    </div>
  );
}
