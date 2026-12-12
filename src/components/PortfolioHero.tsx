"use client";

import Image from "next/image";
import { ArrowDownToLine, ArrowRight, Mail, MapPin, User } from "lucide-react";
import { PROFILE, pickLang } from "@/data/profile";
import { useLanguage } from "@/components/LanguageProvider";
import { GitHubIcon, LinkedInIcon } from "@/components/Icons";

export function PortfolioHero({ avatarSrc }: { avatarSrc: string | null }) {
  const { lang } = useLanguage();

  return (
    <section
      id="top"
      className="mx-auto max-w-[1240px] scroll-mt-24 px-5 pt-12 pb-16 sm:px-8 sm:pt-16 md:px-12 md:pt-20 md:pb-20"
    >
      <div className="grid items-center gap-12 md:grid-cols-[minmax(0,1.3fr)_minmax(260px,0.7fr)] md:gap-16">
        <div>
          <p className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-[var(--accent)]">
            {pickLang(PROFILE.degree, lang)}
          </p>

          <h1 className="mt-6 font-display text-[clamp(3.8rem,10vw,7.25rem)] leading-[0.91] font-bold tracking-[-0.075em]">
            <span className="block">Mhd.</span>
            <span className="block text-[var(--accent)]">Ridwan</span>
          </h1>

          <p className="mt-6 text-lg font-semibold tracking-[-0.02em] sm:text-xl">
            {pickLang(PROFILE.role, lang)}
          </p>

          <p className="mt-4 max-w-xl text-base leading-7 text-[var(--fg-muted)] sm:text-lg sm:leading-8">
            {lang === "id"
              ? "Saya mengembangkan aplikasi web dan layanan backend, serta prototipe IoT seperti alur sensor ESP32, MQTT, dan dashboard. Proyek computer vision dan jaringan melengkapi pengalaman saya melalui studi di kampus."
              : "I build web applications and backend services, as well as IoT prototypes such as ESP32, MQTT, and telemetry-dashboard workflows. My work also includes computer vision and networking projects through coursework and campus collaboration."}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#work"
              className="inline-flex min-h-11 items-center gap-2 rounded-md bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-white transition-colors hover:opacity-90"
            >
              {lang === "id" ? "Lihat proyek pilihan" : "View selected work"}
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href={PROFILE.cvUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-11 items-center gap-2 rounded-md border border-[var(--line-strong)] px-5 py-3 text-sm font-semibold transition-colors hover:bg-[var(--surface)]"
            >
              <ArrowDownToLine className="h-4 w-4" />
              {lang === "id" ? "Lihat CV" : "View CV (Resume)"}
            </a>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm text-[var(--fg-muted)]">
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-2 transition-colors hover:text-[var(--fg)]"
            >
              <Mail className="h-4 w-4" />
              {PROFILE.email}
            </a>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 transition-colors hover:text-[var(--fg)]"
            >
              <GitHubIcon className="h-4 w-4" />
              GitHub
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 transition-colors hover:text-[var(--fg)]"
            >
              <LinkedInIcon className="h-4 w-4" />
              LinkedIn
            </a>
          </div>
        </div>

        <div className="mx-auto w-full max-w-[360px] md:ml-auto">
          <div className="relative aspect-[4/5] overflow-hidden rounded-lg border border-[var(--line)] bg-[var(--surface)]">
            {avatarSrc ? (
              <Image
                src={avatarSrc}
                alt={
                  lang === "id"
                    ? `Foto profil ${PROFILE.name}`
                    : `Profile photo of ${PROFILE.name}`
                }
                fill
                priority
                sizes="(max-width: 768px) 80vw, 360px"
                className="object-cover object-[center_24%]"
              />
            ) : (
              <div className="flex h-full flex-col items-center justify-center gap-3 text-[var(--fg-muted)]">
                <User className="h-10 w-10" />
                <span className="font-mono text-xs">PENS · Surabaya</span>
              </div>
            )}
          </div>
          <p className="mt-3 flex items-center gap-2 text-sm text-[var(--fg-muted)]">
            <MapPin className="h-4 w-4 text-[var(--accent)]" />
            {PROFILE.location}
          </p>
        </div>
      </div>

      <div className="mt-14 grid gap-5 border-t border-[var(--line-strong)] pt-6 sm:grid-cols-3 sm:gap-8">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--fg-muted)]">
            {lang === "id" ? "Pendidikan" : "Education"}
          </p>
          <p className="mt-2 text-sm font-semibold">
            {lang === "id"
              ? "D4 Teknik Telekomunikasi · PENS"
              : "D4 Telecommunication Engineering · PENS"}
          </p>
        </div>
        <div>
          <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--fg-muted)]">
            {lang === "id" ? "IPK" : "GPA"}
          </p>
          <p className="mt-2 text-sm font-semibold">{PROFILE.gpa}</p>
        </div>
        <div>
          <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--fg-muted)]">
            {lang === "id" ? "Kesempatan" : "Availability"}
          </p>
          <p className="mt-2 text-sm font-semibold">
            {pickLang(PROFILE.availability, lang)}
          </p>
        </div>
      </div>
    </section>
  );
}
