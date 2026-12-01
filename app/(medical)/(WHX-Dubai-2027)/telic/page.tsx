"use client";

import React from "react";
import Header from "./_components/Header";
import Hero from "./_components/Hero";
import About from "./_components/About";
import Experience360 from "./_components/Experience360";
import Divisions from "./_components/Divisions";
import ProductOverview from "./_components/ProductOverview";
import Quality from "./_components/Quality";
import ProductStandards from "./_components/ProductStandards";
import LatestUpdates from "./_components/LatestUpdates";
import Footer from "./_components/Footer";

export default function TelicPage() {
  return (
    <div className="min-h-screen bg-[var(--color-background)] text-[var(--color-secondary)] overflow-x-hidden">
      <Header />

      <main className="relative flex flex-col">
        <Hero />
        <About />
        <Experience360 />
        <Divisions />
        <ProductOverview />
        <Quality />
        <ProductStandards />
        <LatestUpdates />
      </main>

      <Footer />
    </div>
  );
}
