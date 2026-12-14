"use client";

import React from "react";
import Button from "./Button";
import Eyebrow from "./Eyebrow";

export default function ConnectedHealthcare() {
  return (
    <section id="connected" className="w-full bg-[var(--primary)] py-16 sm:py-20 xl:py-[4vw]">
      <div className="custom-container">
        <div className="text-center mx-auto" data-aos="fade-up">
          <Eyebrow variant="light" className="mb-3 xl:mb-4">
            Connected Healthcare Technology
          </Eyebrow>
          <h2 className="section-title font-head font-semibold text-white mb-3 xl:mb-4 max-w-[30em] mx-auto">
            Efficient Solutions For Networked Diagnostics And Therapy
          </h2>
          <p className="section-text font-body text-white/95 max-w-[60em] mx-auto mb-8 xl:mb-[2.1vw]">
            We Deliver Innovative Solutions That Bring Diagnostics And Therapy Systems Together Through Intelligent
            Connectivity. Our Technologies Support Seamless Data Exchange, Optimized Workflows, And Reliable Performance,
            Helping Healthcare Professionals Improve Efficiency And Provide Better Patient Care.
          </p>
          <Button href="#products" variant="white">
            Explore Our Solutions
          </Button>
        </div>
      </div>
    </section>
  );
}
