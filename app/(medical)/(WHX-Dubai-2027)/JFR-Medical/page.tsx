"use client";

import React from "react";
import Header from "./_components/Header";
import Hero from "./_components/Hero";
import About from "./_components/About";
import Experience360 from "./_components/Experience360";
import Products from "./_components/Products";
import VentilationTech from "./_components/VentilationTech";
import ResourceCentre from "./_components/ResourceCentre";
import ConnectedCare from "./_components/ConnectedCare";
import News from "./_components/News";
import Footer from "./_components/Footer";

export default function JFRMedicalPage() {
  return (
    <div className="min-h-screen bg-[var(--color-background)] text-[var(--color-secondary)] overflow-x-hidden">
      <Header />

      <main className="relative flex flex-col">
        <Hero />
        <About />
        <Experience360 />
        <Products />
        <VentilationTech />
        <ResourceCentre />
        <ConnectedCare />
        <News />
      </main>

      <Footer />
    </div>
  );
}
