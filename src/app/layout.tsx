import type { Metadata } from "next";
import {
  Bricolage_Grotesque,
  JetBrains_Mono,
  Plus_Jakarta_Sans,
} from "next/font/google";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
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
  title: "Mhd. Ridwan — Telecom, IoT, Backend & Network Systems | PENS",
  description:
    "Portofolio Mhd. Ridwan, mahasiswa D4 Teknik Telekomunikasi Semester 6 di Politeknik Elektronika Negeri Surabaya (PENS). Berpengalaman pada IoT Telemetry, Backend (Go/Next.js), Computer Vision, DSP, Networking, dan Cybersecurity.",
};

const themeInitScript = `
(function() {
  try {
    var stored = localStorage.getItem('ridwan-theme');
    var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    if (stored === 'dark' || (!stored && prefersDark) || !stored) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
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
      className={`${bricolage.variable} ${plusJakarta.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="bg-[#F7F8FA] text-zinc-900 antialiased selection:bg-blue-600 selection:text-white dark:bg-[#09090B] dark:text-zinc-100">
        {children}
      </body>
    </html>
  );
}
