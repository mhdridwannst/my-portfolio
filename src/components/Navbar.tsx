"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Command, Menu, X } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { CommandMenu } from "@/components/CommandMenu";
import { ThemeToggle } from "@/components/ThemeToggle";

const NAV_LINKS = [
  { href: "#projects", label: "Proyek" },
  { href: "#github", label: "GitHub" },
  { href: "#credentials", label: "Kredensial" },
  { href: "#skills", label: "Keahlian" },
  { href: "#contact", label: "Kontak" },
];

export function Navbar() {
  const [cmdOpen, setCmdOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCmdOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-zinc-200/80 bg-[#F7F8FA]/80 backdrop-blur-md dark:border-zinc-800/80 dark:bg-[#09090B]/80">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
          {/* Brand */}
          <Link href="/" className="group flex items-center gap-3">
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-zinc-900 font-mono text-xs font-semibold text-white transition-transform group-hover:scale-105 dark:bg-white dark:text-zinc-950">
              {PROFILE.initials}
            </span>
            <div className="leading-tight">
              <span className="block font-display text-sm font-semibold tracking-tight text-zinc-950 dark:text-white">
                {PROFILE.name}
              </span>
              <span className="block font-mono text-[10px] text-zinc-500 dark:text-zinc-400">
                PENS · D4 Telkom
              </span>
            </div>
          </Link>

          {/* Desktop Links */}
          <nav className="hidden items-center gap-1 md:flex">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="rounded-lg px-3 py-1.5 text-sm font-medium text-zinc-600 transition-colors hover:bg-zinc-200/60 hover:text-zinc-950 dark:text-zinc-400 dark:hover:bg-zinc-800/70 dark:hover:text-white"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right Controls */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setCmdOpen(true)}
              className="hidden h-9 cursor-pointer items-center gap-2 rounded-xl border border-zinc-200 bg-white px-3 font-mono text-xs text-zinc-500 transition-colors hover:border-zinc-300 hover:text-zinc-900 sm:inline-flex dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:border-zinc-700 dark:hover:text-zinc-100"
            >
              <Command className="h-3.5 w-3.5" />
              <span>Ctrl K</span>
            </button>

            <ThemeToggle />

            <a
              href={PROFILE.cvUrl}
              target="_blank"
              rel="noreferrer"
              className="hidden h-9 items-center rounded-xl bg-blue-600 px-3.5 text-xs font-semibold text-white transition-colors hover:bg-blue-700 sm:inline-flex dark:bg-blue-600 dark:hover:bg-blue-500"
            >
              Unduh CV
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Menu navigasi"
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-zinc-200 bg-white text-zinc-700 md:hidden dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
            >
              {mobileOpen ? (
                <X className="h-4 w-4" />
              ) : (
                <Menu className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Nav Drawer */}
        {mobileOpen && (
          <div className="border-t border-zinc-200 bg-white px-6 py-4 md:hidden dark:border-zinc-800 dark:bg-[#0D0D10]">
            <div className="flex flex-col gap-2">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg px-3 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-800"
                >
                  {link.label}
                </a>
              ))}
              <a
                href={PROFILE.cvUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-2 rounded-xl bg-blue-600 px-4 py-2.5 text-center text-sm font-semibold text-white"
              >
                Unduh CV (PDF)
              </a>
            </div>
          </div>
        )}
      </header>

      <CommandMenu open={cmdOpen} onClose={() => setCmdOpen(false)} />
    </>
  );
}
