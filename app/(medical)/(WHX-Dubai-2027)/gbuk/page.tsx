import React from "react";
import Header from "./_components/Header";
import Banner from "./_components/Banner";
import AboutSection from "./_components/AboutSection";
import DrainageVideo from "./_components/DrainageVideo";
import Products from "./_components/Products";
import EndourologySolutions from "./_components/EndourologySolutions";
import TechnicalExcellence from "./_components/TechnicalExcellence";
import StentPerformance from "./_components/StentPerformance";
import News from "./_components/News";
import Footer from "./_components/Footer";

export default function GbukPage() {
  return (
    <main className="relative bg-white overflow-x-clip">
      <Header />
      <Banner />
      <AboutSection />
      <DrainageVideo />
      <Products />
      <EndourologySolutions />
      <TechnicalExcellence />
      <StentPerformance />
      <News />
      <Footer />
    </main>
  );
}
