"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Cpu,
  FileText,
  Grid2X2,
  List,
  Radar,
  Server,
  Shield,
  X,
} from "lucide-react";
import {
  CAPABILITY_SPECS,
  CERTIFICATES,
  EDUCATION,
  ORGANIZATIONS,
  PROFILE,
  pickLang,
  type CertGroup,
} from "@/data/profile";
import type { ExperiencePhoto, ExtraCertificateDoc } from "@/lib/media";
import { useLanguage } from "@/components/LanguageProvider";

type CertFilter = "Semua" | CertGroup;
type ViewMode = "gallery" | "list";

const SPEC_ICON: Record<string, React.ReactNode> = {
  "01": <Shield className="h-4 w-4 text-[var(--accent)]" />,
  "02": <Server className="h-4 w-4 text-[var(--accent)]" />,
  "03": <Cpu className="h-4 w-4 text-[var(--accent)]" />,
  "04": <Radar className="h-4 w-4 text-[var(--accent)]" />,
};

interface UnifiedCert {
  id: string;
  title: string;
  issuer: string;
  year: string;
  group: CertGroup;
  focus: string[];
  verifyUrl?: string;
  imageSrc: string | null;
  pdfSrc: string | null;
}

export function CredentialsVault({
  certificateAssets,
  extraCertificates,
  experiencePhotos,
}: {
  certificateAssets: Record<
    string,
    { imageSrc: string | null; pdfSrc: string | null }
  >;
  extraCertificates: ExtraCertificateDoc[];
  experiencePhotos: ExperiencePhoto[];
}) {
  const { lang } = useLanguage();
  const [filter, setFilter] = useState<CertFilter>("Semua");
  const [viewMode, setViewMode] = useState<ViewMode>("gallery");
  const [showAllCertificates, setShowAllCertificates] = useState(false);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [zoomExp, setZoomExp] = useState<ExperiencePhoto | null>(null);

  const allCerts: UnifiedCert[] = [
    ...CERTIFICATES.map((c) => ({
      ...c,
      title: pickLang(c.title, lang),
      issuer: pickLang(c.issuer, lang),
      focus: pickLang(c.focus, lang),
      imageSrc: certificateAssets[c.id]?.imageSrc ?? null,
      pdfSrc: certificateAssets[c.id]?.pdfSrc ?? null,
    })),
    ...extraCertificates.map((e) => ({
      id: e.id,
      title: e.title,
      issuer: lang === "id" ? "Sertifikat Terlampir" : "Attached Certificate",
      year: "2026",
      group: "Dev & AI" as CertGroup,
      focus: [lang === "id" ? "Dokumen terlampir" : "Attached document"],
      imageSrc: e.imageSrc,
      pdfSrc: e.pdfSrc,
    })),
  ];

  const visibleCerts =
    filter === "Semua" ? allCerts : allCerts.filter((c) => c.group === filter);
  const displayedCerts = showAllCertificates
    ? visibleCerts
    : visibleCerts.slice(0, 6);

  const activeLightbox =
    lightboxIdx !== null ? (visibleCerts[lightboxIdx] ?? null) : null;
  const certificateGroupLabel = (group: CertGroup) =>
    lang === "en"
      ? group
      : group === "Network & Security"
        ? "Jaringan & Keamanan"
        : "Pengembangan & AI";
  const certificateFilterLabel = (tab: CertFilter) =>
    tab === "Semua"
      ? lang === "id"
        ? "Semua"
        : "All"
      : certificateGroupLabel(tab);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setLightboxIdx(null);
        setZoomExp(null);
      } else if (lightboxIdx !== null && e.key === "ArrowRight") {
        setLightboxIdx((prev) =>
          prev === null ? null : (prev + 1) % visibleCerts.length,
        );
      } else if (lightboxIdx !== null && e.key === "ArrowLeft") {
        setLightboxIdx((prev) =>
          prev === null
            ? null
            : (prev - 1 + visibleCerts.length) % visibleCerts.length,
        );
      }
    };

    if (lightboxIdx !== null || zoomExp) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", onKey);
    }
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [lightboxIdx, zoomExp, visibleCerts.length]);

  return (
    <section
      id="credentials"
      className="scroll-mt-24 border-t border-[var(--line)] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8 md:px-12">
        {/* Header */}
          <div className="flex flex-col justify-between gap-6 border-b border-[var(--line-strong)] pb-8 lg:flex-row lg:items-end">
            <div>
              <span className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--accent)]">
                02 /{" "}
                {lang === "id"
                  ? "Pendidikan & kredensial"
                  : "Education & credentials"}
              </span>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.045em] sm:text-4xl">
                {lang === "id"
                  ? `Sertifikat & pembelajaran (${allCerts.length})`
                  : `Certificates & learning (${allCerts.length})`}
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-[var(--fg-muted)]">
                {lang === "id"
                  ? "Pilih dokumen untuk melihatnya dalam ukuran penuh."
                  : "Open a document to view it at full size."}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {/* Filter Pills */}
              <div className="flex flex-wrap gap-1.5">
                {(
                  ["Semua", "Network & Security", "Dev & AI"] as CertFilter[]
                ).map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => {
                      setFilter(tab);
                      setShowAllCertificates(false);
                      setLightboxIdx(null);
                    }}
                    className={`cursor-pointer rounded-full px-3.5 py-1.5 font-mono text-xs transition-colors ${
                      filter === tab
                        ? "bg-[var(--fg)] text-[var(--bg)]"
                        : "border border-[var(--line)] text-[var(--fg-muted)] hover:text-[var(--fg)]"
                    }`}
                  >
                    {certificateFilterLabel(tab)}
                  </button>
                ))}
              </div>

              {/* View Mode Switcher */}
              <div className="flex items-center rounded-full border border-[var(--line)] bg-[var(--elevated)] p-1">
                <button
                  type="button"
                  onClick={() => setViewMode("gallery")}
                  aria-label={
                    lang === "id" ? "Tampilan galeri visual" : "Gallery view"
                  }
                  className={`cursor-pointer rounded-full p-1.5 transition-colors ${
                    viewMode === "gallery"
                      ? "bg-[var(--fg)] text-[var(--bg)]"
                      : "text-[var(--fg-muted)]"
                  }`}
                >
                  <Grid2X2 className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode("list")}
                  aria-label={
                    lang === "id" ? "Tampilan daftar ringkas" : "List view"
                  }
                  className={`cursor-pointer rounded-full p-1.5 transition-colors ${
                    viewMode === "list"
                      ? "bg-[var(--fg)] text-[var(--bg)]"
                      : "text-[var(--fg-muted)]"
                  }`}
                >
                  <List className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>

        {/* Visual Certificate Grid vs Compact List */}
        {viewMode === "gallery" ? (
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {displayedCerts.map((cert, idx) => (
              <article
                key={cert.id}
                onClick={() => setLightboxIdx(idx)}
                role="button"
                tabIndex={0}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    setLightboxIdx(idx);
                  }
                }}
                className="group flex h-full cursor-pointer flex-col overflow-hidden rounded-lg border border-[var(--line)] bg-[var(--elevated)] transition-colors hover:border-[var(--line-strong)]"
              >
                <div className="relative aspect-[4/2.9] w-full overflow-hidden border-b border-[var(--line)] bg-[var(--surface)]">
                  {cert.imageSrc ? (
                    <Image
                      src={cert.imageSrc}
                      alt={
                        lang === "id"
                          ? `Sertifikat ${cert.title}`
                          : `Certificate: ${cert.title}`
                      }
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-contain p-2"
                    />
                  ) : cert.pdfSrc ? (
                    <div className="relative h-full w-full">
                      <iframe
                        src={`${cert.pdfSrc}#toolbar=0&navpanes=0&scrollbar=0`}
                        title={cert.title}
                        className="pointer-events-none h-full w-full"
                      />
                      <div className="absolute inset-0 bg-transparent" />
                    </div>
                  ) : (
                    <div className="flex h-full w-full flex-col justify-between p-5">
                      <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-[var(--fg-muted)]">
                        <span className="inline-flex items-center gap-1.5 text-[var(--accent)]">
                          <FileText className="h-3.5 w-3.5" />
                          {certificateGroupLabel(cert.group)}
                        </span>
                        <span>{cert.year}</span>
                      </div>
                      <div className="my-auto py-2">
                        <div className="font-mono text-[10px] uppercase tracking-wider text-[var(--fg-muted)]">
                          {cert.issuer}
                        </div>
                        <div className="mt-1.5 font-display text-base leading-snug font-bold">
                          {cert.title}
                        </div>
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {cert.focus.slice(0, 2).map((tag) => (
                          <span
                            key={tag}
                            className="rounded border border-[var(--line)] bg-[var(--elevated)] px-2 py-0.5 font-mono text-[10px] text-[var(--fg-muted)]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                  {!cert.imageSrc && cert.pdfSrc && (
                    <span className="absolute top-3 right-3 inline-flex items-center gap-1 rounded bg-black/75 px-2.5 py-1 font-mono text-[10px] text-white">
                      <FileText className="h-3 w-3" />
                      PDF
                    </span>
                  )}
                </div>

                <div className="flex flex-1 flex-col justify-between p-4">
                  <div>
                    <div className="flex items-center justify-between gap-2 font-mono text-[11px] text-[var(--fg-muted)]">
                      <span className="truncate">{cert.issuer}</span>
                      <span className="shrink-0">{cert.year}</span>
                    </div>
                    <h3 className="mt-1.5 text-sm leading-snug font-semibold group-hover:text-[var(--accent)]">
                      {cert.title}
                    </h3>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="mt-8 divide-y divide-[var(--line)] border-b border-[var(--line)]">
            {displayedCerts.map((cert, idx) => (
              <button
                key={cert.id}
                type="button"
                onClick={() => setLightboxIdx(idx)}
                className="group -mx-3 flex w-full cursor-pointer items-center justify-between gap-4 rounded-lg px-3 py-4 text-left transition-colors hover:bg-[var(--surface)]"
              >
                <div className="flex items-baseline gap-4">
                  <span className="font-mono text-xs text-[var(--fg-muted)]">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <div className="text-base font-semibold group-hover:text-[var(--accent)]">
                      {cert.title}
                    </div>
                    <div className="font-mono text-xs text-[var(--fg-muted)]">
                      {cert.issuer}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-3 font-mono text-xs text-[var(--fg-muted)]">
                  {(cert.imageSrc || cert.pdfSrc) && (
                    <span className="text-[var(--accent)]">
                      {lang === "id" ? "Lihat dokumen" : "View document"}
                    </span>
                  )}
                  <span>{cert.year}</span>
                </div>
              </button>
            ))}
          </div>
        )}

        {visibleCerts.length > 6 && (
          <div className="mt-6 flex justify-center">
            <button
              type="button"
              aria-expanded={showAllCertificates}
              onClick={() => setShowAllCertificates((showAll) => !showAll)}
              className="rounded-md border border-[var(--line-strong)] px-4 py-2.5 text-sm font-semibold transition-colors hover:bg-[var(--surface)]"
            >
              {showAllCertificates
                ? lang === "id"
                  ? "Tampilkan lebih sedikit"
                  : "Show fewer"
                : lang === "id"
                  ? `Lihat semua ${visibleCerts.length} kredensial`
                  : `View all ${visibleCerts.length} credentials`}
            </button>
          </div>
        )}

        {/* Education, Organizations, Specs & Real Documentation Photos */}
          <div className="mt-24 grid items-start gap-14 border-t border-[var(--line)] pt-16 lg:grid-cols-12">
            <div className="space-y-14 lg:col-span-6">
              <div>
                <h3 className="border-b border-[var(--line-strong)] pb-3 font-mono text-xs uppercase tracking-[0.16em] text-[var(--fg-muted)]">
                  {lang === "id" ? "Pendidikan Formal" : "Formal Education"}
                </h3>
                <div className="relative mt-6 space-y-6 border-l border-[var(--line-strong)] pl-6">
                  {EDUCATION.map((edu) => (
                    <div
                      key={edu.institution}
                      className="group relative rounded-xl border border-transparent p-3 -m-3 transition-colors hover:border-[var(--line)] hover:bg-[var(--elevated)]/60"
                    >
                      <span
                        aria-hidden="true"
                        className="absolute top-4 -left-[1.25rem] h-2.5 w-2.5 rotate-45 border border-[var(--accent)] bg-[var(--bg)] transition-colors group-hover:bg-[var(--accent)]"
                      />
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-display text-lg font-bold">
                          {edu.institution}
                        </span>
                        <span className="rounded-md border border-[var(--accent)]/30 bg-[var(--accent-soft)] px-2.5 py-0.5 font-mono text-[11px] font-medium text-[var(--accent)]">
                          {pickLang(edu.metric, lang)}
                        </span>
                      </div>
                      <div className="mt-1 font-mono text-xs text-[var(--fg-muted)]">
                        {pickLang(edu.title, lang)} ·{" "}
                        {pickLang(edu.period, lang)}
                      </div>
                      <p className="mt-2.5 text-sm leading-relaxed text-[var(--fg-muted)]">
                        {pickLang(edu.detail, lang)}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="border-b border-[var(--line-strong)] pb-3 font-mono text-xs uppercase tracking-[0.16em] text-[var(--fg-muted)]">
                  {lang === "id"
                    ? "Organisasi & Komunitas PENS"
                    : "Organizations & Communities"}
                </h3>
                <div className="relative mt-6 space-y-5 border-l border-[var(--line-strong)] pl-6">
                  {ORGANIZATIONS.map((org) => {
                    const orgName = pickLang(org.name, lang);
                    return (
                      <div
                        key={orgName}
                        className="group relative rounded-xl border border-transparent p-3 -m-3 transition-colors hover:border-[var(--line)] hover:bg-[var(--elevated)]/60"
                      >
                        <span
                          aria-hidden="true"
                          className="absolute top-4 -left-[1.25rem] h-2.5 w-2.5 rotate-45 border border-[var(--line-strong)] bg-[var(--bg)] transition-colors group-hover:border-[var(--accent)] group-hover:bg-[var(--accent)]"
                        />
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="text-base font-semibold">
                            {orgName}
                          </span>
                          <span className="rounded-md border border-[var(--line)] bg-[var(--surface)] px-2 py-0.5 font-mono text-[11px] text-[var(--fg-muted)]">
                            {pickLang(org.period, lang)}
                          </span>
                        </div>
                        <div className="mt-0.5 font-mono text-xs text-[var(--accent)]">
                          {pickLang(org.role, lang)}
                        </div>
                        <p className="mt-1.5 text-sm leading-relaxed text-[var(--fg-muted)]">
                          {pickLang(org.detail, lang)}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="space-y-12 lg:sticky lg:top-10 lg:col-span-6">
              <div>
                <h3 className="border-b border-[var(--line-strong)] pb-3 font-mono text-xs uppercase tracking-[0.16em] text-[var(--fg-muted)]">
                  {lang === "id"
                    ? "Spesifikasi Teknis"
                    : "Technical Specifications"}
                </h3>
                <div className="mt-5 space-y-4">
                  {CAPABILITY_SPECS.map((spec) => {
                    const skills = pickLang(spec.stack, lang)
                      .split("·")
                      .map((s) => s.trim())
                      .filter(Boolean);
                    return (
                      <div
                        key={spec.code}
                        className="rounded-2xl border border-[var(--line)] bg-[var(--elevated)] p-5 transition-colors hover:border-[var(--line-strong)]"
                      >
                        <div className="flex items-center justify-between gap-3">
                          <div className="flex items-center gap-2.5">
                            <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--line)] bg-[var(--surface)]">
                              {SPEC_ICON[spec.code]}
                            </span>
                            <div>
                              <span className="block font-mono text-[10px] text-[var(--accent)]">
                                {spec.code}
                              </span>
                              <span className="font-display text-sm font-bold">
                                {spec.domain}
                              </span>
                            </div>
                          </div>
                          <span className="font-mono text-[10px] text-[var(--fg-muted)]">
                            {skills.length}{" "}
                            {lang === "id" ? "Teknologi" : "Skills"}
                          </span>
                        </div>

                        <div className="mt-4 flex flex-wrap gap-1.5">
                          {skills.map((skill) => (
                            <span
                              key={skill}
                              className="rounded-md border border-[var(--line)] bg-[var(--surface)]/70 px-2.5 py-1 font-mono text-[11px] text-[var(--fg)] transition-colors hover:border-[var(--accent)]/60 hover:bg-[var(--accent-soft)]"
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {experiencePhotos.length > 0 && (
                <div>
                  <h3 className="border-b border-[var(--line-strong)] pb-3 font-mono text-xs uppercase tracking-[0.16em] text-[var(--fg-muted)]">
                    {lang === "id"
                      ? `Dokumentasi Kegiatan (${experiencePhotos.length})`
                      : `Activity Documentation (${experiencePhotos.length})`}
                  </h3>
                  <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
                    {experiencePhotos.map((photo) => (
                      <button
                        key={photo.src}
                        type="button"
                        onClick={() => setZoomExp(photo)}
                        className="group relative aspect-[4/3] cursor-pointer overflow-hidden rounded-xl border border-[var(--line)] bg-black"
                      >
                        <Image
                          src={photo.src}
                          alt={photo.caption}
                          fill
                          sizes="(max-width: 640px) 50vw, 33vw"
                          className="object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        <span className="absolute inset-x-0 bottom-0 truncate bg-gradient-to-t from-black/80 to-transparent px-2.5 pt-6 pb-2 text-left text-[11px] text-white">
                          {photo.caption}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
      </div>

      {/* Fullscreen Interactive Certificate Lightbox */}
      <AnimatePresence>
        {activeLightbox && lightboxIdx !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxIdx(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm sm:p-6"
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-label={activeLightbox.title}
              className="flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-[var(--line-strong)] bg-[var(--bg)] shadow-2xl"
            >
              {/* Modal Header */}
              <div className="flex items-center justify-between gap-3 border-b border-[var(--line)] px-4 py-3.5 sm:px-6 sm:py-4">
                <div className="min-w-0">
                  <p className="truncate font-mono text-xs text-[var(--accent)]">
                    {activeLightbox.issuer} · {activeLightbox.year}
                  </p>
                  <h3 className="truncate font-display text-base font-bold sm:text-lg">
                    {activeLightbox.title}
                  </h3>
                </div>
                <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
                  <button
                    type="button"
                    aria-label={
                      lang === "id"
                        ? "Sertifikat sebelumnya"
                        : "Previous certificate"
                    }
                    onClick={() =>
                      setLightboxIdx(
                        (lightboxIdx - 1 + visibleCerts.length) %
                          visibleCerts.length,
                      )
                    }
                    className="cursor-pointer rounded-full border border-[var(--line)] p-2 hover:bg-[var(--surface)]"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <span className="font-mono text-xs text-[var(--fg-muted)]">
                    {lightboxIdx + 1}/{visibleCerts.length}
                  </span>
                  <button
                    type="button"
                    aria-label={
                      lang === "id"
                        ? "Sertifikat berikutnya"
                        : "Next certificate"
                    }
                    onClick={() =>
                      setLightboxIdx((lightboxIdx + 1) % visibleCerts.length)
                    }
                    className="cursor-pointer rounded-full border border-[var(--line)] p-2 hover:bg-[var(--surface)]"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    aria-label={
                      lang === "id" ? "Tutup pratinjau" : "Close preview"
                    }
                    onClick={() => setLightboxIdx(null)}
                    className="ml-2 cursor-pointer rounded-full border border-[var(--line)] p-2 hover:bg-[var(--surface)]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Document Stage */}
              <div className="relative flex-1 overflow-auto bg-[var(--surface)]">
                {activeLightbox.imageSrc ? (
                  <div className="relative mx-auto h-[68vh] w-full">
                    <Image
                      src={activeLightbox.imageSrc}
                      alt={activeLightbox.title}
                      fill
                      sizes="100vw"
                      className="object-contain p-4"
                    />
                  </div>
                ) : activeLightbox.pdfSrc ? (
                  <iframe
                    src={activeLightbox.pdfSrc}
                    title={activeLightbox.title}
                    className="h-[68vh] w-full"
                  />
                ) : (
                  <div className="flex min-h-[320px] flex-col items-center justify-center p-10 text-center">
                    <FileText className="h-10 w-10 text-[var(--accent)]" />
                    <h4 className="mt-4 font-display text-2xl font-bold">
                      {activeLightbox.title}
                    </h4>
                    <p className="mt-2 max-w-md text-sm text-[var(--fg-muted)]">
                      {lang === "id" ? (
                        <>
                          Diterbitkan oleh{" "}
                          <strong>{activeLightbox.issuer}</strong> (
                          {activeLightbox.year}) atas nama{" "}
                          <strong>{PROFILE.name}</strong>.
                        </>
                      ) : (
                        <>
                          Issued by <strong>{activeLightbox.issuer}</strong> (
                          {activeLightbox.year}) to{" "}
                          <strong>{PROFILE.name}</strong>.
                        </>
                      )}
                    </p>
                    <div className="mt-5 flex flex-wrap justify-center gap-2">
                      {activeLightbox.focus.map((f) => (
                        <span
                          key={f}
                          className="rounded-full border border-[var(--line-strong)] bg-[var(--elevated)] px-3 py-1 font-mono text-xs"
                        >
                          {f}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Modal Footer */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--line)] px-6 py-4 font-mono text-xs">
                <span className="text-[var(--fg-muted)]">
                  {lang === "id"
                    ? "Gunakan tombol ← / → untuk berpindah sertifikat"
                    : "Use ← / → arrow keys to navigate credentials"}
                </span>
                <div className="flex items-center gap-3">
                  {activeLightbox.pdfSrc && (
                    <a
                      href={activeLightbox.pdfSrc}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full bg-[var(--fg)] px-4 py-2 text-[var(--bg)]"
                    >
                      <FileText className="h-3.5 w-3.5" />
                      {lang === "id" ? "Buka PDF Penuh" : "Open Full PDF"}
                    </a>
                  )}
                  {activeLightbox.verifyUrl && (
                    <a
                      href={activeLightbox.verifyUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 underline underline-offset-4"
                    >
                      {lang === "id" ? "Verifikasi Online" : "Verify Online"}
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Experience Photo Lightbox */}
      <AnimatePresence>
        {zoomExp && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setZoomExp(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="w-[90vw] max-w-4xl overflow-hidden rounded-2xl border border-white/15 bg-black"
            >
              <div className="relative h-[82vh] w-full">
                <Image
                  src={zoomExp.src}
                  alt={zoomExp.caption}
                  fill
                  sizes="90vw"
                  className="object-contain"
                />
              </div>
              <div className="flex items-center justify-between bg-[#0E1015] px-5 py-3 text-sm text-white">
                <span>{zoomExp.caption}</span>
                <button
                  type="button"
                  onClick={() => setZoomExp(null)}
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
