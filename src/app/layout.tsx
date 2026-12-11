import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Iin — Telecommunications & Backend Engineering Portfolio",
  description:
    "Engineering portfolio showcasing backend systems, computer vision pipelines, acoustic signal processing, and software-defined radio.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body
        className={`${geistSans.variable} ${geistMono.variable} bg-[#09090B] text-zinc-100 antialiased selection:bg-zinc-100 selection:text-zinc-950`}
      >
        {children}
      </body>
    </html>
  );
}
