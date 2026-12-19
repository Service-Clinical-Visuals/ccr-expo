import type { Metadata } from "next";
import "./globals.css";
import { VideoProvider } from "@/app/_context/VideoContext";

export const metadata: Metadata = {
  title: "Fazzini SRL - Advancing Healthcare Through Quality Medical Equipment",
  description:
    "With decades of experience in the medical industry, Fazzini delivers a comprehensive range of hospital furniture, medical devices, and healthcare solutions.",
};

export default function FazziniLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="fazzini-fonts min-h-screen bg-white antialiased overflow-x-hidden relative w-full">
      <VideoProvider website="fazzini-srl">
        {children}
      </VideoProvider>
    </div>
  );
}
