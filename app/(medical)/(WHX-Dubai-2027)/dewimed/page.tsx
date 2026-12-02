"use client";

import React from "react";
import SmoothAOS from "./_components/SmoothAOS";
import Header from "./_components/Header";
import Hero from "./_components/Hero";
import About from "./_components/About";
import Experience360 from "./_components/Experience360";
import Products from "./_components/Products";
import InnovationVideo from "./_components/InnovationVideo";
import Values from "./_components/Values";
import SurgicalBenefits from "./_components/SurgicalBenefits";
import News from "./_components/News";
import Footer from "./_components/Footer";

export default function DewimedPage() {
  return (
    <div className="min-h-screen bg-[var(--color-background)] text-[var(--color-heading)] overflow-x-hidden">
      <SmoothAOS />

      {/* 1. Header Navigation */}
      <Header />

      <main className="relative flex flex-col">
        {/* 2. Hero Section */}
        <Hero />

        {/* 3. About Section (Who We Are) */}
        <About />

        {/* 4. 360° Interactive Section */}
        <Experience360 />

        {/* 5. Products Carousel Section */}
        <Products />

        {/* 6. Innovation & Technology Video Section */}
        <InnovationVideo />

        {/* 7. Our Values Section */}
        <Values />

        {/* 8. Surgical Benefits Section */}
        <SurgicalBenefits />

        {/* 9. Latest Updates / News Section */}
        <News />
      </main>

      {/* 10. Footer */}
      <Footer />
    </div>
  );
}
