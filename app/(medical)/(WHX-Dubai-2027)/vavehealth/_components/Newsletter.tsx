"use client";

import React, { useState } from "react";
import Typography from "./Typography";
import { User } from "lucide-react";

const Newsletter = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section
      id="newsletter"
      className="w-full py-14 sm:py-20 xl:py-24 min-[2500px]:py-32 min-[3800px]:py-40 bg-[#043855] overflow-hidden"
    >
      <div className="custom-container">
        <div className="flex flex-col min-[1036px]:flex-row items-start min-[1036px]:items-center justify-between gap-10 lg:gap-16 min-[2500px]:gap-24">
          {/* Left: Heading & Offer */}
          <div
            className="w-full min-[1036px]:w-[42%] flex flex-col gap-4 min-[2500px]:gap-6"
            data-aos="fade-right"
          >
            <Typography
              variant="h2"
              color="white"
              className="leading-[1.3] tracking-tight"
            >
              Join Gen Vave and Sign Up for Our Newsletter
            </Typography>
            <Typography
              variant="p"
              color="white"
              className="text-white/90 leading-[1.5]"
            >
              Thanks for joining the Vave community! As a welcome gift, enjoy
              $100 off your first order. Claim your discount and experience our
              cutting-edge ultrasound technology at an even better value.
            </Typography>
          </div>

          {/* Right: 2x2 Form */}
          <form
            onSubmit={handleSubmit}
            className="w-full min-[1036px]:w-[52%] grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-7 min-[2500px]:gap-10"
            data-aos="fade-left"
          >
            {[
              { name: "firstName", placeholder: "First Name", type: "text" },
              { name: "lastName", placeholder: "Last Name", type: "text" },
              { name: "email", placeholder: "Enter email address", type: "email" },
              { name: "speciality", placeholder: "Speciality", type: "text" },
            ].map((field) => (
              <div
                key={field.name}
                className="flex items-center gap-3 min-[2500px]:gap-5 bg-white border-[1.5px] border-[#00B8B9] rounded-[5px] min-[2500px]:rounded-[10px] px-4 py-3.5 min-[2500px]:px-6 min-[2500px]:py-5 min-[3800px]:px-8 min-[3800px]:py-7"
              >
                <User className="w-5 h-5 min-[2500px]:w-7 min-[2500px]:h-7 min-[3800px]:w-10 min-[3800px]:h-10 text-black/50 shrink-0" />
                <input
                  type={field.type}
                  name={field.name}
                  placeholder={field.placeholder}
                  required
                  className="footer-body w-full bg-transparent text-black placeholder:text-black/50 font-medium focus:outline-none"
                  style={{ fontFamily: "var(--font-primary)" }}
                />
              </div>
            ))}

            <div>
              <button
                type="submit"
                className="relative overflow-hidden w-full bg-[#00B8B9] text-white font-medium py-3.5 min-[2500px]:py-5 min-[3800px]:py-7 px-8 rounded-[5px] min-[2500px]:rounded-[10px] transition-all duration-300 hover:-translate-y-0.5 active:scale-95 cursor-pointer group"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 translate-y-[105%] rounded-t-[45%] bg-[#032a40] group-hover:translate-y-0 group-hover:rounded-none transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                />
                <span
                  className="button relative z-10"
                  style={{ fontFamily: "var(--font-secondary)" }}
                >
                  {submitted ? "Subscribed!" : "Subscribe"}
                </span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Newsletter;
