"use client";

import { useState, useSyncExternalStore } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, GitFork, Star } from "lucide-react";
import { PROFILE, REPO_OVERRIDES } from "@/data/profile";
import type { GitHubPayload } from "@/lib/github";
import { useLanguage } from "@/components/LanguageProvider";

const LANG_COLOR: Record<string, string> = {
  Python: "bg-sky-400",
  TypeScript: "bg-indigo-400",
  Go: "bg-cyan-400",
  JavaScript: "bg-amber-400",
  "Jupyter Notebook": "bg-orange-400",
};

function getColor(lang: string | null): string {
  if (!lang) return "bg-zinc-500";
  return LANG_COLOR[lang] ?? "bg-zinc-500";
}

const emptySubscribe = () => () => {};

export function GitHubExplorer({ data }: { data: GitHubPayload }) {
  const { lang } = useLanguage();
  const hydrated = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );
  const [selectedLang, setSelectedLang] = useState<string>("Semua");
  const displayLang = hydrated ? lang : "id";

  const getRepoDescription = (name: string, fallback: string) => {
    const override = REPO_OVERRIDES[name]?.description?.[displayLang];
    if (override) return override;
    if (
      displayLang === "en" &&
      fallback === "Repositori kode sumber dan dokumentasi teknis."
    ) {
      return "Source code repository and technical documentation.";
    }
    return fallback;
  };

  const availableLangs = [
    "Semua",
    ...Array.from(
      new Set(
        data.repos
          .map((r) => r.language)
          .filter((l): l is string => Boolean(l)),
      ),
    ),
  ];

  const visibleRepos =
    selectedLang === "Semua"
      ? data.repos
      : data.repos.filter((r) => r.language === selectedLang);

  return (
    <section
      id="github"
      className="scroll-mt-24 border-t border-[var(--line)] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8 md:px-12">
        <div className="flex flex-col justify-between gap-6 border-b border-[var(--line-strong)] pb-8 md:flex-row md:items-end">
          <div>
            <span className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--accent)]">
              03 / {displayLang === "id" ? "Kode terbuka" : "Open source"}
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.03em] sm:text-5xl">
              {displayLang === "id" ? "Repositori GitHub" : "GitHub Repositories"}
            </h2>
          </div>

          <a
            href={`${PROFILE.githubUrl}?tab=repositories`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider underline underline-offset-4 hover:opacity-70"
          >
            @{PROFILE.githubUsername} ({data.totalRepos} Repos ·{" "}
            {data.totalStars} Stars)
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>

        {/* Language Composition Strip */}
        {data.languages.length > 0 && (
          <div className="mt-8">
            <div className="flex h-1.5 w-full overflow-hidden rounded-full bg-[var(--surface)]">
              {data.languages.map((lang) => (
                <div
                  key={lang.name}
                  style={{ width: `${lang.percent}%` }}
                  className={getColor(lang.name)}
                />
              ))}
            </div>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap gap-x-5 gap-y-1.5 font-mono text-xs text-[var(--fg-muted)]">
                {data.languages.map((lang) => (
                  <span
                    key={lang.name}
                    className="inline-flex items-center gap-2"
                  >
                    <span
                      className={`h-2 w-2 rounded-full ${getColor(lang.name)}`}
                    />
                    {lang.name} {lang.percent}%
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap gap-1.5">
                {availableLangs.map((langOption) => (
                  <button
                    key={langOption}
                    type="button"
                    onClick={() => setSelectedLang(langOption)}
                    className={`cursor-pointer rounded-full px-3 py-1 font-mono text-[11px] transition-colors ${
                      selectedLang === langOption
                        ? "bg-[var(--fg)] text-[var(--bg)]"
                        : "border border-[var(--line)] text-[var(--fg-muted)] hover:text-[var(--fg)]"
                    }`}
                  >
                    {langOption === "Semua" && displayLang === "en"
                      ? "All"
                      : langOption}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Editorial Interactive Repo Ledger */}
        <div className="mt-8 divide-y divide-[var(--line)] border-y border-[var(--line)]">
          {visibleRepos.map((repo) => (
            <motion.a
              layout
              key={repo.id}
              href={repo.html_url}
              target="_blank"
              rel="noreferrer"
              className="group -mx-4 grid grid-cols-1 gap-2 rounded-xl px-4 py-5 transition-colors hover:bg-[var(--surface)] md:grid-cols-12 md:items-center md:gap-4"
            >
              <div className="flex items-center gap-2 font-mono text-sm font-semibold md:col-span-3">
                <span className="truncate group-hover:text-[var(--accent)]">
                  {repo.name}
                </span>
                <ArrowUpRight className="h-4 w-4 shrink-0 opacity-40 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
              </div>

              <div className="text-sm text-[var(--fg-muted)] md:col-span-5">
                {getRepoDescription(repo.name, repo.description)}
              </div>

              <div className="inline-flex items-center gap-2 font-mono text-xs md:col-span-2">
                <span
                  className={`h-2 w-2 rounded-full ${getColor(repo.language)}`}
                />
                <span>{repo.language ?? "Code"}</span>
              </div>

              <div className="flex items-center gap-4 font-mono text-xs text-[var(--fg-muted)] md:col-span-2 md:justify-end">
                <span className="inline-flex items-center gap-1">
                  <Star className="h-3.5 w-3.5" />
                  {repo.stargazers_count}
                </span>
                <span className="inline-flex items-center gap-1">
                  <GitFork className="h-3.5 w-3.5" />
                  {repo.forks_count}
                </span>
                <span>{repo.updated_at.slice(0, 7)}</span>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
