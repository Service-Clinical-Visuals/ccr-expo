"use client";

import React, { useState } from "react";
import Typography from "./Typography";

/**
 * KaWe Newsletter Bar
 *
 * - Light surface (#F9F9F9) with split copy + elevated email subscription box.
 * - Stacks cleanly up to 1035px (tablet), horizontal row at `min-[1036px]`.
 */
const Newsletter = () => {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <section
      id="newsletter"
      className="w-full py-10 sm:py-12 min-[2500px]:py-16 min-[3800px]:py-20 bg-[#F9F9F9] overflow-hidden"
    >
      <div className="custom-container">
        <div
          className="flex flex-col min-[1036px]:flex-row min-[1036px]:items-center justify-between gap-6 xl:gap-10"
          data-aos="fade-up"
        >
          {/* Left Copy */}
          <div className="w-full min-[1036px]:max-w-[65%] space-y-2 min-[2500px]:space-y-3">
            <Typography
              variant="h2"
              color="dark"
              weight="semibold"
              className="leading-tight"
            >
              Stay Informed with KaWe
            </Typography>
            <Typography
              variant="p"
              color="dark"
              weight="medium"
              className="leading-relaxed"
            >
              Subscribe to our newsletter to receive the latest company updates,
              product innovations, medical technology insights and upcoming
              event announcements.
            </Typography>
          </div>

          {/* Right Form */}
          <div className="w-full min-[1036px]:w-auto min-[1036px]:min-w-[400px] xl:min-w-[435px] min-[2500px]:min-w-[600px] shrink-0">
            <form
              onSubmit={handleSubmit}
              className="w-full bg-white rounded-[10px] min-[2500px]:rounded-[14px] shadow-[0_1px_2px_rgba(60,64,67,0.3),0_2px_6px_2px_rgba(60,64,67,0.15)] p-1.5 sm:p-2 min-[2500px]:p-3 flex items-center justify-between gap-2"
            >
              <input
                type="email"
                required
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (subscribed) setSubscribed(false);
                }}
                placeholder="Enter Your E-Mail id"
                aria-label="Email address"
                className="w-full bg-transparent px-3 py-2 text-sm sm:text-base min-[2500px]:text-xl min-[3800px]:text-2xl text-[#111111] placeholder:text-[#333333]/40 focus:outline-none"
              />
              <button
                type="submit"
                className="relative overflow-hidden group button bg-[#009FE3] text-white rounded-[5px] min-[2500px]:rounded-[8px] px-5 sm:px-7 py-2.5 min-[2500px]:px-10 min-[2500px]:py-3.5 transition-all duration-300 ease-out hover:shadow-lg hover:shadow-[#009FE3]/30 shrink-0 cursor-pointer active:scale-95"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-0 bg-[#007BB5] -translate-x-full group-hover:translate-x-0 transition-transform duration-400 ease-out pointer-events-none"
                />
                <span className="relative z-10 text-[inherit]">
                  {subscribed ? "Subscribed" : "Subscribe"}
                </span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Newsletter;
