"use client";

import React from "react";
import Header from "./_components/Header";
import Hero from "./_components/Hero";
import About from "./_components/About";
import Showcase360 from "./_components/Showcase360";
import Solutions from "./_components/Solutions";
import VentilationTech from "./_components/VentilationTech";
import ServiceSection from "./_components/ServiceSection";
import RespiratorySupport from "./_components/RespiratorySupport";
import NewsSection from "./_components/NewsSection";
import Footer from "./_components/Footer";

export default function AxcentPage() {
  return (
    <div className="min-h-screen bg-[var(--color-background)] text-[var(--color-foreground)] overflow-x-hidden">
      <Header />

      <main className="relative flex flex-col">
        <Hero />
        <About />
        <Showcase360 />
        <Solutions />
        <VentilationTech />
        <ServiceSection />
        <RespiratorySupport />
        <NewsSection />
      </main>

      <Footer />
    </div>
  );
}
