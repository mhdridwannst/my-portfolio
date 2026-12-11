"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Moon, Sun } from "lucide-react";
import { PROFILE } from "@/data/profile";

const SECTIONS = [
  { id: "top", label: "Beranda" },
  { id: "work", label: "Projek" },
  { id: "credentials", label: "Sertifikat" },
  { id: "github", label: "GitHub" },
  { id: "contact", label: "Kontak" },
];

export function FloatingDock() {
  const [active, setActive] = useState("top");
  const [dark, setDark] = useState(true);
  const [mounted, setMounted] = useState(false);
  const [wib, setWib] = useState("WIB");

  useEffect(() => {
    setDark(document.documentElement.classList.contains("dark"));
    setMounted(true);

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
    setDark(next);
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
          <span className="h-2 w-2 rounded-full bg-emerald-500" />
          <span className="font-mono text-xs uppercase tracking-[0.16em]">
            {PROFILE.name}
          </span>
          <span className="hidden font-mono text-xs text-[var(--fg-muted)] sm:inline">
            / {PROFILE.campusShort}
          </span>
        </div>

        <div className="flex items-center gap-5 font-mono text-xs">
          <span className="hidden text-[var(--fg-muted)] md:inline">
            SURABAYA · {wib}
          </span>

          <a
            href={PROFILE.cvUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 uppercase tracking-wider underline decoration-[var(--line-strong)] underline-offset-4 transition-opacity hover:opacity-65"
          >
            CV PDF
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </header>

      {/* Bottom Spatial Floating Dock */}
      <nav
        aria-label="Navigasi utama"
        className="fixed bottom-5 left-1/2 z-50 -translate-x-1/2"
      >
        <div className="flex items-center gap-1 rounded-full border border-[var(--line-strong)] bg-[var(--elevated)]/85 p-1.5 shadow-[0_14px_40px_rgba(0,0,0,0.22)] backdrop-blur-xl">
          {SECTIONS.map((item) => {
            const isActive = active === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => jumpTo(item.id)}
                className={`relative cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors sm:px-4 ${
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
                <span>{item.label}</span>
              </button>
            );
          })}

          <div className="mx-1 h-4 w-px bg-[var(--line)]" />

          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Ganti tema gelap atau terang"
            title={dark ? "Beralih ke mode terang" : "Beralih ke mode gelap"}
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
