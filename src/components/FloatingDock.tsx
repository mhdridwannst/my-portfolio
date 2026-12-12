"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Moon, Sun } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { useLanguage } from "@/components/LanguageProvider";

const SECTIONS = [
  { id: "top", label: { id: "Beranda", en: "Home" } },
  { id: "work", label: { id: "Projek", en: "Projects" } },
  { id: "credentials", label: { id: "Sertifikat", en: "Credentials" } },
  { id: "github", label: { id: "GitHub", en: "GitHub" } },
  { id: "contact", label: { id: "Kontak", en: "Contact" } },
];

const THEME_EVENT = "ridwan-theme-change";

function subscribeTheme(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(THEME_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(THEME_EVENT, callback);
  };
}

function getThemeSnapshot(): boolean {
  return document.documentElement.classList.contains("dark");
}

function getThemeServerSnapshot(): boolean {
  return true;
}

const emptySubscribe = () => () => {};

export function FloatingDock() {
  const { lang, setLang, toggleLang } = useLanguage();
  const [active, setActive] = useState("top");
  const dark = useSyncExternalStore(
    subscribeTheme,
    getThemeSnapshot,
    getThemeServerSnapshot,
  );
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );
  const [wib, setWib] = useState("WIB");

  useEffect(() => {
    const updateTime = () => {
      try {
        const t = new Intl.DateTimeFormat("id-ID", {
          timeZone: "Asia/Jakarta",
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        }).format(new Date());
        setWib(`${t} WIB`);
      } catch {
        setWib("WIB");
      }
    };
    updateTime();
    const timer = setInterval(updateTime, 30000);

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        }
      },
      { rootMargin: "-35% 0px -50% 0px" },
    );

    for (const s of SECTIONS) {
      const el = document.getElementById(s.id);
      if (el) observer.observe(el);
    }

    return () => {
      clearInterval(timer);
      observer.disconnect();
    };
  }, []);

  const toggleTheme = () => {
    const next = !document.documentElement.classList.contains("dark");
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("ridwan-theme", next ? "dark" : "light");
    window.dispatchEvent(new Event(THEME_EVENT));
  };

  const jumpTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      {/* Minimal Edge Framing Header (Not a sticky SaaS navbar) */}
      <header className="mx-auto flex max-w-[1440px] items-center justify-between px-6 py-6 md:px-12">
        <div className="flex items-center gap-3">
          <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em]">
            {PROFILE.name}
          </span>
          <span className="hidden font-mono text-xs text-[var(--fg-muted)] sm:inline">
            / {PROFILE.campusShort}
          </span>
        </div>

        <div className="flex items-center gap-3 font-mono text-xs sm:gap-4">
          <span className="hidden text-[var(--fg-muted)] md:inline">
            SURABAYA · {wib}
          </span>

          <button
            type="button"
            onClick={() =>
              window.dispatchEvent(new Event("ridwan-open-palette"))
            }
            aria-label={
              lang === "id" ? "Buka Command Palette" : "Open Command Palette"
            }
            className="hidden cursor-pointer items-center gap-1.5 rounded-full border border-[var(--line)] bg-[var(--elevated)] px-2.5 py-1 text-[10px] text-[var(--fg-muted)] transition-colors hover:border-[var(--line-strong)] hover:text-[var(--fg)] sm:inline-flex"
          >
            <span>⌘K</span>
          </button>

          <div
            role="group"
            aria-label={lang === "id" ? "Pilih bahasa" : "Select language"}
            className="flex items-center rounded-full border border-[var(--line)] bg-[var(--elevated)] p-0.5 text-[10px]"
          >
            {(["id", "en"] as const).map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => setLang(code)}
                className={`cursor-pointer rounded-full px-2 py-0.5 uppercase transition-colors ${
                  lang === code
                    ? "bg-[var(--fg)] font-semibold text-[var(--bg)]"
                    : "text-[var(--fg-muted)] hover:text-[var(--fg)]"
                }`}
              >
                {code}
              </button>
            ))}
          </div>

          <a
            href={PROFILE.cvUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap uppercase tracking-wider underline decoration-[var(--line-strong)] underline-offset-4 transition-opacity hover:opacity-65"
          >
            <span className="sm:hidden">CV</span>
            <span className="hidden sm:inline">Curriculum Vitae</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </header>

      {/* Bottom Spatial Floating Dock */}
      <nav
        aria-label={lang === "id" ? "Navigasi utama" : "Main navigation"}
        className="fixed bottom-4 left-1/2 z-50 max-w-[calc(100vw-1rem)] -translate-x-1/2 sm:bottom-5"
      >
        <div className="flex items-center gap-0.5 rounded-full border border-[var(--line-strong)] bg-[var(--elevated)]/85 p-1 shadow-[0_14px_40px_rgba(0,0,0,0.22)] backdrop-blur-xl sm:gap-1 sm:p-1.5">
          {SECTIONS.map((item) => {
            const isActive = active === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => jumpTo(item.id)}
                className={`relative cursor-pointer whitespace-nowrap rounded-full px-2.5 py-1.5 text-[11px] font-medium transition-colors sm:px-4 sm:text-xs ${
                  isActive
                    ? "text-[var(--bg)]"
                    : "text-[var(--fg-muted)] hover:text-[var(--fg)]"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="dock-active-pill"
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded-full bg-[var(--fg)]"
                  />
                )}
                <span>{item.label[lang]}</span>
              </button>
            );
          })}

          <div className="mx-0.5 h-4 w-px bg-[var(--line)] sm:mx-1" />

          <button
            type="button"
            onClick={toggleLang}
            aria-label={
              lang === "id" ? "Switch to English" : "Ganti ke Bahasa Indonesia"
            }
            title={
              lang === "id" ? "Switch to English" : "Ganti ke Bahasa Indonesia"
            }
            className="hidden h-8 cursor-pointer items-center justify-center rounded-full px-2 font-mono text-[11px] font-semibold uppercase text-[var(--fg)] transition-colors hover:bg-[var(--surface)] sm:flex"
          >
            {lang === "id" ? "EN" : "ID"}
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={
              lang === "id"
                ? "Ganti tema gelap atau terang"
                : "Toggle dark or light theme"
            }
            title={
              lang === "id"
                ? dark
                  ? "Beralih ke mode terang"
                  : "Beralih ke mode gelap"
                : dark
                  ? "Switch to light mode"
                  : "Switch to dark mode"
            }
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-[var(--fg)] transition-colors hover:bg-[var(--surface)]"
          >
            {mounted ? (
              dark ? (
                <Sun className="h-3.5 w-3.5" />
              ) : (
                <Moon className="h-3.5 w-3.5" />
              )
            ) : (
              <span className="h-3.5 w-3.5" />
            )}
          </button>
        </div>
      </nav>
    </>
  );
}
