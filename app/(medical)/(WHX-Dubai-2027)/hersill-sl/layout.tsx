/**
 * HERSILL SL Route Layout
 *
 * 1. Font Configuration:
 *    - Loads "Cal Sans" (headings) and "Outfit" (body/UI) via globals.css.
 * 2. Scoped CSS & Video Context:
 *    - Injects scoped `globals.css` with 7-tier breakpoint REM scales and `.custom-container`.
 *    - Wraps children in `<VideoProvider website="hersill-sl">` for dynamic media lookup.
 * 3. Smooth Scrolling:
 *    - Mounts `<SmoothAOS />` for Lenis smooth scrolling and AOS animation triggers.
 */
import type { Metadata } from "next";
import "./globals.css";
import { VideoProvider } from "@/app/_context/VideoContext";
import SmoothAOS from "./_components/SmoothAOS";

export const metadata: Metadata = {
  title: "HERSILL - Advancing Healthcare Through Medical Innovation",
  description:
    "Established in 1973, HERSILL has extensive experience as a trusted manufacturer of high-quality medical equipment worldwide.",
};

export default function HersillLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="hersill-fonts min-h-screen bg-white antialiased overflow-x-hidden relative w-full">
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Cal+Sans&family=Outfit:wght@300;400;500;600;700;800;900&display=swap"
      />
      <SmoothAOS />
      <VideoProvider website="hersill-sl">
        {children}
      </VideoProvider>
    </div>
  );
}
