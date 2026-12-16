import React from "react";
import Header from "./_components/Header";
import Banner from "./_components/Banner";
import AboutSection from "./_components/AboutSection";
import Headlight360 from "./_components/Headlight360";
import QualityPolicy from "./_components/QualityPolicy";
import HeadlightDetail from "./_components/HeadlightDetail";
import Products from "./_components/Products";
import HeadlightFeatures from "./_components/HeadlightFeatures";
import ImportantNote from "./_components/ImportantNote";
import Footer from "./_components/Footer";

export default function RedaPage() {
  return (
    <main className="relative bg-white overflow-x-clip">
      <Header />
      <Banner />
      <AboutSection />
      <Headlight360 />
      <QualityPolicy />
      <HeadlightDetail />
      <Products />
      <HeadlightFeatures />
      <ImportantNote />
      <Footer />
    </main>
  );
}
