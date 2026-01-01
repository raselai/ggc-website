import type { Metadata } from "next";
import { Playfair_Display, Montserrat, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "GGC - German Gold Center | Gold & Silver Testing Laboratory",
  description: "Professional gold and silver testing laboratory. Fire Assay & XRF Analysis. Precision, trust, and internationally aligned testing practices.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${montserrat.variable} ${ibmPlexMono.variable}`}>
      <body className="font-sans">
        {children}
      </body>
    </html>
  );
}
