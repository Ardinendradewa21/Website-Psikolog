import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Outfit } from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  display: 'swap',
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  display: 'swap',
});

export const metadata: Metadata = {
  title: "Berbinar - Platform Konsultasi Psikolog Terpercaya",
  description: "Konsultasi dengan psikolog profesional semudah sentuhan jari. Temukan solusi kesehatan mentalmu bersama Berbinar.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body
        suppressHydrationWarning
        className={`${jakarta.variable} ${outfit.variable} antialiased font-sans text-slate-800 bg-slate-50`}
      >
        {children}
      </body>
    </html>
  );
}
