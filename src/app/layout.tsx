import type { Metadata } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import "./globals.css";
import { asset } from "@/lib/base";
import Footer from "@/components/Footer";
import CommandPalette from "@/components/CommandPalette";
import CursorGlow from "@/components/fx/CursorGlow";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });
const serif = Instrument_Serif({ variable: "--font-serif", subsets: ["latin"], weight: "400", style: ["normal", "italic"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://umkithya.github.io"),
  title: "Um Kithya — Senior Web & Software Developer",
  description:
    "Portfolio of Um Kithya, senior web and software developer in Phnom Penh: backend, web and mobile systems. Free and paid software products.",
  openGraph: {
    title: "Um Kithya — Senior Web & Software Developer",
    description: "Spring Boot · Next.js · Flutter. Secure backend, web and mobile systems.",
    images: [asset("/kithya.jpg")],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} ${serif.variable}`}>
      <body className="grain min-h-screen">
        {children}
        <Footer />
        <CommandPalette />
        <CursorGlow />
      </body>
    </html>
  );
}
