"use client";

import { ArrowUpRight, Download, Mail } from "lucide-react";
import { PROFILE, pickLang } from "@/data/profile";
import { useLanguage } from "@/components/LanguageProvider";
import { GitHubIcon, LinkedInIcon, WhatsAppIcon } from "@/components/Icons";

export function ContactSection() {
  const { lang } = useLanguage();

  return (
    <footer
      id="contact"
      className="scroll-mt-24 border-t border-[var(--line-strong)] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8 md:px-12">
        <div className="grid gap-10 md:grid-cols-[1fr_auto] md:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-[var(--accent)]">
              {lang === "id" ? "Mari terhubung" : "Get in touch"}
            </p>
            <h2 className="mt-4 font-display text-3xl leading-tight font-bold tracking-[-0.045em] sm:text-5xl">
              {lang === "id"
                ? "Ada kesempatan yang cocok? Saya siap berdiskusi."
                : "Have an opportunity in mind? Let's talk."}
            </h2>
            <p className="mt-4 text-base leading-7 text-[var(--fg-muted)]">
              {lang === "id"
                ? "Saya terbuka untuk kerja, magang, dan kolaborasi di bidang pengembangan software, IoT, backend, serta jaringan."
                : "I’m open to internships, practical work placements, and collaborations in software development, IoT, backend, and networking."}
            </p>
            <p className="mt-3 text-sm font-medium text-[var(--accent)]">
              {pickLang(PROFILE.availability, lang)}
            </p>
          </div>

          <div className="flex flex-wrap gap-3 md:justify-end">
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex min-h-11 items-center gap-2 rounded-md bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90"
            >
              <Mail className="h-4 w-4" />
              {lang === "id" ? "Email saya" : "Email me"}
            </a>
            <a
              href={pickLang(PROFILE.whatsappUrl, lang)}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-11 items-center gap-2 rounded-md border border-[var(--line-strong)] px-4 py-3 text-sm font-semibold transition-colors hover:bg-[var(--surface)]"
            >
              <WhatsAppIcon className="h-4 w-4" />
              WhatsApp
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-5 border-t border-[var(--line)] pt-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-[var(--fg-muted)]">
            © 2026 {PROFILE.name} · {pickLang(PROFILE.campus, lang)}
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-sm text-[var(--fg-muted)] transition-colors hover:text-[var(--fg)]"
            >
              <GitHubIcon className="h-4 w-4" />
              GitHub
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-sm text-[var(--fg-muted)] transition-colors hover:text-[var(--fg)]"
            >
              <LinkedInIcon className="h-4 w-4" />
              LinkedIn
            </a>
            <a
              href={PROFILE.cvUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-sm text-[var(--fg-muted)] transition-colors hover:text-[var(--fg)]"
            >
              <Download className="h-4 w-4" />
              CV
            </a>
            <a
              href="#top"
              className="text-sm text-[var(--fg-muted)] underline decoration-[var(--line-strong)] underline-offset-4 transition-colors hover:text-[var(--fg)]"
            >
              {lang === "id" ? "Kembali ke atas" : "Back to top"}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
