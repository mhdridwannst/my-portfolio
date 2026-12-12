"use client";

import { useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDownRight, Check, Copy, Download, User } from "lucide-react";
import {
  CERTIFICATES,
  MARQUEE_CREDENTIALS,
  PROFILE,
  pickLang,
} from "@/data/profile";
import { GitHubIcon, LinkedInIcon, WhatsAppIcon } from "@/components/Icons";
import { useLanguage } from "@/components/LanguageProvider";
import {
  InstitutionMarquee,
  Magnetic,
  TiltFrame,
} from "@/components/MotionPrimitives";

export function CinematicHero({ avatarSrc }: { avatarSrc: string | null }) {
  const { lang } = useLanguage();
  const containerRef = useRef<HTMLElement | null>(null);
  const [copied, setCopied] = useState(false);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const portraitY = useTransform(scrollYProgress, [0, 1], [0, 48]);
  const titleX = useTransform(scrollYProgress, [0, 1], [0, -24]);
  const titleRightX = useTransform(scrollYProgress, [0, 1], [0, 24]);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <>
      <section
        id="top"
        ref={containerRef}
        className="relative mx-auto flex min-h-[calc(100svh-5rem)] max-w-[1440px] flex-col justify-between px-6 pt-4 pb-14 md:px-12"
      >
        <div className="my-auto grid items-center gap-12 lg:grid-cols-12">
          {/* Left Monumental Typography */}
          <div className="lg:col-span-8">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--fg-muted)]"
            >
              <span className="text-[var(--fg)]">
                {pickLang(PROFILE.degree, lang)}
              </span>
              <span aria-hidden="true" className="opacity-40">
                /
              </span>
              <span>{pickLang(PROFILE.campus, lang)}</span>
            </motion.div>

            <div className="mt-6 overflow-hidden">
              <motion.h1
                style={{ x: titleX }}
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
                className="font-display text-[clamp(3.3rem,9.2vw,6.5rem)] leading-[0.86] font-extrabold tracking-[-0.045em]"
              >
                {PROFILE.displayFirst}
              </motion.h1>
            </div>

            <div className="overflow-hidden">
              <motion.div
                style={{ x: titleRightX }}
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                transition={{
                  duration: 0.8,
                  delay: 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
              >
                <span className="block font-display text-[clamp(3.3rem,9.2vw,6.5rem)] leading-[0.88] font-extrabold tracking-[-0.045em]">
                  {PROFILE.displayLast}
                </span>
              </motion.div>
            </div>

            {/* Editorial Role & Metrics Strip */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.16 }}
              className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 border-y border-[var(--line)] py-3 font-mono text-xs"
            >
              <span className="font-semibold uppercase tracking-[0.12em] text-[var(--fg)]">
                {PROFILE.role}
              </span>
              <span aria-hidden="true" className="text-[var(--line-strong)]">
                |
              </span>
              <span className="text-[var(--accent)]">GPA {PROFILE.gpa}</span>
              <span aria-hidden="true" className="text-[var(--line-strong)]">
                |
              </span>
              <span className="text-[var(--fg-muted)]">
                {pickLang(PROFILE.availability, lang)}
              </span>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.22 }}
              className="mt-7 max-w-xl border-l-2 border-[var(--accent)] pl-5 text-base leading-relaxed text-[var(--fg-muted)] sm:text-lg"
            >
              {lang === "id" ? (
                <>
                  Membangun sistem{" "}
                  <strong className="font-semibold text-[var(--fg)]">
                    IoT Telemetry (ESP32, MQTT, Go)
                  </strong>
                  , riset{" "}
                  <strong className="font-semibold text-[var(--fg)]">
                    Computer Vision &amp; Digital Signal Processing
                  </strong>
                  , serta infrastruktur{" "}
                  <strong className="font-semibold text-[var(--fg)]">
                    Jaringan &amp; Keamanan Siber
                  </strong>{" "}
                  tersertifikasi.
                </>
              ) : (
                <>
                  Engineering{" "}
                  <strong className="font-semibold text-[var(--fg)]">
                    IoT Telemetry systems (ESP32, MQTT, Go)
                  </strong>
                  ,{" "}
                  <strong className="font-semibold text-[var(--fg)]">
                    Computer Vision &amp; Digital Signal Processing
                  </strong>{" "}
                  research, and certified{" "}
                  <strong className="font-semibold text-[var(--fg)]">
                    Networking &amp; Cybersecurity
                  </strong>{" "}
                  infrastructure.
                </>
              )}
            </motion.p>

            {/* Magnetic Interactive Actions */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.28 }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <Magnetic>
                <a
                  href="#work"
                  className="group inline-flex items-center gap-2.5 rounded-full bg-[var(--fg)] px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-[var(--bg)] transition-opacity hover:opacity-90"
                >
                  {lang === "id" ? "Eksplorasi Karya" : "Explore Work"}
                  <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
                </a>
              </Magnetic>

              <Magnetic>
                <a
                  href={PROFILE.cvUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--line-strong)] px-5 py-3.5 text-xs font-semibold uppercase tracking-wider transition-colors hover:bg-[var(--surface)]"
                >
                  <Download className="h-3.5 w-3.5" />
                  {lang === "id" ? "Unduh CV" : "Download CV"}
                </a>
              </Magnetic>

              <button
                type="button"
                onClick={copyEmail}
                className="inline-flex cursor-pointer items-center gap-2 px-3 py-3 font-mono text-xs text-[var(--fg-muted)] transition-colors hover:text-[var(--fg)]"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-500" />
                    <span className="text-[var(--fg)]">
                      {lang === "id" ? "Email Disalin" : "Email Copied"}
                    </span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>{PROFILE.email}</span>
                  </>
                )}
              </button>
            </motion.div>
          </div>

          {/* Right: 3D-Tilt Sculptural Portrait */}
          <motion.div
            style={{ y: portraitY }}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{
              duration: 0.85,
              delay: 0.14,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="lg:col-span-4"
          >
            <div className="mx-auto max-w-sm lg:ml-auto lg:mr-0">
              <TiltFrame maxTilt={7}>
                <div className="group relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-[var(--line-strong)] bg-[var(--surface)] shadow-[0_24px_60px_rgba(0,0,0,0.12)]">
                  {avatarSrc ? (
                    <img
                      src={avatarSrc}
                      alt={
                        lang === "id"
                          ? `Potret ${PROFILE.name}`
                          : `Portrait of ${PROFILE.name}`
                      }
                      className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center">
                      <User className="h-10 w-10 text-[var(--fg-muted)]" />
                      <p className="mt-3 font-mono text-xs text-[var(--fg-muted)]">
                        public/ridwan.jpg
                      </p>
                    </div>
                  )}
                </div>
              </TiltFrame>

              <div className="mt-3.5 flex items-center justify-between font-mono text-[11px] text-[var(--fg-muted)]">
                <span>{PROFILE.location}</span>
                <div className="flex items-center gap-3.5">
                  <a
                    href={PROFILE.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="GitHub"
                    className="transition-colors hover:text-[var(--fg)]"
                  >
                    <GitHubIcon className="h-4 w-4" />
                  </a>
                  <a
                    href={PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="LinkedIn"
                    className="transition-colors hover:text-[var(--fg)]"
                  >
                    <LinkedInIcon className="h-4 w-4" />
                  </a>
                  <a
                    href={pickLang(PROFILE.whatsappUrl, lang)}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="WhatsApp"
                    className="transition-colors hover:text-[var(--fg)]"
                  >
                    <WhatsAppIcon className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom Specification Strip */}
        <div className="mt-14 grid grid-cols-2 gap-4 border-t border-[var(--line)] pt-6 font-mono text-[11px] uppercase tracking-wider text-[var(--fg-muted)] md:grid-cols-4">
          <div>
            <span className="block text-[10px] opacity-60">Status</span>
            <span className="mt-1 block text-[var(--fg)]">
              {lang === "id"
                ? "Open for Kerja / Magang 2026"
                : "Open for Internships & Roles 2026"}
            </span>
          </div>
          <div>
            <span className="block text-[10px] opacity-60">
              {lang === "id" ? "Sertifikasi" : "Certifications"}
            </span>
            <span className="mt-1 block text-[var(--fg)]">
              {CERTIFICATES.length} Verified (HTB · Komdigi · Huawei)
            </span>
          </div>
          <div>
            <span className="block text-[10px] opacity-60">
              {lang === "id" ? "Komunitas" : "Communities"}
            </span>
            <span className="mt-1 block text-[var(--fg)]">
              UKM SoftDev &amp; GDGoC PENS
            </span>
          </div>
          <div className="md:text-right">
            <span className="block text-[10px] opacity-60">
              {lang === "id" ? "Fokus Utama" : "Core Focus"}
            </span>
            <span className="mt-1 block text-[var(--fg)]">
              IoT · Backend · Vision · NetSec
            </span>
          </div>
        </div>
      </section>

      <InstitutionMarquee items={MARQUEE_CREDENTIALS} />
    </>
  );
}
