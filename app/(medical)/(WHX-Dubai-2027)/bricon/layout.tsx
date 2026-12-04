import type { Metadata } from "next";
import "./globals.css";
import { VideoProvider } from "@/app/_context/VideoContext";

export const metadata: Metadata = {
  title: "Bricon - German Medical Solutions",
  description:
    "Bricon delivers high-quality spinal implants through German engineering, medical innovation and clinical expertise.",
};

export default function BriconLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="bricon-fonts min-h-screen bg-white antialiased overflow-x-hidden relative w-full">
      <VideoProvider website="bricon">
        {children}
      </VideoProvider>
    </div>
  );
}
