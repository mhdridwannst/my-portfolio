"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import {
  ArrowUpRight,
  Check,
  Command,
  Copy,
  FileText,
  FolderGit2,
  Languages,
  Mail,
  Moon,
  Search,
  Sparkles,
  Sun,
} from "lucide-react";
import { PROFILE, PROJECTS, pickLang } from "@/data/profile";
import { useLanguage } from "@/components/LanguageProvider";

interface PaletteItem {
  id: string;
  group: string;
  label: string;
  hint?: string;
  icon: React.ReactNode;
  action: () => void;
}

export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed top-0 right-0 left-0 z-50 h-[2px] origin-left bg-[var(--accent)]"
    />
  );
}

export function CommandPalette() {
  const { lang, toggleLang } = useLanguage();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIdx, setActiveIdx] = useState(0);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((prev) => !prev);
        setQuery("");
        setActiveIdx(0);
      } else if (e.key === "Escape") {
        setOpen(false);
      }
    };
    const onOpenEvent = () => {
      setOpen(true);
      setQuery("");
      setActiveIdx(0);
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("ridwan-open-palette", onOpenEvent);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("ridwan-open-palette", onOpenEvent);
    };
  }, []);

  const items = useMemo<PaletteItem[]>(() => {
    const jumpTo = (id: string) => {
      setOpen(false);
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: "smooth" });
    };

    const toggleTheme = () => {
      const next = !document.documentElement.classList.contains("dark");
      document.documentElement.classList.toggle("dark", next);
      localStorage.setItem("ridwan-theme", next ? "dark" : "light");
      window.dispatchEvent(new Event("ridwan-theme-change"));
      setOpen(false);
    };

    const copyEmail = async () => {
      try {
        await navigator.clipboard.writeText(PROFILE.email);
        setCopied(true);
        setTimeout(() => {
          setCopied(false);
          setOpen(false);
        }, 700);
      } catch {
        window.location.href = `mailto:${PROFILE.email}`;
        setOpen(false);
      }
    };

    const isDark =
      typeof document !== "undefined" &&
      document.documentElement.classList.contains("dark");

    const navGroup = lang === "id" ? "Navigasi" : "Navigation";
    const projectGroup = lang === "id" ? "Proyek" : "Projects";
    const actionGroup = lang === "id" ? "Aksi Cepat" : "Quick Actions";

    return [
      {
        id: "nav-top",
        group: navGroup,
        label: lang === "id" ? "Beranda" : "Home",
        hint: "#top",
        icon: <Sparkles className="h-4 w-4" />,
        action: () => jumpTo("top"),
      },
      {
        id: "nav-work",
        group: navGroup,
        label:
          lang === "id" ? "Proyek & Studi Kasus" : "Projects & Case Studies",
        hint: "#work",
        icon: <FolderGit2 className="h-4 w-4" />,
        action: () => jumpTo("work"),
      },
      {
        id: "nav-credentials",
        group: navGroup,
        label:
          lang === "id"
            ? "Sertifikasi & Spesifikasi"
            : "Credentials & Tech Specs",
        hint: "#credentials",
        icon: <FileText className="h-4 w-4" />,
        action: () => jumpTo("credentials"),
      },
      {
        id: "nav-github",
        group: navGroup,
        label: lang === "id" ? "Repositori GitHub" : "GitHub Repositories",
        hint: "#github",
        icon: <FolderGit2 className="h-4 w-4" />,
        action: () => jumpTo("github"),
      },
      {
        id: "nav-contact",
        group: navGroup,
        label: lang === "id" ? "Kontak & Diskusi" : "Contact & Discussion",
        hint: "#contact",
        icon: <Mail className="h-4 w-4" />,
        action: () => jumpTo("contact"),
      },
      ...PROJECTS.map((p) => ({
        id: `proj-${p.id}`,
        group: projectGroup,
        label: `${p.index} · ${pickLang(p.title, lang)}`,
        hint: p.category,
        icon: <ArrowUpRight className="h-4 w-4" />,
        action: () => {
          setOpen(false);
          const el = document.getElementById("work");
          if (el) el.scrollIntoView({ behavior: "smooth" });
          window.dispatchEvent(
            new CustomEvent("ridwan-select-project", { detail: p.id }),
          );
        },
      })),
      {
        id: "act-lang",
        group: actionGroup,
        label:
          lang === "id"
            ? "Ganti Bahasa ke English (EN)"
            : "Switch Language to Bahasa Indonesia (ID)",
        hint: lang === "id" ? "ID → EN" : "EN → ID",
        icon: <Languages className="h-4 w-4" />,
        action: () => {
          toggleLang();
          setOpen(false);
        },
      },
      {
        id: "act-theme",
        group: actionGroup,
        label:
          lang === "id" ? "Ganti Tema Gelap / Terang" : "Toggle Dark / Light Theme",
        hint: isDark ? "Dark" : "Light",
        icon: isDark ? (
          <Sun className="h-4 w-4" />
        ) : (
          <Moon className="h-4 w-4" />
        ),
        action: toggleTheme,
      },
      {
        id: "act-email",
        group: actionGroup,
        label: copied
          ? lang === "id"
            ? "Email Disalin!"
            : "Email Copied!"
          : lang === "id"
            ? `Salin Email (${PROFILE.email})`
            : `Copy Email (${PROFILE.email})`,
        icon: copied ? (
          <Check className="h-4 w-4 text-emerald-500" />
        ) : (
          <Copy className="h-4 w-4" />
        ),
        action: copyEmail,
      },
      {
        id: "act-cv",
        group: actionGroup,
        label:
          lang === "id"
            ? "Buka Curriculum Vitae (PDF)"
            : "Open Curriculum Vitae (PDF)",
        hint: "PDF",
        icon: <FileText className="h-4 w-4" />,
        action: () => {
          window.open(PROFILE.cvUrl, "_blank", "noopener,noreferrer");
          setOpen(false);
        },
      },
    ];
  }, [lang, toggleLang, copied]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q) ||
        (item.hint && item.hint.toLowerCase().includes(q)),
    );
  }, [items, query]);

  const safeIdx = Math.min(activeIdx, Math.max(0, filtered.length - 1));

  const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (filtered.length === 0) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIdx((prev) => (prev + 1) % filtered.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIdx((prev) => (prev - 1 + filtered.length) % filtered.length);
    } else if (e.key === "Enter") {
      e.preventDefault();
      filtered[safeIdx]?.action();
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/65 px-4 pt-[12vh] backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -8 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl overflow-hidden rounded-2xl border border-[var(--line-strong)] bg-[var(--elevated)] shadow-[0_30px_90px_rgba(0,0,0,0.45)]"
          >
            {/* Search Input */}
            <div className="flex items-center gap-3 border-b border-[var(--line)] px-4 py-3.5">
              <Search className="h-4 w-4 shrink-0 text-[var(--fg-muted)]" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setActiveIdx(0);
                }}
                onKeyDown={handleInputKeyDown}
                placeholder={
                  lang === "id"
                    ? "Cari bagian, proyek, atau aksi cepat..."
                    : "Search sections, projects, or quick actions..."
                }
                className="w-full bg-transparent text-sm text-[var(--fg)] placeholder:text-[var(--fg-muted)] focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close"
                className="cursor-pointer rounded-md border border-[var(--line)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--fg-muted)] hover:text-[var(--fg)]"
              >
                ESC
              </button>
            </div>

            {/* Results */}
            <div className="max-h-[56vh] overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <div className="px-4 py-10 text-center font-mono text-xs text-[var(--fg-muted)]">
                  {lang === "id"
                    ? "Tidak ada hasil yang cocok."
                    : "No matching results found."}
                </div>
              ) : (
                filtered.map((item, idx) => {
                  const isActive = idx === safeIdx;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onMouseEnter={() => setActiveIdx(idx)}
                      onClick={item.action}
                      className={`flex w-full cursor-pointer items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 text-left transition-colors ${
                        isActive
                          ? "bg-[var(--accent-soft)] text-[var(--fg)]"
                          : "text-[var(--fg-muted)] hover:text-[var(--fg)]"
                      }`}
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        <span
                          className={
                            isActive
                              ? "text-[var(--accent)]"
                              : "text-[var(--fg-muted)]"
                          }
                        >
                          {item.icon}
                        </span>
                        <div className="min-w-0">
                          <div className="truncate text-sm font-medium text-[var(--fg)]">
                            {item.label}
                          </div>
                          <div className="font-mono text-[10px] uppercase tracking-wider text-[var(--fg-muted)]">
                            {item.group}
                          </div>
                        </div>
                      </div>
                      {item.hint && (
                        <span className="shrink-0 rounded-md border border-[var(--line)] bg-[var(--surface)] px-2 py-0.5 font-mono text-[10px] text-[var(--fg-muted)]">
                          {item.hint}
                        </span>
                      )}
                    </button>
                  );
                })
              )}
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between border-t border-[var(--line)] bg-[var(--surface)]/60 px-4 py-2.5 font-mono text-[10px] text-[var(--fg-muted)]">
              <span className="inline-flex items-center gap-1.5">
                <Command className="h-3 w-3" />K{" "}
                {lang === "id" ? "untuk membuka kapan saja" : "to open anytime"}
              </span>
              <span>↑↓ {lang === "id" ? "navigasi" : "navigate"} · ↵ {lang === "id" ? "pilih" : "select"}</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
