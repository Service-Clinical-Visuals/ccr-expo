"use client";

import React from "react";
import Header from "./_components/Header";
import Hero from "./_components/Hero";
import About from "./_components/About";
import Experience360 from "./_components/Experience360";
import Solutions from "./_components/Solutions";
import NextGenVentilation from "./_components/NextGenVentilation";
import Innovation from "./_components/Innovation";
import PortableCare from "./_components/PortableCare";
import NewsUpdates from "./_components/NewsUpdates";
import Footer from "./_components/Footer";

export default function InbentusMedicalPage() {
  return (
    <div className="min-h-screen bg-[var(--color-background)] text-[var(--color-foreground)] overflow-x-hidden">
      <Header />

      <main className="relative flex flex-col">
        <Hero />
        <About />
        <Experience360 />
        <Solutions />
        <NextGenVentilation />
        <Innovation />
        <PortableCare />
        <NewsUpdates />
      </main>

      <Footer />
    </div>
  );
}
