import React from "react";
import Header from "./_components/Header";
import Banner from "./_components/Banner";
import AboutSection from "./_components/AboutSection";
import Visualization360 from "./_components/Visualization360";
import Products from "./_components/Products";
import UreteroscopeFeature from "./_components/UreteroscopeFeature";
import Catalogue from "./_components/Catalogue";
import TechnologyInAction from "./_components/TechnologyInAction";
import NewsEvents from "./_components/NewsEvents";
import Footer from "./_components/Footer";

export default function RgTechnologyPage() {
  return (
    <main className="relative bg-white overflow-x-clip">
      <Header />
      <Banner />
      <AboutSection />
      <Visualization360 />
      <Products />
      <UreteroscopeFeature />
      <Catalogue />
      <TechnologyInAction />
      <NewsEvents />
      <Footer />
    </main>
  );
}
