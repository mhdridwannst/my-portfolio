"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, ChevronRight, X } from "lucide-react";
import { CASE_STUDIES, type CaseDomain, type CaseStudy } from "@/data/profile";
import { GitHubIcon } from "@/components/Icons";

type Filter = "Semua" | CaseDomain;

export function CaseStudySection() {
  const [activeFilter, setActiveFilter] = useState<Filter>("Semua");
  const [selected, setSelected] = useState<CaseStudy | null>(null);

  const filters: Filter[] = [
    "Semua",
    "Backend",
    "Computer Vision",
    "Signal & RF",
  ];

  const items =
    activeFilter === "Semua"
      ? CASE_STUDIES
      : CASE_STUDIES.filter((c) => c.domain === activeFilter);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    if (selected) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", onKeyDown);
    }
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selected]);

  return (
    <section id="projects" className="scroll-mt-24 py-20">
      {/* Header + Filter */}
      <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
        <div>
          <p className="text-sm font-medium text-blue-700">
            Studi Kasus Pilihan
          </p>
          <h2 className="mt-1.5 text-2xl font-semibold tracking-tight text-neutral-950 sm:text-3xl">
            Proyek Rekayasa &amp; Riset Terapan
          </h2>
          <p className="mt-2 max-w-xl text-sm text-neutral-600">
            Klik kartu mana pun untuk melihat arsitektur, latar belakang
            masalah, dan hasil evaluasi secara lengkap.
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5 rounded-xl border border-neutral-200 bg-white p-1 shadow-[0_1px_2px_rgba(0,0,0,0.02)]">
          {filters.map((filter) => {
            const active = activeFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                onClick={() => setActiveFilter(filter)}
                className={`cursor-pointer rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                  active
                    ? "bg-neutral-900 text-white"
                    : "text-neutral-600 hover:bg-neutral-100 hover:text-neutral-900"
                }`}
              >
                {filter}
              </button>
            );
          })}
        </div>
      </div>

      {/* Project Cards */}
      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {items.map((project) => (
          <div
            key={project.id}
            onClick={() => setSelected(project)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                setSelected(project);
              }
            }}
            className="group flex cursor-pointer flex-col justify-between rounded-2xl border border-neutral-200/90 bg-white p-6 shadow-[0_1px_2px_rgba(0,0,0,0.03)] transition-all duration-200 hover:-translate-y-0.5 hover:border-neutral-300 hover:shadow-[0_10px_30px_rgba(0,0,0,0.05)] sm:p-7"
          >
            <div>
              {/* Top Meta */}
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex items-center rounded-md bg-blue-50 px-2.5 py-1 text-xs font-medium text-blue-700">
                  {project.domain}
                </span>
                <span className="font-mono text-xs text-neutral-500">
                  {project.highlightMetric}
                </span>
              </div>

              {/* Title & Tagline */}
              <h3 className="mt-5 text-xl font-semibold tracking-tight text-neutral-950 transition-colors group-hover:text-blue-700">
                {project.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-neutral-600">
                {project.tagline}
              </p>

              {/* Clean Metric / Pipeline Snapshot */}
              <div className="mt-6 rounded-xl border border-neutral-100 bg-neutral-50/80 p-4">
                <div className="mb-3 flex items-center justify-between text-[11px] font-medium text-neutral-500">
                  <span>{project.visualData.label}</span>
                  <span className="font-mono">{project.year}</span>
                </div>
                <div className="space-y-2.5">
                  {project.visualData.bars.map((bar) => (
                    <div key={bar.name}>
                      <div className="mb-1 flex items-center justify-between text-xs">
                        <span className="text-neutral-700">{bar.name}</span>
                        <span className="font-mono text-[11px] font-medium text-neutral-500">
                          {bar.value}
                        </span>
                      </div>
                      <div className="h-1.5 w-full overflow-hidden rounded-full bg-neutral-200/80">
                        <div
                          className={`h-full rounded-full ${
                            bar.emphasis ? "bg-blue-600" : "bg-neutral-400"
                          }`}
                          style={{ width: `${bar.percent}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="mt-6 flex items-center justify-between gap-4 border-t border-neutral-100 pt-5">
              <div className="flex flex-wrap gap-1.5">
                {project.stack.slice(0, 4).map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md bg-neutral-100 px-2 py-0.5 font-mono text-[11px] text-neutral-700"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <span className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-neutral-900 transition-colors group-hover:text-blue-700">
                Detail
                <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Slide-Over Case Study Drawer */}
      {selected && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-neutral-950/40 backdrop-blur-[2px]"
          onClick={() => setSelected(null)}
        >
          <aside
            onClick={(e) => e.stopPropagation()}
            className="animate-drawer flex h-full w-full max-w-xl flex-col justify-between overflow-y-auto bg-white p-6 shadow-2xl sm:p-8"
          >
            <div>
              <div className="flex items-center justify-between border-b border-neutral-100 pb-4">
                <span className="rounded-md bg-blue-50 px-2.5 py-1 text-xs font-medium text-blue-700">
                  {selected.domain} · {selected.year}
                </span>
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  aria-label="Tutup detail proyek"
                  className="cursor-pointer rounded-lg p-1.5 text-neutral-500 transition-colors hover:bg-neutral-100 hover:text-neutral-900"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <h3 className="mt-6 text-2xl font-semibold tracking-tight text-neutral-950">
                {selected.title}
              </h3>
              <p className="mt-2 font-mono text-xs text-blue-700">
                {selected.highlightMetric}
              </p>

              <div className="mt-8 space-y-6 text-sm leading-relaxed text-neutral-600">
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-neutral-900">
                    Latar Belakang Masalah
                  </h4>
                  <p className="mt-2">{selected.problem}</p>
                </div>

                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-neutral-900">
                    Pendekatan &amp; Arsitektur Teknis
                  </h4>
                  <p className="mt-2">{selected.approach}</p>
                </div>

                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-neutral-900">
                    Hasil &amp; Capaian Utama
                  </h4>
                  <ul className="mt-2.5 space-y-2">
                    {selected.outcomes.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-neutral-900">
                    Teknologi yang Digunakan
                  </h4>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {selected.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-neutral-200 bg-neutral-50 px-2.5 py-1 font-mono text-xs text-neutral-800"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-10 flex items-center justify-between gap-3 border-t border-neutral-100 pt-6">
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="cursor-pointer rounded-lg border border-neutral-200 px-4 py-2.5 text-sm font-medium text-neutral-700 hover:bg-neutral-50"
              >
                Tutup
              </button>
              <a
                href={selected.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-neutral-900 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-blue-700"
              >
                <GitHubIcon className="h-4 w-4" />
                Buka di GitHub
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </aside>
        </div>
      )}
    </section>
  );
}
