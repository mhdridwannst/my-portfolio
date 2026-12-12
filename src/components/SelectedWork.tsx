"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  X,
} from "lucide-react";
import {
  PROJECTS,
  pickLang,
  type ProjectCategory,
  type ProjectItem,
} from "@/data/profile";
import { GitHubIcon } from "@/components/Icons";
import { useLanguage } from "@/components/LanguageProvider";

type ProjectFilter = "Semua" | ProjectCategory;

function ProjectPreview({
  project,
  images,
  onZoom,
}: {
  project: ProjectItem;
  images: string[];
  onZoom: (src: string, title: string) => void;
}) {
  const { lang } = useLanguage();
  const [slide, setSlide] = useState(0);
  const title = pickLang(project.title, lang);

  if (!images.length) {
    return (
      <div className="flex h-full flex-col justify-center gap-3 bg-[var(--surface)] p-5 sm:p-7">
        <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--fg-muted)]">
          {lang === "id" ? "Alur proyek" : "Project flow"} · {project.index}
        </p>
        <div className="grid gap-2 sm:grid-cols-2">
          {project.architecture.map((step, index) => (
            <div
              key={step}
              className="flex items-start gap-3 rounded border border-[var(--line)] bg-[var(--elevated)] p-3 text-sm"
            >
              <span className="font-mono text-xs text-[var(--accent)]">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span>{step}</span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  const currentImage = images[slide] ?? images[0];

  return (
    <div className="group relative h-full bg-[var(--surface)]">
      <AnimatePresence mode="wait">
        <motion.img
          key={currentImage}
          src={currentImage}
          alt={title}
          onClick={() => onZoom(currentImage, title)}
          initial={{ opacity: 0.7 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0.7 }}
          transition={{ duration: 0.18 }}
          className="h-full w-full cursor-zoom-in object-contain"
        />
      </AnimatePresence>

      <div className="absolute right-3 bottom-3 flex items-center gap-2">
        {images.length > 1 && (
          <div className="flex items-center gap-1 rounded bg-black/75 p-1 text-white">
            <button
              type="button"
              aria-label={lang === "id" ? "Foto sebelumnya" : "Previous image"}
              onClick={() =>
                setSlide((previous) =>
                  previous === 0 ? images.length - 1 : previous - 1,
                )
              }
              className="rounded p-1 hover:bg-white/15"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <span className="px-1 font-mono text-[10px]">
              {slide + 1}/{images.length}
            </span>
            <button
              type="button"
              aria-label={lang === "id" ? "Foto berikutnya" : "Next image"}
              onClick={() => setSlide((previous) => (previous + 1) % images.length)}
              className="rounded p-1 hover:bg-white/15"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        )}
        <button
          type="button"
          onClick={() => onZoom(currentImage, title)}
          className="inline-flex items-center gap-1.5 rounded bg-black/75 px-3 py-2 text-xs font-medium text-white transition-colors hover:bg-black"
        >
          <Maximize2 className="h-3.5 w-3.5" />
          {lang === "id" ? "Perbesar" : "Enlarge"}
        </button>
      </div>
    </div>
  );
}

export function SelectedWork({
  projectImages,
}: {
  projectImages: Record<string, string[]>;
}) {
  const { lang } = useLanguage();
  const [filter, setFilter] = useState<ProjectFilter>("Semua");
  const [showAllProjects, setShowAllProjects] = useState(false);
  const [showFeaturedFlow, setShowFeaturedFlow] = useState(false);
  const [activeFlowStep, setActiveFlowStep] = useState(0);
  const [drawer, setDrawer] = useState<ProjectItem | null>(null);
  const [zoomPhoto, setZoomPhoto] = useState<{
    src: string;
    title: string;
  } | null>(null);

  const filters: ProjectFilter[] = [
    "Semua",
    "IoT & Backend",
    "Vision & DSP",
    "Web App",
  ];
  const featuredProject =
    PROJECTS.find((project) => project.id === "iot-dashboard") ?? null;
  const filteredProjects =
    filter === "Semua"
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === filter);
  const projects = filteredProjects.filter(
    (project) => project.id !== featuredProject?.id,
  );
  const displayedProjects = showAllProjects ? projects : projects.slice(0, 2);
  const showFeaturedProject =
    featuredProject !== null &&
    (filter === "Semua" || filter === featuredProject.category);
  const categoryLabel = (category: ProjectCategory) => {
    if (lang === "en") return category;
    if (category === "Vision & DSP") return "Visi & DSP";
    if (category === "Web App") return "Aplikasi Web";
    return "IoT & Backend";
  };
  const filterLabel = (option: ProjectFilter) =>
    option === "Semua" && lang === "en"
      ? "All"
      : option === "Semua"
        ? "Semua"
        : categoryLabel(option);
  const flowStageLabels =
    lang === "id"
      ? ["Sensor", "Jalur data", "Backend Go", "Dashboard"]
      : ["Sensor", "Transport", "Go backend", "Dashboard"];

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setZoomPhoto(null);
        setDrawer(null);
      }
    };

    if (drawer || zoomPhoto) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", onKeyDown);
    }

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [drawer, zoomPhoto]);

  return (
    <section
      id="work"
      className="scroll-mt-24 border-t border-[var(--line)] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8 md:px-12">
        <div className="flex flex-col justify-between gap-6 border-b border-[var(--line-strong)] pb-6 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-[var(--accent)]">
              01 / {lang === "id" ? "Karya pilihan" : "Selected work"}
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.045em] sm:text-4xl">
              {lang === "id" ? "Proyek & studi kasus" : "Projects & case studies"}
            </h2>
          </div>

          <div
            role="group"
            aria-label={lang === "id" ? "Filter proyek" : "Filter projects"}
            className="flex flex-wrap gap-2"
          >
            {filters.map((option) => (
              <button
                key={option}
                type="button"
                aria-pressed={filter === option}
                onClick={() => {
                  setFilter(option);
                  setShowAllProjects(false);
                }}
                className={`rounded-md px-3 py-2 text-xs font-medium transition-colors ${
                  filter === option
                    ? "bg-[var(--fg)] text-[var(--bg)]"
                    : "border border-[var(--line)] text-[var(--fg-muted)] hover:text-[var(--fg)]"
                }`}
              >
                {filterLabel(option)}
              </button>
            ))}
          </div>
        </div>

        {showFeaturedProject && featuredProject && (
          <article className="mt-8 overflow-hidden rounded-lg border border-[var(--line-strong)] bg-[var(--elevated)]">
            <div className="grid lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]">
              <div className="aspect-[16/11] overflow-hidden border-b border-[var(--line)] lg:aspect-auto lg:border-r lg:border-b-0">
                <ProjectPreview
                  project={featuredProject}
                  images={projectImages[featuredProject.id] ?? []}
                  onZoom={(src, title) => setZoomPhoto({ src, title })}
                />
              </div>

              <div className="flex flex-col p-5 sm:p-7 lg:p-8">
                <p className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--accent)]">
                  {lang === "id"
                    ? "Proyek unggulan · Sistem IoT"
                    : "Featured project · IoT system"}
                </p>
                <h3 className="mt-3 font-display text-2xl font-bold tracking-[-0.035em] sm:text-3xl">
                  {pickLang(featuredProject.title, lang)}
                </h3>
                <p className="mt-2 font-mono text-[11px] text-[var(--fg-muted)]">
                  {pickLang(featuredProject.role, lang)} · {featuredProject.year}
                </p>
                <p className="mt-3 text-sm leading-6 text-[var(--fg-muted)]">
                  {pickLang(featuredProject.summary, lang)}
                </p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {featuredProject.stack.slice(0, 5).map((technology) => (
                    <span
                      key={technology}
                      className="rounded border border-[var(--line)] bg-[var(--surface)] px-2 py-1 font-mono text-[10px] text-[var(--fg-muted)]"
                    >
                      {technology}
                    </span>
                  ))}
                </div>

                <div className="mt-6">
                  <button
                    type="button"
                    aria-expanded={showFeaturedFlow}
                    onClick={() =>
                      setShowFeaturedFlow((showFlow) => !showFlow)
                    }
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--fg)] transition-colors hover:text-[var(--accent)]"
                  >
                    {lang === "id"
                      ? "Jelajahi alur sistem"
                      : "Explore the system flow"}
                    <ChevronDown
                      className={`h-4 w-4 transition-transform ${
                        showFeaturedFlow ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {showFeaturedFlow && (
                    <div className="mt-3">
                      <div
                        role="group"
                        aria-label={
                          lang === "id"
                            ? "Tahapan alur sistem"
                            : "System flow steps"
                        }
                        className="grid grid-cols-2 gap-2"
                      >
                        {featuredProject.architecture.map((step, index) => (
                          <button
                            key={step}
                            type="button"
                            aria-pressed={activeFlowStep === index}
                            onClick={() => setActiveFlowStep(index)}
                            className={`rounded-md border p-3 text-left transition-colors ${
                              activeFlowStep === index
                                ? "border-[var(--accent)] bg-[var(--accent-soft)]"
                                : "border-[var(--line)] bg-[var(--surface)] hover:border-[var(--line-strong)]"
                            }`}
                          >
                            <span className="block font-mono text-[10px] text-[var(--accent)]">
                              {String(index + 1).padStart(2, "0")} ·{" "}
                              {flowStageLabels[index]}
                            </span>
                          </button>
                        ))}
                      </div>
                      <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                        <p
                          aria-live="polite"
                          className="min-h-10 border-l-2 border-[var(--accent)] pl-3 text-sm leading-5 text-[var(--fg-muted)]"
                        >
                          {featuredProject.architecture[activeFlowStep]}
                        </p>
                        <button
                          type="button"
                          onClick={() =>
                            setActiveFlowStep(
                              (current) =>
                                (current + 1) %
                                featuredProject.architecture.length,
                            )
                          }
                          className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--accent)] hover:underline"
                        >
                          {lang === "id" ? "Lanjutkan alur" : "Next step"}
                          <ArrowRight className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  )}
                </div>

                <div className="mt-auto flex flex-wrap items-center gap-4 border-t border-[var(--line)] pt-5">
                  <button
                    type="button"
                    onClick={() => setDrawer(featuredProject)}
                    className="text-sm font-semibold underline decoration-[var(--line-strong)] underline-offset-4 transition-colors hover:text-[var(--accent)]"
                  >
                    {lang === "id" ? "Baca studi kasus" : "Read case study"}
                  </button>
                  <a
                    href={featuredProject.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm text-[var(--fg-muted)] transition-colors hover:text-[var(--fg)]"
                  >
                    <GitHubIcon className="h-4 w-4" />
                    GitHub
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </article>
        )}

        {projects.length > 0 && (
          <div className="mt-8">
            <div className="grid gap-5 md:grid-cols-2">
              {displayedProjects.map((project) => (
                <article
                  key={project.id}
                  className="overflow-hidden rounded-lg border border-[var(--line)] bg-[var(--elevated)]"
                >
                  <div className="aspect-[16/10] overflow-hidden border-b border-[var(--line)]">
                    <ProjectPreview
                      project={project}
                      images={projectImages[project.id] ?? []}
                      onZoom={(src, title) => setZoomPhoto({ src, title })}
                    />
                  </div>

                  <div className="p-5 sm:p-6">
                    <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-[var(--fg-muted)]">
                      <span>{categoryLabel(project.category)}</span>
                      <span>{project.year}</span>
                    </div>
                    <h3 className="mt-3 font-display text-xl font-bold tracking-[-0.025em] sm:text-2xl">
                      {pickLang(project.title, lang)}
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-[var(--fg-muted)]">
                      {pickLang(project.summary, lang)}
                    </p>
                    <p className="mt-3 text-xs font-medium text-[var(--accent)]">
                      {pickLang(project.metric, lang)}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {project.stack.slice(0, 5).map((technology) => (
                        <span
                          key={technology}
                          className="rounded border border-[var(--line)] bg-[var(--surface)] px-2 py-1 font-mono text-[10px] text-[var(--fg-muted)]"
                        >
                          {technology}
                        </span>
                      ))}
                    </div>

                    <div className="mt-5 flex items-center justify-between border-t border-[var(--line)] pt-4">
                      <button
                        type="button"
                        onClick={() => setDrawer(project)}
                        className="text-sm font-semibold text-[var(--fg)] underline decoration-[var(--line-strong)] underline-offset-4 transition-colors hover:text-[var(--accent)]"
                      >
                        {lang === "id" ? "Baca studi kasus" : "Read case study"}
                      </button>
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm text-[var(--fg-muted)] transition-colors hover:text-[var(--fg)]"
                      >
                        <GitHubIcon className="h-4 w-4" />
                        GitHub
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
            {projects.length > 2 && (
              <div className="mt-6 flex justify-center">
                <button
                  type="button"
                  aria-expanded={showAllProjects}
                  onClick={() => setShowAllProjects((showAll) => !showAll)}
                  className="rounded-md border border-[var(--line-strong)] px-4 py-2.5 text-sm font-semibold transition-colors hover:bg-[var(--surface)]"
                >
                  {showAllProjects
                    ? lang === "id"
                      ? "Tampilkan lebih sedikit"
                      : "Show fewer"
                    : lang === "id"
                      ? `Lihat semua ${filteredProjects.length} proyek`
                      : `View all ${filteredProjects.length} projects`}
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      <AnimatePresence>
        {drawer && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setDrawer(null)}
            className="fixed inset-0 z-50 flex justify-end bg-black/60"
          >
            <motion.aside
              role="dialog"
              aria-modal="true"
              aria-labelledby="case-study-title"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 320, damping: 34 }}
              onClick={(event) => event.stopPropagation()}
              className="flex h-full w-full max-w-2xl flex-col justify-between overflow-y-auto border-l border-[var(--line)] bg-[var(--bg)] p-5 sm:p-9"
            >
              <div>
                <div className="flex items-center justify-between border-b border-[var(--line)] pb-4">
                  <p className="font-mono text-xs text-[var(--fg-muted)]">
                    {drawer.category} · {drawer.year}
                  </p>
                  <button
                    type="button"
                    aria-label={lang === "id" ? "Tutup studi kasus" : "Close case study"}
                    onClick={() => setDrawer(null)}
                    className="rounded p-2 text-[var(--fg-muted)] transition-colors hover:bg-[var(--surface)] hover:text-[var(--fg)]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <h3
                  id="case-study-title"
                  className="mt-6 font-display text-2xl font-bold tracking-[-0.035em] sm:text-3xl"
                >
                  {pickLang(drawer.title, lang)}
                </h3>
                <p className="mt-2 text-sm text-[var(--fg-muted)]">
                  {pickLang(drawer.role, lang)} · {pickLang(drawer.metric, lang)}
                </p>

                <div className="mt-6 aspect-[16/10] overflow-hidden rounded border border-[var(--line)]">
                  <ProjectPreview
                    project={drawer}
                    images={projectImages[drawer.id] ?? []}
                    onZoom={(src, title) => setZoomPhoto({ src, title })}
                  />
                </div>

                <div className="mt-8 space-y-6 text-sm leading-7">
                  <div>
                    <h4 className="font-semibold">
                      {lang === "id" ? "Tantangan" : "Challenge"}
                    </h4>
                    <p className="mt-1 text-[var(--fg-muted)]">
                      {pickLang(drawer.problem, lang)}
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold">
                      {lang === "id" ? "Pendekatan" : "Approach"}
                    </h4>
                    <p className="mt-1 text-[var(--fg-muted)]">
                      {pickLang(drawer.solution, lang)}
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold">
                      {lang === "id" ? "Hasil" : "Results"}
                    </h4>
                    <ul className="mt-2 space-y-2">
                      {pickLang(drawer.results, lang).map((result) => (
                        <li key={result} className="flex items-start gap-2.5">
                          <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-[var(--accent)]" />
                          <span className="text-[var(--fg-muted)]">{result}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              <div className="mt-8 flex items-center justify-between border-t border-[var(--line)] pt-4">
                <button
                  type="button"
                  onClick={() => setDrawer(null)}
                  className="text-sm text-[var(--fg-muted)] hover:text-[var(--fg)]"
                >
                  {lang === "id" ? "Kembali" : "Close"}
                </button>
                <a
                  href={drawer.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-md bg-[var(--fg)] px-4 py-2.5 text-sm font-semibold text-[var(--bg)]"
                >
                  <GitHubIcon className="h-4 w-4" />
                  {lang === "id" ? "Buka repositori" : "Open repository"}
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {zoomPhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setZoomPhoto(null)}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-black/85 p-4"
          >
            <div
              role="dialog"
              aria-modal="true"
              aria-label={zoomPhoto.title}
              onClick={(event) => event.stopPropagation()}
              className="w-[90vw] max-w-5xl overflow-hidden rounded-lg border border-white/15 bg-black"
            >
              <div className="relative h-[82vh] w-full">
                <Image
                  src={zoomPhoto.src}
                  alt={zoomPhoto.title}
                  fill
                  sizes="90vw"
                  className="object-contain"
                />
              </div>
              <div className="flex items-center justify-between gap-4 bg-black px-5 py-3 text-sm text-white">
                <span>{zoomPhoto.title}</span>
                <button
                  type="button"
                  aria-label={lang === "id" ? "Tutup gambar" : "Close image"}
                  onClick={() => setZoomPhoto(null)}
                  className="p-1 text-white/70 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
