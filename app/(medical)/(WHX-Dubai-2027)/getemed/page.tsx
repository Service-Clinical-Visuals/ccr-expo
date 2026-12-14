import React from "react";
import Header from "./_components/Header";
import Banner from "./_components/Banner";
import AboutSection from "./_components/AboutSection";
import CardiacDiagnostics from "./_components/CardiacDiagnostics";
import Products from "./_components/Products";
import CardiacMonitoring from "./_components/CardiacMonitoring";
import ConnectedHealthcare from "./_components/ConnectedHealthcare";
import EcgTechnology from "./_components/EcgTechnology";
import News from "./_components/News";
import Footer from "./_components/Footer";

export default function GetemedPage() {
  return (
    <main className="relative bg-white overflow-x-clip">
      <Header />
      <Banner />
      <AboutSection />
      <CardiacDiagnostics />
      <Products />
      <CardiacMonitoring />
      <ConnectedHealthcare />
      <EcgTechnology />
      <News />
      <Footer />
    </main>
  );
}
