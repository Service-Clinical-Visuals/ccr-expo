import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Custom Demos",
  description: "Custom demos for New businesses",
  icons: {
    icon: '/tcp-logo.webp',
  },
};

import AOSProvider from "./_components/AOSProvider";

//Root layout
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,100..1000;1,9..40,100..1000&family=Exo+2:ital,wght@0,100..900;1,100..900&family=Outfit:wght@100..900&family=Poppins:ital,wght@0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,300;1,400;1,500;1,600;1,700;1,800;1,900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <AOSProvider>
          <div className="w-full overflow-x-clip">{children}</div>
        </AOSProvider>
      </body>
    </html>
  );
}
