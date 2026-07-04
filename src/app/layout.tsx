import type { Metadata } from "next";
import { Manrope, Geist_Mono } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Panora — First-Mile Traceability & EUDR Compliance",
  description:
    "Panora bridges the gap between smallholder farmers and global trading houses through immutable digital product passports, ensuring bulletproof compliance and capital safety.",
  keywords: [
    "EUDR compliance",
    "supply chain traceability",
    "commodity tracking",
    "digital product passport",
    "Solana",
    "coffee traceability",
  ],
  openGraph: {
    title: "Panora — First-Mile Traceability & EUDR Compliance",
    description:
      "Immutable digital product passports for global commodity supply chains.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${manrope.variable} ${geistMono.variable} antialiased`}
    >
      <body>{children}</body>
    </html>
  );
}
