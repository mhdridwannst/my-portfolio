"use client";

import { useState } from "react";
import { Award, Building2, GraduationCap, Users } from "lucide-react";
import {
  CERTIFICATIONS,
  EDUCATION,
  ORGANIZATIONS,
  type CertCategory,
} from "@/data/profile";

type CertFilter = "Semua" | CertCategory;

export function CredentialsSection() {
  const [certFilter, setCertFilter] = useState<CertFilter>("Semua");

  const filteredCerts =
    certFilter === "Semua"
      ? CERTIFICATIONS
      : CERTIFICATIONS.filter((c) => c.category === certFilter);

  return (
    <section id="credentials" className="scroll-mt-24 py-20">
      <div className="mb-12">
        <span className="font-mono text-xs font-medium uppercase tracking-wider text-blue-600 dark:text-blue-400">
          Track Record &amp; Kredensial
        </span>
        <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl dark:text-white">
          Pendidikan, Organisasi &amp; Sertifikasi
        </h2>
      </div>

      <div className="grid gap-10 lg:grid-cols-12">
        {/* Left: Education & Campus Organizations */}
        <div className="space-y-8 lg:col-span-6">
          {/* Education */}
          <div className="rounded-3xl border border-zinc-200/90 bg-white p-6 dark:border-zinc-800/90 dark:bg-[#111114]">
            <div className="flex items-center gap-2.5 text-sm font-semibold text-zinc-950 dark:text-white">
              <GraduationCap className="h-5 w-5 text-blue-600 dark:text-blue-400" />
              Pendidikan
            </div>

            <div className="mt-6 space-y-6 border-l border-zinc-200 pl-5 dark:border-zinc-800">
              {EDUCATION.map((edu) => (
                <div key={edu.institution} className="relative">
                  <span className="absolute -left-[25px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-blue-600 bg-white dark:border-blue-400 dark:bg-[#111114]" />
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-display text-base font-semibold text-zinc-950 dark:text-white">
                      {edu.institution}
                    </h3>
                    <span className="font-mono text-xs text-zinc-500">
                      {edu.period}
                    </span>
                  </div>
                  <p className="mt-0.5 text-sm font-medium text-blue-600 dark:text-blue-400">
                    {edu.program}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                    {edu.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Organizations */}
          <div className="rounded-3xl border border-zinc-200/90 bg-white p-6 dark:border-zinc-800/90 dark:bg-[#111114]">
            <div className="flex items-center gap-2.5 text-sm font-semibold text-zinc-950 dark:text-white">
              <Users className="h-5 w-5 text-blue-600 dark:text-blue-400" />
              Organisasi &amp; Komunitas Kampus
            </div>

            <div className="mt-5 divide-y divide-zinc-100 dark:divide-zinc-800/80">
              {ORGANIZATIONS.map((item) => (
                <div key={item.org} className="py-4 first:pt-0 last:pb-0">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-sm font-semibold text-zinc-950 dark:text-white">
                      {item.org}
                    </h3>
                    <span className="font-mono text-[11px] text-zinc-500">
                      {item.period}
                    </span>
                  </div>
                  <p className="mt-0.5 text-xs font-medium text-blue-600 dark:text-blue-400">
                    {item.role}
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                    {item.summary}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Filterable Verified Certifications */}
        <div className="lg:col-span-6">
          <div className="h-full rounded-3xl border border-zinc-200/90 bg-white p-6 dark:border-zinc-800/90 dark:bg-[#111114]">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div className="flex items-center gap-2.5 text-sm font-semibold text-zinc-950 dark:text-white">
                <Award className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                Sertifikasi &amp; Pelatihan ({CERTIFICATIONS.length})
              </div>

              <div className="flex flex-wrap gap-1 rounded-xl border border-zinc-200 bg-zinc-50 p-1 dark:border-zinc-800 dark:bg-zinc-900">
                {(
                  [
                    "Semua",
                    "Networking & Security",
                    "Dev, AI & Career",
                  ] as CertFilter[]
                ).map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setCertFilter(tab)}
                    className={`cursor-pointer rounded-lg px-2.5 py-1 text-[11px] font-medium transition-colors ${
                      certFilter === tab
                        ? "bg-zinc-900 text-white dark:bg-white dark:text-zinc-950"
                        : "text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white"
                    }`}
                  >
                    {tab === "Networking & Security"
                      ? "Network & Sec"
                      : tab === "Dev, AI & Career"
                        ? "Dev & AI"
                        : "Semua"}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-6 space-y-3">
              {filteredCerts.map((cert) => (
                <div
                  key={`${cert.title}-${cert.issuer}`}
                  className="flex items-start justify-between gap-4 rounded-2xl border border-zinc-100 bg-zinc-50/70 p-4 transition-colors hover:border-blue-500/30 dark:border-zinc-800/80 dark:bg-zinc-900/50"
                >
                  <div>
                    <h3 className="text-sm font-semibold leading-snug text-zinc-900 dark:text-zinc-100">
                      {cert.title}
                    </h3>
                    <div className="mt-1 flex items-center gap-1.5 text-xs text-zinc-500 dark:text-zinc-400">
                      <Building2 className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400" />
                      <span>{cert.issuer}</span>
                    </div>
                  </div>
                  <span className="shrink-0 rounded-md border border-zinc-200 bg-white px-2 py-0.5 font-mono text-[11px] text-zinc-600 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-400">
                    {cert.year}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
