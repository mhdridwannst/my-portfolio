import type { Metadata } from "next";
import { JetBrains_Mono, Plus_Jakarta_Sans, Syne } from "next/font/google";
import {
  CommandPalette,
  ScrollProgressBar,
} from "@/components/CommandPalette";
import { LanguageProvider } from "@/components/LanguageProvider";
import { SmoothScroll } from "@/components/SmoothScroll";
import "./globals.css";

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Mhd. Ridwan — Portfolio",
  description:
    "Portofolio Mhd. Ridwan, mahasiswa D4 Teknik Telekomunikasi Semester 6 di Politeknik Elektronika Negeri Surabaya (PENS). Fokus pada IoT Telemetry, Backend (Go & Next.js), Computer Vision, Signal Processing, Networking, dan Cybersecurity.",
};

const themeInit = `
(function() {
  try {
    var saved = localStorage.getItem('ridwan-theme');
    if (saved === 'light') {
      document.documentElement.classList.remove('dark');
    } else {
      document.documentElement.classList.add('dark');
    }
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      suppressHydrationWarning
      className={`${syne.variable} ${plusJakarta.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInit }} />
      </head>
      <body className="antialiased selection:bg-[var(--fg)] selection:text-[var(--bg)]">
        <div className="film-grain" aria-hidden="true" />
        <LanguageProvider>
          <ScrollProgressBar />
          <CommandPalette />
          <SmoothScroll>{children}</SmoothScroll>
        </LanguageProvider>
      </body>
    </html>
  );
}
