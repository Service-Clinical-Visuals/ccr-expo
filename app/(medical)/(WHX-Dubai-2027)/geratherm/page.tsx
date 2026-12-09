import React from "react";
import Header from "./_components/Header";
import Banner from "./_components/Banner";
import AboutSection from "./_components/AboutSection";
import Video360 from "./_components/Video360";
import Products from "./_components/Products";
import VideoShowcase1 from "./_components/VideoShowcase1";
import Integration from "./_components/Integration";
import VideoShowcase2 from "./_components/VideoShowcase2";
import News from "./_components/News";
import Footer from "./_components/Footer";

export default function GerathermPage() {
  return (
    <main className="relative bg-white overflow-x-clip">
      <Header />
      <Banner />
      <AboutSection />
      <Video360 />
      <Products />
      <VideoShowcase1 />
      <Integration />
      <VideoShowcase2 />
      <News />
      <Footer />
    </main>
  );
}
