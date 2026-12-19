import React from "react";

/** Bar-style pagination under a carousel; hidden when everything fits. */
export default function CarouselDots({
  pages,
  active,
  goTo,
  label,
  className = "",
}: {
  pages: number;
  active: number;
  goTo: (i: number) => void;
  label: string;
  className?: string;
}) {
  if (pages <= 1) return null;
  return (
    <div className={`flex justify-center gap-2 xl:gap-[0.5vw] ${className}`} role="group" aria-label={label}>
      {Array.from({ length: pages }, (_, i) => (
        <button
          key={i}
          type="button"
          onClick={() => goTo(i)}
          aria-label={`Go to slide ${i + 1}`}
          aria-current={active === i}
          className="py-2 cursor-pointer group"
        >
          <span
            className={`block h-[5px] xl:h-[0.35vw] xl:min-h-[4px] w-10 xl:w-[3.6vw] rounded-full transition-colors ${
              active === i ? "bg-[var(--primary)]" : "bg-[#DCDCDC] group-hover:bg-[#bdbdbd]"
            }`}
          />
        </button>
      ))}
    </div>
  );
}
