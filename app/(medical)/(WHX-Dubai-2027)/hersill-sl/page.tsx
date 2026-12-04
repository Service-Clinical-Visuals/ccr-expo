"use client";

import React from "react";
import SmoothAOS from "./_components/SmoothAOS";
import Header from "./_components/Header";
import Hero from "./_components/Hero";
import About from "./_components/About";
import Experience360 from "./_components/Experience360";
import Products from "./_components/Products";
import HandleConfigurations from "./_components/HandleConfigurations";
import Commitment from "./_components/Commitment";
import LaryngoscopeVideo from "./_components/LaryngoscopeVideo";
import News from "./_components/News";
import Footer from "./_components/Footer";

export default function HersillPage() {
  return (
    <div className="min-h-screen bg-[var(--color-background)] text-[var(--color-heading)] overflow-x-hidden">
      <SmoothAOS />

      <Header />

      <main className="relative flex flex-col">
        <Hero />
        <About />
        <Experience360 />
        <Products />
        <HandleConfigurations />
        <Commitment />
        <LaryngoscopeVideo />
        <News />
      </main>

      <Footer />
    </div>
  );
}
