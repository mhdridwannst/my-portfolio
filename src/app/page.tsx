import { Suspense } from "react";
import { ArrowUpRight, Download, Mail, ShieldCheck } from "lucide-react";
import { PROFILE, SKILL_PILLARS, TRUST_ANCHORS } from "@/data/profile";
import { CopyEmailButton } from "@/components/CopyEmailButton";
import { CredentialsSection } from "@/components/CredentialsSection";
import { GitHubRepos } from "@/components/GitHubRepos";
import { GitHubIcon, LinkedInIcon, WhatsAppIcon } from "@/components/Icons";
import { Navbar } from "@/components/Navbar";
import { PortraitCard } from "@/components/PortraitCard";
import { ProjectsShowcase } from "@/components/ProjectsShowcase";
import { Reveal } from "@/components/Reveal";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#F7F8FA] text-zinc-900 dark:bg-[#09090B] dark:text-zinc-100">
      <Navbar />

      {/* Hero Section with Subtle Ambient Top Depth */}
      <div className="bg-subtle-dots relative overflow-hidden border-b border-zinc-200/80 dark:border-zinc-800/80">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 -top-40 mx-auto h-80 max-w-3xl rounded-full bg-blue-600/10 blur-3xl dark:bg-blue-600/15"
        />

        <section className="relative mx-auto grid max-w-6xl items-center gap-12 px-6 py-16 md:py-24 lg:grid-cols-12">
          {/* Left: High-Value Positioning */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white/90 px-3.5 py-1.5 text-xs font-medium text-zinc-700 shadow-2xs backdrop-blur-sm dark:border-zinc-800 dark:bg-zinc-900/90 dark:text-zinc-300">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              {PROFILE.availability}
            </div>

            <h1 className="mt-6 font-display text-4xl leading-[1.08] font-bold tracking-tight text-zinc-950 sm:text-5xl lg:text-[3.5rem] dark:text-white">
              Menghubungkan{" "}
              <span className="text-blue-600 dark:text-blue-400">
                IoT, Jaringan &amp; Backend
              </span>{" "}
              menjadi sistem yang siap dipakai.
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-zinc-600 sm:text-lg dark:text-zinc-400">
              Saya{" "}
              <strong className="font-semibold text-zinc-950 dark:text-white">
                {PROFILE.name}
              </strong>
              , mahasiswa{" "}
              <strong className="font-semibold text-zinc-950 dark:text-white">
                D4 Teknik Telekomunikasi Semester 6
              </strong>{" "}
              di{" "}
              <strong className="font-semibold text-zinc-950 dark:text-white">
                Politeknik Elektronika Negeri Surabaya (PENS)
              </strong>
              . Berpengalaman membangun telemetri IoT (ESP32, MQTT, Go),
              pipeline Computer Vision &amp; pemrosesan sinyal, serta
              tersertifikasi di bidang Jaringan &amp; Keamanan Siber.
            </p>

            {/* Primary Conversion Funnel */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-xl bg-zinc-950 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-600 dark:bg-white dark:text-zinc-950 dark:hover:bg-blue-500 dark:hover:text-white"
              >
                Eksplorasi Proyek
                <ArrowUpRight className="h-4 w-4" />
              </a>

              <a
                href={PROFILE.cvUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-zinc-200 bg-white px-4 py-3 text-sm font-medium text-zinc-800 transition-colors hover:border-zinc-300 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:border-zinc-700 dark:hover:bg-zinc-800"
              >
                <Download className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                Unduh CV
              </a>

              <CopyEmailButton email={PROFILE.email} />
            </div>

            {/* Social Proof Links */}
            <div className="mt-8 flex flex-wrap items-center gap-5 text-sm text-zinc-500 dark:text-zinc-400">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 transition-colors hover:text-zinc-950 dark:hover:text-white"
              >
                <GitHubIcon className="h-4 w-4" />
                <span>@{PROFILE.githubUsername}</span>
              </a>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 transition-colors hover:text-zinc-950 dark:hover:text-white"
              >
                <LinkedInIcon className="h-4 w-4" />
                <span>LinkedIn</span>
              </a>
              <a
                href={PROFILE.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 transition-colors hover:text-zinc-950 dark:hover:text-white"
              >
                <WhatsAppIcon className="h-4 w-4" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Right: Owner Portrait Frame */}
          <div className="lg:col-span-5">
            <PortraitCard />
          </div>
        </section>
      </div>

      {/* Institutional & Certification Trust Bar */}
      <div className="border-b border-zinc-200/80 bg-white dark:border-zinc-800/80 dark:bg-[#0D0D10]">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-8 gap-y-3 px-6 py-4">
          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-zinc-400">
            <ShieldCheck className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400" />
            Afiliasi &amp; Sertifikasi
          </span>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-zinc-600 dark:text-zinc-400">
            {TRUST_ANCHORS.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
        </div>
      </div>

      <main className="mx-auto max-w-6xl px-6">
        {/* Featured Case Studies */}
        <Reveal>
          <ProjectsShowcase />
        </Reveal>

        <hr className="border-zinc-200/80 dark:border-zinc-800/80" />

        {/* Live Curated GitHub Repositories */}
        <Reveal>
          <section id="github" className="scroll-mt-24 py-20">
            <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <span className="font-mono text-xs font-medium uppercase tracking-wider text-blue-600 dark:text-blue-400">
                  Open Source Activity
                </span>
                <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl dark:text-white">
                  Repositori GitHub Terkurasi
                </h2>
                <p className="mt-2 max-w-xl text-sm text-zinc-600 dark:text-zinc-400">
                  Diambil langsung dari GitHub{" "}
                  <span className="font-mono text-zinc-900 dark:text-zinc-200">
                    @{PROFILE.githubUsername}
                  </span>{" "}
                  dan disaring untuk menampilkan karya teknis yang paling
                  relevan.
                </p>
              </div>

              <a
                href={`${PROFILE.githubUrl}?tab=repositories`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-zinc-700 transition-colors hover:text-blue-600 dark:text-zinc-300 dark:hover:text-blue-400"
              >
                Semua Repositori
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>

            <Suspense
              fallback={
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {[1, 2, 3].map((n) => (
                    <div
                      key={n}
                      className="h-44 animate-pulse rounded-2xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-[#111114]"
                    />
                  ))}
                </div>
              }
            >
              <GitHubRepos />
            </Suspense>
          </section>
        </Reveal>

        <hr className="border-zinc-200/80 dark:border-zinc-800/80" />

        {/* Education, Campus Organizations & 9 Verified Certifications */}
        <Reveal>
          <CredentialsSection />
        </Reveal>

        <hr className="border-zinc-200/80 dark:border-zinc-800/80" />

        {/* Technical Capabilities (5 Real Pillars from CV) */}
        <Reveal>
          <section id="skills" className="scroll-mt-24 py-20">
            <div className="mb-10">
              <span className="font-mono text-xs font-medium uppercase tracking-wider text-blue-600 dark:text-blue-400">
                Technical Matrix
              </span>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl dark:text-white">
                Keahlian Teknis Lintas Domain
              </h2>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {SKILL_PILLARS.map((pillar) => (
                <div
                  key={pillar.title}
                  className="rounded-3xl border border-zinc-200/90 bg-white p-6 dark:border-zinc-800/90 dark:bg-[#111114]"
                >
                  <h3 className="font-display text-base font-semibold text-zinc-950 dark:text-white">
                    {pillar.title}
                  </h3>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {pillar.items.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-lg border border-zinc-200 bg-zinc-50 px-2.5 py-1 font-mono text-xs text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}

              {/* Languages & Soft Skills Card */}
              <div className="rounded-3xl border border-blue-600/20 bg-blue-50/60 p-6 dark:border-blue-500/20 dark:bg-blue-950/20">
                <h3 className="font-display text-base font-semibold text-zinc-950 dark:text-white">
                  Bahasa &amp; Kolaborasi
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                  Terbiasa bekerja dalam tim lintas peran (Hacker/Developer,
                  Humas organisasi, dan tim riset praktikum).
                </p>
                <div className="mt-4 space-y-1.5 font-mono text-xs text-zinc-800 dark:text-zinc-200">
                  <div>• Bahasa Indonesia — Penutur Asli</div>
                  <div>• Bahasa Inggris — Menengah (Intermediate)</div>
                </div>
              </div>
            </div>
          </section>
        </Reveal>

        {/* High-Conversion Contact Section */}
        <Reveal>
          <section id="contact" className="scroll-mt-24 pb-20">
            <div className="relative overflow-hidden rounded-3xl border border-zinc-200 bg-zinc-950 px-6 py-12 text-white sm:px-12 sm:py-16 dark:border-zinc-800 dark:bg-[#111114]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-blue-600/20 blur-3xl"
              />

              <div className="relative grid items-center gap-8 lg:grid-cols-12">
                <div className="lg:col-span-7">
                  <span className="font-mono text-xs uppercase tracking-wider text-blue-400">
                    Open for Kerja Praktik / Internship
                  </span>
                  <h2 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-4xl">
                    Mari berdiskusi soal peluang magang atau kolaborasi teknis.
                  </h2>
                  <p className="mt-3 max-w-xl text-sm leading-relaxed text-zinc-400">
                    Tersedia untuk Kerja Praktik (KP) dan magang di bidang
                    Backend Engineering, Network Engineering, IoT / Embedded
                    System, Computer Vision, maupun Cybersecurity.
                  </p>
                </div>

                <div className="flex flex-col gap-3 sm:flex-row lg:col-span-5 lg:flex-col lg:items-end">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-500"
                  >
                    <Mail className="h-4 w-4" />
                    {PROFILE.email}
                  </a>

                  <div className="flex flex-wrap items-center gap-2.5">
                    <a
                      href={PROFILE.whatsappUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl border border-zinc-700 bg-zinc-900 px-4 py-2.5 text-sm font-medium text-zinc-100 transition-colors hover:bg-zinc-800"
                    >
                      <WhatsAppIcon className="h-4 w-4 text-emerald-400" />
                      WhatsApp
                    </a>
                    <a
                      href={PROFILE.linkedinUrl}
                      target="_blank"
                      rel="noreferrer"
                      aria-label="LinkedIn"
                      className="rounded-xl border border-zinc-700 bg-zinc-900 p-2.5 text-zinc-200 transition-colors hover:bg-zinc-800"
                    >
                      <LinkedInIcon className="h-4 w-4" />
                    </a>
                    <a
                      href={PROFILE.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      aria-label="GitHub"
                      className="rounded-xl border border-zinc-700 bg-zinc-900 p-2.5 text-zinc-200 transition-colors hover:bg-zinc-800"
                    >
                      <GitHubIcon className="h-4 w-4" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </Reveal>
      </main>

      {/* Footer */}
      <footer className="border-t border-zinc-200/80 bg-white dark:border-zinc-800/80 dark:bg-[#0D0D10]">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-6 py-6 text-xs text-zinc-500 sm:flex-row dark:text-zinc-400">
          <p>
            © 2026 {PROFILE.name} — {PROFILE.campus}.
          </p>
          <p className="font-mono">
            Tekan{" "}
            <kbd className="rounded border border-zinc-300 px-1.5 py-0.5 dark:border-zinc-700">
              Ctrl K
            </kbd>{" "}
            untuk navigasi cepat
          </p>
        </div>
      </footer>
    </div>
  );
}
