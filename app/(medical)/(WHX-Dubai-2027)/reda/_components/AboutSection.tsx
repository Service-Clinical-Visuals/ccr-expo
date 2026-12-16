import React from "react";
import Button from "./Button";
import Eyebrow from "./Eyebrow";

export default function AboutSection() {
  return (
    <section id="about" className="w-full bg-white py-12 sm:py-16 lg:py-20 xl:py-[5.2vw]">
      <div className="custom-container text-center">
        <div data-aos="fade-up">
          <Eyebrow className="justify-center mb-3 xl:mb-[0.8vw]">About REDA Instrumente</Eyebrow>
          <h2 className="section-title font-head font-extrabold text-[var(--heading)]">
            Precision Instruments. Trusted Surgical Excellence.
          </h2>
        </div>

        {/* The pink corner frames are part of the image */}
        <img
          src="/medical/reda/about.webp"
          alt="REDA Instrumente headquarters in Tuttlingen, Germany"
          width={1336}
          height={548}
          className="w-full md:w-[88%] xl:w-[79.5%] h-auto mx-auto mt-6 xl:mt-[1.3vw] mb-8 xl:mb-[2.6vw]"
          data-aos="zoom-in"
          data-aos-delay="100"
        />

        <div data-aos="fade-up">
          <p className="section-text font-body text-[var(--body)] max-w-[74em] mx-auto mb-8 xl:mb-[2.2vw]">
            REDA Instrumente is a German medical instrument manufacturer dedicated to producing high-quality surgical
            instruments. Combining precision engineering, advanced manufacturing and strict quality standards, the
            company delivers reliable solutions across diverse surgical disciplines, ensuring quality, durability and
            precision in every procedure.
          </p>
          <Button href="#quality">Discover Our Company</Button>
        </div>
      </div>
    </section>
  );
}
