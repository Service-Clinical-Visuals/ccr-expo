import React from "react";
import Header from "./_components/Header";
import Banner from "./_components/Banner";
import AboutSection from "./_components/AboutSection";
import SinuscopeVideo from "./_components/SinuscopeVideo";
import Products from "./_components/Products";
import ClaritySection from "./_components/ClaritySection";
import WhyChooseUs from "./_components/WhyChooseUs";
import DurabilitySection from "./_components/DurabilitySection";
import MeetUs from "./_components/MeetUs";
import Footer from "./_components/Footer";

export default function IngeniousPage() {
  return (
    <main className="relative bg-white overflow-x-clip">
      <Header />
      <Banner />
      <AboutSection />
      <SinuscopeVideo />
      <Products />
      <ClaritySection />
      <WhyChooseUs />
      <DurabilitySection />
      <MeetUs />
      <Footer />
    </main>
  );
}
