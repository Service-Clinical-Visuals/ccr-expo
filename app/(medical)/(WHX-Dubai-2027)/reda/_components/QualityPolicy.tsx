import React from "react";
import Button from "./Button";
import Eyebrow from "./Eyebrow";

export default function QualityPolicy() {
  return (
    <section
      id="quality"
      className="relative w-full bg-white overflow-hidden pt-12 pb-[min(80vw,340px)] sm:pt-16 md:py-16 lg:py-20 xl:py-0 xl:min-h-[33.6vw] xl:flex xl:items-center"
    >
      <div aria-hidden className="reda-bg-quality" />

      <div className="relative custom-container">
        <div className="md:w-[56%]" data-aos="fade-right">
          <Eyebrow className="mb-3 xl:mb-[0.8vw]">Our Commitment to Excellence</Eyebrow>
          <h2 className="section-title font-head font-extrabold text-black mb-5 xl:mb-[1.6vw]">
            The Highest Criterion of Our Quality Policy is the Satisfaction of All Customers
          </h2>
          <p className="section-text font-body text-[var(--body)] mb-6 xl:mb-[1.5vw]">
            As a leading manufacturer of medical devices, we are proud to offer you a comprehensive quality promise. At
            REDA, the safety and satisfaction of our customers are our top priority. Our instruments are manufactured
            with the utmost care and precision to meet the highest standards in medical technology. We rely on
            innovative technologies and materials to deliver first-class products. With our dedicated team of experts
            and rigorous quality control, we ensure that every instrument offers maximum performance and durability.
          </p>
          <Button href="#products" shape="rounded">
            View REDA Products
          </Button>
        </div>
      </div>
    </section>
  );
}
