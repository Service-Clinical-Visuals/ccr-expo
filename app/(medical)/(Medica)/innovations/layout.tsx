import type { Metadata } from "next";
import { Exo_2, Outfit } from "next/font/google";
import "./globals.css";
import { VideoProvider } from "@/app/_context/VideoContext";



export const metadata: Metadata = {
  title: "Adamo S.r.l.",
  description: "Leader in the production of medical imaging systems.",
};

export default function AdamoLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className={` min-h-screen bg-white antialiased overflow-x-hidden relative w-full`}>
      <VideoProvider >
        {children}
      </VideoProvider>
    </div>
  );
}
