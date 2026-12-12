"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  X,
} from "lucide-react";
import {
  PROFILE,
  PROJECTS,
  pickLang,
  type ProjectCategory,
  type ProjectItem,
} from "@/data/profile";
import { GitHubIcon } from "@/components/Icons";
import { useLanguage } from "@/components/LanguageProvider";
import { ScrollReveal, TiltFrame } from "@/components/MotionPrimitives";

type FilterOption = "Semua" | ProjectCategory;

function ProjectMediaStage({
  project,
  images,
  isDev,
  onZoom,
}: {
  project: ProjectItem;
  images: string[];
  isDev: boolean;
  onZoom: (src: string, title: string) => void;
}) {
  const { lang } = useLanguage();
  const [slideIdx, setSlideIdx] = useState(0);
  const [ogFailed, setOgFailed] = useState(false);

  const title = pickLang(project.title, lang);
  const metric = pickLang(project.metric, lang);

  // 1. Prioritas Utama: Screenshot asli dari public/projects/
  if (images.length > 0) {
    const currentSrc = images[slideIdx] ?? images[0];
    return (
      <div className="group relative h-full w-full bg-black">
        <AnimatePresence mode="wait">
          <motion.img
            key={currentSrc}
            src={currentSrc}
            alt={title}
            onClick={() => onZoom(currentSrc, title)}
            initial={{ opacity: 0.4, scale: 1.02 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0.4 }}
            transition={{ duration: 0.25 }}
            className="h-full w-full cursor-zoom-in object-cover"
          />
        </AnimatePresence>

        {/* Controls */}
        <div className="absolute right-3 bottom-3 flex items-center gap-2">
          {images.length > 1 && (
            <div className="flex items-center gap-1 rounded-full border border-white/20 bg-black/70 p-1 text-white backdrop-blur-md">
              <button
                type="button"
                aria-label={lang === "id" ? "Foto sebelumnya" : "Previous photo"}
                onClick={(e) => {
                  e.stopPropagation();
                  setSlideIdx((prev) =>
                    prev === 0 ? images.length - 1 : prev - 1,
                  );
                }}
                className="cursor-pointer rounded-full p-1 hover:bg-white/15"
              >
                <ChevronLeft className="h-3.5 w-3.5" />
              </button>
              <span className="px-1.5 font-mono text-[10px]">
                {slideIdx + 1}/{images.length}
              </span>
              <button
                type="button"
                aria-label={lang === "id" ? "Foto berikutnya" : "Next photo"}
                onClick={(e) => {
                  e.stopPropagation();
                  setSlideIdx((prev) => (prev + 1) % images.length);
                }}
                className="cursor-pointer rounded-full p-1 hover:bg-white/15"
              >
                <ChevronRight className="h-3.5 w-3.5" />
              </button>
            </div>
          )}

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onZoom(currentSrc, title);
            }}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/20 bg-black/70 px-3 py-1.5 font-mono text-[11px] text-white backdrop-blur-md transition-colors hover:bg-black"
          >
            <Maximize2 className="h-3.5 w-3.5" />
            {lang === "id" ? "Perbesar" : "Zoom"}
          </button>
        </div>
      </div>
    );
  }

  // 2. Prioritas Kedua: Live GitHub Repository Card asli (bukan mockup AI)
  if (project.repoSlug && !ogFailed) {
    const ogUrl = `https://opengraph.githubassets.com/1/${PROFILE.githubUsername}/${project.repoSlug}`;
    return (
      <div className="relative h-full w-full bg-[var(--surface)]">
        <img
          src={ogUrl}
          alt={`GitHub repository ${project.repoSlug}`}
          onError={() => setOgFailed(true)}
          className="h-full w-full object-cover"
        />
        {isDev && (
          <div className="absolute right-3 bottom-3 rounded-full border border-[var(--line-strong)] bg-[var(--bg)]/90 px-3 py-1 font-mono text-[10px] text-[var(--fg)] backdrop-blur-md">
            Dev Tip: Taruh foto hasil di public/projects/{project.fileKey}.png
          </div>
        )}
      </div>
    );
  }

  // 3. Fallback jujur: Clean Architecture Specification (tanpa gambar/widget palsu)
  return (
    <div
      style={{
        backgroundImage:
          "radial-gradient(var(--line-strong) 1px, transparent 1px)",
        backgroundSize: "18px 18px",
      }}
      className="flex h-full w-full flex-col justify-between bg-[var(--surface)] p-6"
    >
      <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-wider text-[var(--fg-muted)]">
        <span className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--elevated)]/90 px-2.5 py-0.5">
          <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
          SYSTEM ARCHITECTURE · CASE {project.index}
        </span>
        <span className="rounded-full border border-[var(--line)] bg-[var(--elevated)]/90 px-2.5 py-0.5">
          {project.year}
        </span>
      </div>

      <div className="my-auto space-y-2">
        {project.architecture.map((node, i) => (
          <div
            key={node}
            className="flex items-center gap-3 rounded-xl border border-[var(--line)] bg-[var(--elevated)]/90 px-3 py-2 font-mono text-xs backdrop-blur-xs transition-colors hover:border-[var(--accent)]/50"
          >
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-[var(--line-strong)] bg-[var(--surface)] text-[10px] font-semibold text-[var(--accent)]">
              0{i + 1}
            </span>
            <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[var(--accent)]" />
            <span className="font-medium text-[var(--fg)]">{node}</span>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--line)] pt-3 font-mono text-[11px] text-[var(--fg-muted)]">
        <span>{metric}</span>
        {isDev && (
          <span className="text-[var(--accent)]">
            Drop: public/projects/{project.fileKey}.png
          </span>
        )}
      </div>
    </div>
  );
}

export function InteractiveWork({
  projectImages,
  isDev,
}: {
  projectImages: Record<string, string[]>;
  isDev: boolean;
}) {
  const { lang } = useLanguage();
  const [filter, setFilter] = useState<FilterOption>("Semua");
  const [activeId, setActiveId] = useState<string>(PROJECTS[0].id);
  const [drawer, setDrawer] = useState<ProjectItem | null>(null);
  const [zoomPhoto, setZoomPhoto] = useState<{
    src: string;
    title: string;
  } | null>(null);

  const filters: FilterOption[] = [
    "Semua",
    "Vision & DSP",
    "IoT & Backend",
    "Web App",
  ];

  const items =
    filter === "Semua"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === filter);

  const activeProject =
    items.find((p) => p.id === activeId) ?? items[0] ?? PROJECTS[0];

  useEffect(() => {
    const onSelectProject = (e: Event) => {
      const id = (e as CustomEvent<string>).detail;
      const found = PROJECTS.find((p) => p.id === id);
      if (found) {
        setFilter("Semua");
        setActiveId(found.id);
        setDrawer(found);
      }
    };
    window.addEventListener("ridwan-select-project", onSelectProject);
    return () =>
      window.removeEventListener("ridwan-select-project", onSelectProject);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setZoomPhoto(null);
        setDrawer(null);
      }
    };
    if (drawer || zoomPhoto) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", onKey);
    }
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [drawer, zoomPhoto]);

  return (
    <section id="work" className="scroll-mt-10 py-24 md:py-32">
      <div className="mx-auto max-w-[1440px] px-6 md:px-12">
        <ScrollReveal>
          <div className="flex flex-col justify-between gap-6 border-b border-[var(--line-strong)] pb-8 md:flex-row md:items-end">
            <div>
              <span className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--accent)]">
                01 / Selected Engineering Work
              </span>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.03em] sm:text-5xl">
                {lang === "id"
                  ? "Proyek & Studi Kasus"
                  : "Projects & Case Studies"}
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {filters.map((tab) => {
                const isCurrent = filter === tab;
                const label = tab === "Semua" && lang === "en" ? "All" : tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => {
                      setFilter(tab);
                      const first =
                        tab === "Semua"
                          ? PROJECTS[0]
                          : PROJECTS.find((p) => p.category === tab);
                      if (first) setActiveId(first.id);
                    }}
                    className={`relative cursor-pointer rounded-full px-4 py-1.5 font-mono text-xs transition-colors ${
                      isCurrent
                        ? "text-[var(--bg)]"
                        : "border border-[var(--line)] text-[var(--fg-muted)] hover:border-[var(--line-strong)] hover:text-[var(--fg)]"
                    }`}
                  >
                    {isCurrent && (
                      <motion.span
                        layoutId="work-filter-pill"
                        transition={{
                          type: "spring",
                          stiffness: 400,
                          damping: 32,
                        }}
                        className="absolute inset-0 -z-10 rounded-full bg-[var(--fg)]"
                      />
                    )}
                    <span>{label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </ScrollReveal>

        <div className="mt-10 grid gap-12 lg:grid-cols-12">
          {/* Left: Interactive Project Index */}
          <div className="divide-y divide-[var(--line)] lg:col-span-6">
            {items.map((project) => {
              const selected = activeProject.id === project.id;
              const imgCount = (projectImages[project.id] ?? []).length;

              return (
                <div
                  key={project.id}
                  onMouseEnter={() => setActiveId(project.id)}
                  onClick={() => setActiveId(project.id)}
                  className={`group relative cursor-pointer py-7 transition-all duration-200 ${
                    selected
                      ? "pl-4 opacity-100"
                      : "opacity-55 hover:pl-2 hover:opacity-95"
                  }`}
                >
                  {selected && (
                    <motion.span
                      layoutId="work-active-bar"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 30,
                      }}
                      className="absolute inset-y-6 left-0 w-[2px] bg-[var(--accent)]"
                    />
                  )}

                  <div className="flex items-baseline gap-4">
                    <span className="font-mono text-xs text-[var(--accent)]">
                      {project.index}
                    </span>
                    <div className="flex-1">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h3 className="font-display text-xl font-bold tracking-tight sm:text-2xl">
                          {pickLang(project.title, lang)}
                        </h3>
                        {imgCount > 0 && (
                          <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--accent)]">
                            {imgCount} {lang === "id" ? "Foto" : "Photos"}
                          </span>
                        )}
                      </div>

                      <p className="mt-2 text-sm leading-relaxed text-[var(--fg-muted)]">
                        {pickLang(project.summary, lang)}
                      </p>

                      {selected && (
                        <div className="mt-3 flex flex-wrap gap-1.5">
                          {project.stack.slice(0, 4).map((tech) => (
                            <span
                              key={tech}
                              className="rounded-md border border-[var(--line)] bg-[var(--elevated)] px-2 py-0.5 font-mono text-[10px] text-[var(--fg-muted)]"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      )}

                      <div className="mt-3.5 flex flex-wrap items-center gap-3 font-mono text-[11px] text-[var(--fg-muted)]">
                        <span className="text-[var(--fg)]">
                          {pickLang(project.metric, lang)}
                        </span>
                        <span>·</span>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setDrawer(project);
                          }}
                          className="cursor-pointer underline decoration-[var(--line-strong)] underline-offset-4 hover:text-[var(--fg)]"
                        >
                          {lang === "id"
                            ? "Bedah Studi Kasus →"
                            : "View Case Study →"}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right: 3D-Tilt Sticky Showcase Stage */}
          <div className="lg:col-span-6">
            <div className="lg:sticky lg:top-10">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeProject.id}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -14 }}
                  transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                >
                  <TiltFrame maxTilt={4}>
                    <div className="overflow-hidden rounded-2xl border border-[var(--line-strong)] bg-[var(--elevated)] shadow-[0_20px_50px_rgba(0,0,0,0.08)]">
                      <div className="aspect-[16/10] w-full overflow-hidden border-b border-[var(--line)]">
                        <ProjectMediaStage
                          key={activeProject.id}
                          project={activeProject}
                          images={projectImages[activeProject.id] ?? []}
                          isDev={isDev}
                          onZoom={(src, title) => setZoomPhoto({ src, title })}
                        />
                      </div>

                      <div className="p-6">
                        <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-wider text-[var(--fg-muted)]">
                          <span>
                            {activeProject.category} ·{" "}
                            {pickLang(activeProject.role, lang)}
                          </span>
                          <span>{activeProject.year}</span>
                        </div>

                        <div className="mt-4 flex flex-wrap gap-1.5">
                          {activeProject.stack.map((tech) => (
                            <span
                              key={tech}
                              className="rounded-md border border-[var(--line)] bg-[var(--surface)] px-2.5 py-1 font-mono text-[11px]"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>

                        <div className="mt-6 flex items-center justify-between border-t border-[var(--line)] pt-4 font-mono text-xs">
                          <button
                            type="button"
                            onClick={() => setDrawer(activeProject)}
                            className="cursor-pointer font-semibold underline underline-offset-4 hover:opacity-70"
                          >
                            {lang === "id"
                              ? "Buka Studi Kasus Lengkap"
                              : "Open Full Case Study"}
                          </button>
                          <a
                            href={activeProject.repoUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 text-[var(--fg-muted)] hover:text-[var(--fg)]"
                          >
                            <GitHubIcon className="h-3.5 w-3.5" />
                            GitHub
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </a>
                        </div>
                      </div>
                    </div>
                  </TiltFrame>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>

      {/* Case Study Slide-Over Sheet */}
      <AnimatePresence>
        {drawer && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setDrawer(null)}
            className="fixed inset-0 z-50 flex justify-end bg-black/70 backdrop-blur-xs"
          >
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 320, damping: 34 }}
              onClick={(e) => e.stopPropagation()}
              className="flex h-full w-full max-w-2xl flex-col justify-between overflow-y-auto border-l border-[var(--line-strong)] bg-[var(--bg)] p-6 sm:p-10"
            >
              <div>
                <div className="flex items-center justify-between border-b border-[var(--line)] pb-4 font-mono text-xs text-[var(--fg-muted)]">
                  <span>
                    CASE {drawer.index} · {drawer.category} ({drawer.year})
                  </span>
                  <button
                    type="button"
                    onClick={() => setDrawer(null)}
                    className="inline-flex cursor-pointer items-center gap-1 text-[var(--fg)]"
                  >
                    ESC <X className="h-4 w-4" />
                  </button>
                </div>

                <h3 className="mt-6 font-display text-2xl font-bold sm:text-3xl">
                  {pickLang(drawer.title, lang)}
                </h3>
                <p className="mt-1 font-mono text-xs text-[var(--accent)]">
                  {pickLang(drawer.role, lang)} · {pickLang(drawer.metric, lang)}
                </p>

                <div className="mt-6 aspect-[16/9] overflow-hidden rounded-xl border border-[var(--line)]">
                  <ProjectMediaStage
                    key={drawer.id}
                    project={drawer}
                    images={projectImages[drawer.id] ?? []}
                    isDev={isDev}
                    onZoom={(src, title) => setZoomPhoto({ src, title })}
                  />
                </div>

                <div className="mt-8 space-y-6 text-sm leading-relaxed">
                  <div>
                    <h4 className="font-mono text-xs uppercase tracking-wider text-[var(--fg-muted)]">
                      {lang === "id" ? "Permasalahan" : "Problem"}
                    </h4>
                    <p className="mt-2">{pickLang(drawer.problem, lang)}</p>
                  </div>
                  <div>
                    <h4 className="font-mono text-xs uppercase tracking-wider text-[var(--fg-muted)]">
                      {lang === "id"
                        ? "Pendekatan & Solusi"
                        : "Approach & Solution"}
                    </h4>
                    <p className="mt-2">{pickLang(drawer.solution, lang)}</p>
                  </div>
                  <div>
                    <h4 className="font-mono text-xs uppercase tracking-wider text-[var(--fg-muted)]">
                      {lang === "id" ? "Hasil Utama" : "Key Results"}
                    </h4>
                    <ul className="mt-2.5 space-y-2">
                      {pickLang(drawer.results, lang).map((r) => (
                        <li key={r} className="flex items-start gap-2.5">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" />
                          <span>{r}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              <div className="mt-10 flex items-center justify-between border-t border-[var(--line)] pt-5">
                <button
                  type="button"
                  onClick={() => setDrawer(null)}
                  className="cursor-pointer font-mono text-xs text-[var(--fg-muted)] hover:text-[var(--fg)]"
                >
                  {lang === "id" ? "← Kembali" : "← Back"}
                </button>
                <a
                  href={drawer.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[var(--fg)] px-5 py-2.5 font-mono text-xs font-semibold text-[var(--bg)]"
                >
                  <GitHubIcon className="h-4 w-4" />
                  {lang === "id" ? "Buka GitHub" : "Open GitHub"}
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Fullscreen Project Image Lightbox */}
      <AnimatePresence>
        {zoomPhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setZoomPhoto(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="max-w-5xl overflow-hidden rounded-2xl border border-white/15 bg-black"
            >
              <img
                src={zoomPhoto.src}
                alt={zoomPhoto.title}
                className="max-h-[82vh] w-auto object-contain"
              />
              <div className="flex items-center justify-between bg-[#0E1015] px-5 py-3 text-sm text-white">
                <span>{zoomPhoto.title}</span>
                <button
                  type="button"
                  onClick={() => setZoomPhoto(null)}
                  className="cursor-pointer p-1 text-zinc-400 hover:text-white"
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
