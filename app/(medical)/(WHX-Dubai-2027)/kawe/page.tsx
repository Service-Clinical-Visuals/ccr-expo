"use client";

import React from "react";
import Header from "./_components/Header";
import Hero from "./_components/Hero";
import About from "./_components/About";
import Experience360 from "./_components/Experience360";
import Products from "./_components/Products";
import ClinicalVideo from "./_components/ClinicalVideo";
import Standards from "./_components/Standards";
import IlluminationVideo from "./_components/IlluminationVideo";
import Infothek from "./_components/Infothek";
import Newsletter from "./_components/Newsletter";
import Footer from "./_components/Footer";

export default function KaWePage() {
  return (
    <div className="min-h-screen bg-[var(--color-background)] text-[var(--color-foreground)] overflow-x-hidden">
      <Header />

      <main className="relative flex flex-col">
        <Hero />
        <About />
        <Experience360 />
        <Products />
        <ClinicalVideo />
        <Standards />
        <IlluminationVideo />
        <Infothek />
        <Newsletter />
      </main>

      <Footer />
    </div>
  );
}
