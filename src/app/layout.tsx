import type { Metadata, Viewport } from "next";
import {
  Cormorant_Garamond,
  JetBrains_Mono,
  Plus_Jakarta_Sans,
  Syne,
} from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const syne = Syne({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-syne",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  title: "YesMad — The Art of Travelling | Luxury Pan-India Journeys",
  description:
    "Curated luxury travel passes across India's most extraordinary destinations. From Himalayan ridges to Malabar waters — Inaugural Season Spring 2027.",
  keywords: [
    "YesMad",
    "The Art of Travelling",
    "Luxury Travel India",
    "Bespoke India Tickets",
    "Udaipur",
    "Leh Ladakh",
    "Kerala Backwaters",
    "Jaipur",
  ],
};

export const viewport: Viewport = {
  themeColor: "#fe0000",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${syne.variable} ${jakarta.variable} ${jetbrains.variable}`}
    >
      <body className="min-h-screen bg-white font-sans text-[#110c0c] antialiased">
        {children}
      </body>
    </html>
  );
}
