"use client";

import { useEffect, useState } from "react";
import { ArrowRight, ArrowUpRight, Layers, X } from "lucide-react";
import {
  FEATURED_PROJECTS,
  type FeaturedProject,
  type ProjectDomain,
} from "@/data/profile";
import { GitHubIcon } from "@/components/Icons";

type FilterType = "Semua" | ProjectDomain;

function ProjectPreview({ project }: { project: FeaturedProject }) {
  const [imgFailed, setImgFailed] = useState(!project.imageUrl);

  if (!imgFailed && project.imageUrl) {
    return (
      <div className="relative h-44 w-full overflow-hidden rounded-xl border border-zinc-200/80 bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-950">
        <img
          src={project.imageUrl}
          alt={project.title}
          onError={() => setImgFailed(true)}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
    );
  }

  // Fallback elegan: diagram alur arsitektur nyata (bukan progress bar palsu)
  return (
    <div className="flex h-44 flex-col justify-between rounded-xl border border-zinc-200/80 bg-zinc-50/90 p-4 dark:border-zinc-800/90 dark:bg-[#0B0B0E]">
      <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
        <span className="flex items-center gap-1.5">
          <Layers className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400" />
          System Architecture Flow
        </span>
        <span>{project.year}</span>
      </div>

      <div className="flex flex-wrap items-center gap-1.5">
        {project.pipelineNodes.map((node, i) => (
          <div key={node} className="flex items-center gap-1.5">
            <span className="rounded-lg border border-zinc-200 bg-white px-2.5 py-1.5 font-mono text-[11px] font-medium text-zinc-800 shadow-2xs dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200">
              {node}
            </span>
            {i < project.pipelineNodes.length - 1 && (
              <ArrowRight className="h-3 w-3 shrink-0 text-blue-600 dark:text-blue-400" />
            )}
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between border-t border-zinc-200/70 pt-2.5 font-mono text-[11px] text-zinc-500 dark:border-zinc-800/80 dark:text-zinc-400">
        <span>{project.role}</span>
        <span className="text-blue-600 dark:text-blue-400">
          {project.keyMetric}
        </span>
      </div>
    </div>
  );
}

export function ProjectsShowcase() {
  const [filter, setFilter] = useState<FilterType>("Semua");
  const [selected, setSelected] = useState<FeaturedProject | null>(null);

  const filters: FilterType[] = [
    "Semua",
    "IoT & Backend",
    "Vision & DSP",
    "Web & App",
  ];

  const items =
    filter === "Semua"
      ? FEATURED_PROJECTS
      : FEATURED_PROJECTS.filter((p) => p.domain === filter);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    if (selected) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", onKey);
    }
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [selected]);

  return (
    <section id="projects" className="scroll-mt-24 py-20">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <span className="font-mono text-xs font-medium uppercase tracking-wider text-blue-600 dark:text-blue-400">
            Selected Work
          </span>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl dark:text-white">
            Proyek &amp; Studi Kasus Pilihan
          </h2>
          <p className="mt-2 max-w-xl text-sm text-zinc-600 dark:text-zinc-400">
            Mencakup telemetri IoT, riset Computer Vision, pemrosesan sinyal,
            hingga pengembangan aplikasi web tim. Klik kartu untuk membedah
            arsitekturnya.
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap gap-1.5 rounded-2xl border border-zinc-200 bg-white p-1.5 dark:border-zinc-800 dark:bg-zinc-900/70">
          {filters.map((item) => {
            const active = filter === item;
            return (
              <button
                key={item}
                type="button"
                onClick={() => setFilter(item)}
                className={`cursor-pointer rounded-xl px-3.5 py-1.5 text-xs font-medium transition-colors ${
                  active
                    ? "bg-zinc-900 text-white dark:bg-white dark:text-zinc-950"
                    : "text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white"
                }`}
              >
                {item}
              </button>
            );
          })}
        </div>
      </div>

      {/* Bento Grid: proyek pertama tampil lebih menonjol di desktop saat filter "Semua" */}
      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {items.map((project, idx) => {
          const isLead = filter === "Semua" && idx === 0;
          return (
            <article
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
              className={`group flex cursor-pointer flex-col justify-between rounded-3xl border border-zinc-200/90 bg-white p-6 transition-all duration-200 hover:-translate-y-1 hover:border-blue-500/40 hover:shadow-[0_18px_40px_rgba(15,23,42,0.07)] dark:border-zinc-800/90 dark:bg-[#111114] dark:hover:border-blue-500/50 dark:hover:shadow-[0_18px_40px_rgba(0,0,0,0.4)] ${
                isLead ? "md:col-span-2 md:grid md:grid-cols-12 md:gap-8" : ""
              }`}
            >
              <div className={isLead ? "md:col-span-6" : ""}>
                <ProjectPreview project={project} />
              </div>

              <div
                className={`flex flex-col justify-between ${
                  isLead ? "mt-6 md:col-span-6 md:mt-0" : "mt-5 flex-1"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-lg bg-blue-50 px-2.5 py-1 text-xs font-medium text-blue-700 dark:bg-blue-500/10 dark:text-blue-400">
                      {project.domain}
                    </span>
                    <span className="inline-flex items-center gap-1 font-mono text-xs text-zinc-500 transition-colors group-hover:text-blue-600 dark:text-zinc-400 dark:group-hover:text-blue-400">
                      Bedah Kasus
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-xl font-semibold tracking-tight text-zinc-950 transition-colors group-hover:text-blue-600 sm:text-2xl dark:text-white dark:group-hover:text-blue-400">
                    {project.title}
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                    {project.tagline}
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap gap-1.5 border-t border-zinc-100 pt-4 dark:border-zinc-800/80">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md bg-zinc-100 px-2 py-0.5 font-mono text-[11px] text-zinc-700 dark:bg-zinc-800/80 dark:text-zinc-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Case Study Slide-Over Drawer */}
      {selected && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-black/55 backdrop-blur-xs"
          onClick={() => setSelected(null)}
        >
          <aside
            onClick={(e) => e.stopPropagation()}
            className="animate-drawer flex h-full w-full max-w-xl flex-col justify-between overflow-y-auto border-l border-zinc-200 bg-white p-6 shadow-2xl sm:p-8 dark:border-zinc-800 dark:bg-[#0D0D10]"
          >
            <div>
              <div className="flex items-center justify-between border-b border-zinc-200 pb-4 dark:border-zinc-800">
                <div className="flex items-center gap-2">
                  <span className="rounded-lg bg-blue-50 px-2.5 py-1 text-xs font-medium text-blue-700 dark:bg-blue-500/10 dark:text-blue-400">
                    {selected.domain}
                  </span>
                  <span className="font-mono text-xs text-zinc-500">
                    {selected.year}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  aria-label="Tutup detail"
                  className="cursor-pointer rounded-lg p-1.5 text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900 dark:hover:bg-zinc-800 dark:hover:text-white"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <h3 className="mt-6 font-display text-2xl font-bold tracking-tight text-zinc-950 dark:text-white">
                {selected.title}
              </h3>
              <p className="mt-1.5 font-mono text-xs text-blue-600 dark:text-blue-400">
                {selected.role} · {selected.keyMetric}
              </p>

              {/* Architecture Flow Strip */}
              <div className="mt-6 flex flex-wrap items-center gap-1.5 rounded-2xl border border-zinc-200 bg-zinc-50 p-4 dark:border-zinc-800 dark:bg-zinc-900/60">
                {selected.pipelineNodes.map((node, i) => (
                  <div key={node} className="flex items-center gap-1.5">
                    <span className="rounded-md bg-white px-2.5 py-1 font-mono text-xs font-medium text-zinc-800 shadow-2xs dark:bg-zinc-950 dark:text-zinc-200">
                      {node}
                    </span>
                    {i < selected.pipelineNodes.length - 1 && (
                      <ArrowRight className="h-3 w-3 text-blue-500" />
                    )}
                  </div>
                ))}
              </div>

              <div className="mt-7 space-y-6 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
                <div>
                  <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-zinc-950 dark:text-white">
                    Masalah &amp; Konteks
                  </h4>
                  <p className="mt-2">{selected.problem}</p>
                </div>

                <div>
                  <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-zinc-950 dark:text-white">
                    Pendekatan Teknis
                  </h4>
                  <p className="mt-2">{selected.solution}</p>
                </div>

                <div>
                  <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-zinc-950 dark:text-white">
                    Kontribusi &amp; Hasil Utama
                  </h4>
                  <ul className="mt-2.5 space-y-2">
                    {selected.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600 dark:bg-blue-400" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-zinc-950 dark:text-white">
                    Tech Stack
                  </h4>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {selected.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-zinc-200 bg-zinc-50 px-2.5 py-1 font-mono text-xs text-zinc-800 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-10 flex items-center justify-between gap-3 border-t border-zinc-200 pt-6 dark:border-zinc-800">
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="cursor-pointer rounded-xl border border-zinc-200 px-4 py-2.5 text-sm font-medium text-zinc-700 hover:bg-zinc-100 dark:border-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-800"
              >
                Tutup
              </button>
              <a
                href={selected.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
              >
                <GitHubIcon className="h-4 w-4" />
                Lihat di GitHub
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </aside>
        </div>
      )}
    </section>
  );
}
