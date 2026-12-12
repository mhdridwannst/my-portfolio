"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { useLanguage } from "@/components/LanguageProvider";

const SECTIONS = [
  { id: "work", label: { id: "Proyek", en: "Work" } },
  { id: "credentials", label: { id: "Sertifikat & Pendidikan", en: "Background" } },
  { id: "github", label: { id: "GitHub", en: "GitHub" } },
  { id: "contact", label: { id: "Kontak", en: "Contact" } },
];

const THEME_EVENT = "ridwan-theme-change";
const emptySubscribe = () => () => {};

function subscribeTheme(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(THEME_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(THEME_EVENT, callback);
  };
}

function getThemeSnapshot() {
  return document.documentElement.classList.contains("dark");
}

function getServerThemeSnapshot() {
  return false;
}

export function PortfolioHeader() {
  const { lang, setLang } = useLanguage();
  const [active, setActive] = useState("top");
  const dark = useSyncExternalStore(
    subscribeTheme,
    getThemeSnapshot,
    getServerThemeSnapshot,
  );
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-25% 0px -65% 0px" },
    );

    for (const section of [{ id: "top" }, ...SECTIONS]) {
      const element = document.getElementById(section.id);
      if (element) observer.observe(element);
    }

    return () => observer.disconnect();
  }, []);

  const toggleTheme = () => {
    const next = !document.documentElement.classList.contains("dark");
    document.documentElement.classList.toggle("dark", next);
    try {
      localStorage.setItem("ridwan-theme", next ? "dark" : "light");
    } catch {
      // The current page can still change theme when storage is unavailable.
    }
    window.dispatchEvent(new Event(THEME_EVENT));
  };

  const navigation = (
    <nav
      aria-label={lang === "id" ? "Navigasi utama" : "Main navigation"}
      className="flex items-center justify-between gap-0 md:justify-start md:gap-1"
    >
      {SECTIONS.map((section) => (
        <a
          key={section.id}
          href={`#${section.id}`}
          aria-current={active === section.id ? "location" : undefined}
          className={`whitespace-nowrap rounded px-2 py-2 text-sm transition-colors hover:text-[var(--fg)] md:px-3 ${
            active === section.id
              ? "font-semibold text-[var(--fg)]"
              : "text-[var(--fg-muted)]"
          }`}
        >
          {section.id === "credentials" ? (
            <>
              <span className="md:hidden">
                {lang === "id" ? "Sertifikat & Pendidikan" : "About"}
              </span>
              <span className="hidden md:inline">{section.label[lang]}</span>
            </>
          ) : (
            section.label[lang]
          )}
        </a>
      ))}
    </nav>
  );

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--line)] bg-[var(--bg)]/95 backdrop-blur">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8 md:px-12">
        <div className="flex h-16 items-center justify-between gap-4">
          <a
            href="#top"
            className="shrink-0 text-sm font-bold tracking-[-0.03em] text-[var(--fg)]"
          >
            {PROFILE.name}
          </a>

          <div className="hidden items-center gap-5 md:flex">
            {navigation}
            <Controls
              lang={lang}
              setLang={setLang}
              dark={dark}
              mounted={mounted}
              toggleTheme={toggleTheme}
            />
          </div>

          <div className="flex items-center gap-2 md:hidden">
            <Controls
              lang={lang}
              setLang={setLang}
              dark={dark}
              mounted={mounted}
              toggleTheme={toggleTheme}
            />
          </div>
        </div>
        <div className="-mx-1 pb-2 md:hidden">{navigation}</div>
      </div>
    </header>
  );
}

function Controls({
  lang,
  setLang,
  dark,
  mounted,
  toggleTheme,
}: {
  lang: "id" | "en";
  setLang: (lang: "id" | "en") => void;
  dark: boolean;
  mounted: boolean;
  toggleTheme: () => void;
}) {
  return (
    <div className="flex shrink-0 items-center gap-2">
      <div
        role="group"
        aria-label={lang === "id" ? "Pilih bahasa" : "Choose language"}
        className="flex items-center rounded border border-[var(--line)] p-0.5"
      >
        {(["id", "en"] as const).map((code) => (
          <button
            key={code}
            type="button"
            aria-pressed={lang === code}
            onClick={() => setLang(code)}
            className={`rounded px-2 py-1 text-[11px] font-semibold uppercase ${
              lang === code
                ? "bg-[var(--surface)] text-[var(--fg)]"
                : "text-[var(--fg-muted)] hover:text-[var(--fg)]"
            }`}
          >
            {code}
          </button>
        ))}
      </div>
      <button
        type="button"
        onClick={toggleTheme}
        aria-label={
          lang === "id"
            ? dark
              ? "Ganti ke tema terang"
              : "Ganti ke tema gelap"
            : dark
              ? "Switch to light theme"
              : "Switch to dark theme"
        }
        className="flex h-9 w-9 items-center justify-center rounded border border-[var(--line)] text-[var(--fg-muted)] transition-colors hover:bg-[var(--surface)] hover:text-[var(--fg)]"
      >
        {mounted ? (
          dark ? (
            <Sun className="h-4 w-4" />
          ) : (
            <Moon className="h-4 w-4" />
          )
        ) : (
          <span className="h-4 w-4" />
        )}
      </button>
    </div>
  );
}
