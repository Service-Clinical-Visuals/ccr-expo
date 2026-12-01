"use client";

import React from "react";
import Header from "./_components/Header";
import Hero from "./_components/Hero";
import About from "./_components/About";
import Interactive360 from "./_components/Interactive360";
import Products from "./_components/Products";
import ClinicalFootage from "./_components/ClinicalFootage";
import Manufacturing from "./_components/Manufacturing";
import EndoscopyTech from "./_components/EndoscopyTech";
import News from "./_components/News";
import Footer from "./_components/Footer";

export default function RudolfMedicalPage() {
  return (
    <div className="min-h-screen bg-[var(--color-background)] text-[var(--color-foreground)] overflow-x-hidden">
      {/* 1. Header Navigation */}
      <Header />

      <main className="relative flex flex-col">
        {/* 2. Hero Section */}
        <Hero />

        {/* 3. About & Metric Counters Section */}
        <About />

        {/* 4. Interactive 360° Product Inspection Section */}
        <Interactive360 />

        {/* 5. Product Portfolio Carousel Section */}
        <Products />

        {/* 6. Clinical Footage (Video Clip 01) Section */}
        <ClinicalFootage />

        {/* 7. Precision Manufacturing & Cleanroom Sterility Guarantee */}
        <Manufacturing />

        {/* 8. Advanced Endoscopy Technology (Video Clip 02) Section */}
        <EndoscopyTech />

        {/* 9. News & Updates Section */}
        <News />
      </main>

      {/* 10. Footer */}
      <Footer />
    </div>
  );
}
