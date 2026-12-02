"use client";

import React from "react";
import SmoothAOS from "./_components/SmoothAOS";
import Header from "./_components/Header";
import Hero from "./_components/Hero";
import About from "./_components/About";
import Experience360 from "./_components/Experience360";
import Products from "./_components/Products";
import CystoscopyTech from "./_components/CystoscopyTech";
import QualityAssurance from "./_components/QualityAssurance";
import InstrumentDesign from "./_components/InstrumentDesign";
import ContactCTA from "./_components/ContactCTA";
import Footer from "./_components/Footer";

export default function ElconPage() {
  return (
    <div className="min-h-screen bg-[var(--color-background)] text-[var(--color-secondary)] overflow-x-hidden">
      <SmoothAOS />

      <Header />

      <main className="relative flex flex-col">
        <Hero />
        <About />
        <Experience360 />
        <Products />
        <CystoscopyTech />
        <QualityAssurance />
        <InstrumentDesign />
        <ContactCTA />
      </main>

      <Footer />
    </div>
  );
}
