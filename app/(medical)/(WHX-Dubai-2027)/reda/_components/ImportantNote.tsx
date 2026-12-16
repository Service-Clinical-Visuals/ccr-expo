import React from "react";
import { Info } from "lucide-react";

export default function ImportantNote() {
  return (
    <section className="w-full bg-white py-10 sm:py-14 xl:py-[3.6vw]">
      <div className="custom-container">
        <div
          className="reda-bg-note rounded-[20px] xl:rounded-[2vw] px-5 py-8 sm:px-10 sm:py-10 lg:pl-[35.3%] lg:pr-[4%] xl:py-[2vw] xl:min-h-[19.8vw] flex flex-col justify-center text-white"
          data-aos="fade-up"
        >
          <div className="section-title flex items-center mb-4 xl:mb-[0.8vw]">
            <Info aria-hidden className="w-[1.6em] h-[1.6em] flex-shrink-0" strokeWidth={1.75} />
            <span aria-hidden className="w-px h-[2.4em] bg-white/80 mx-[0.75em]" />
            <h2 className="font-head font-extrabold">Important Note:</h2>
          </div>
          <p className="section-text font-body">
            We expressly distance ourselves from REDA Instrumente Singapore and any content, reviews or activities
            associated with this company. Our officially communicated corporate identity refers exclusively to REDA
            Instrumente GmbH, based in Tuttlingen, Germany. We emphasize the importance of maintaining clear brand
            identity, accurate company information and transparent communication across all official channels. For
            authentic product details, corporate updates and business enquiries, customers and partners should refer
            only to the official REDA Instrumente GmbH website and communication channels.
          </p>
        </div>
      </div>
    </section>
  );
}
