"use client";

import { useEffect, useState } from "react";
import {
  Award,
  Briefcase,
  Check,
  Copy,
  Download,
  FolderGit2,
  Mail,
  Moon,
  Search,
  Sparkles,
  Sun,
  X,
} from "lucide-react";
import { PROFILE } from "@/data/profile";

interface ActionItem {
  id: string;
  label: string;
  hint: string;
  icon: React.ReactNode;
  run: () => void;
}

export function CommandMenu({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [query, setQuery] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (open) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", onKeyDown);
    } else {
      setQuery("");
    }
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  const scrollTo = (id: string) => {
    onClose();
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const toggleTheme = () => {
    const nextDark = !document.documentElement.classList.contains("dark");
    document.documentElement.classList.toggle("dark", nextDark);
    localStorage.setItem("ridwan-theme", nextDark ? "dark" : "light");
    onClose();
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => {
        setCopied(false);
        onClose();
      }, 900);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const actions: ActionItem[] = [
    {
      id: "projects",
      label: "Lihat Studi Kasus & Proyek",
      hint: "#projects",
      icon: <Briefcase className="h-4 w-4" />,
      run: () => scrollTo("projects"),
    },
    {
      id: "github",
      label: "Repositori GitHub Terkurasi",
      hint: "#github",
      icon: <FolderGit2 className="h-4 w-4" />,
      run: () => scrollTo("github"),
    },
    {
      id: "credentials",
      label: "Pendidikan, Organisasi & 9 Sertifikasi",
      hint: "#credentials",
      icon: <Award className="h-4 w-4" />,
      run: () => scrollTo("credentials"),
    },
    {
      id: "skills",
      label: "Keahlian Teknis & Stack",
      hint: "#skills",
      icon: <Sparkles className="h-4 w-4" />,
      run: () => scrollTo("skills"),
    },
    {
      id: "theme",
      label: "Ganti Tema Gelap / Terang",
      hint: "Theme",
      icon: (
        <span className="flex items-center">
          <Sun className="hidden h-4 w-4 dark:block" />
          <Moon className="block h-4 w-4 dark:hidden" />
        </span>
      ),
      run: toggleTheme,
    },
    {
      id: "email",
      label: copied
        ? "Email Berhasil Disalin!"
        : `Salin Email (${PROFILE.email})`,
      hint: "Clipboard",
      icon: copied ? (
        <Check className="h-4 w-4 text-emerald-500" />
      ) : (
        <Copy className="h-4 w-4" />
      ),
      run: copyEmail,
    },
    {
      id: "cv",
      label: "Unduh CV (PDF)",
      hint: "PDF",
      icon: <Download className="h-4 w-4" />,
      run: () => {
        window.open(PROFILE.cvUrl, "_blank");
        onClose();
      },
    },
    {
      id: "contact",
      label: "Hubungi via WhatsApp / Email",
      hint: "#contact",
      icon: <Mail className="h-4 w-4" />,
      run: () => scrollTo("contact"),
    },
  ];

  const filtered = actions.filter(
    (a) =>
      a.label.toLowerCase().includes(query.toLowerCase()) ||
      a.hint.toLowerCase().includes(query.toLowerCase()),
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/50 px-4 pt-[14vh] backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="animate-modal w-full max-w-lg overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-2xl dark:border-zinc-800 dark:bg-[#111114]"
      >
        <div className="flex items-center gap-3 border-b border-zinc-200 px-4 py-3.5 dark:border-zinc-800">
          <Search className="h-4 w-4 text-zinc-400" />
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari bagian, proyek, sertifikasi, atau ganti tema..."
            className="w-full bg-transparent text-sm text-zinc-900 placeholder:text-zinc-400 focus:outline-none dark:text-zinc-100"
          />
          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer rounded-md p-1 text-zinc-400 hover:bg-zinc-100 hover:text-zinc-700 dark:hover:bg-zinc-800 dark:hover:text-zinc-200"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-80 overflow-y-auto p-2">
          {filtered.length > 0 ? (
            filtered.map((action) => (
              <button
                key={action.id}
                type="button"
                onClick={action.run}
                className="flex w-full cursor-pointer items-center justify-between rounded-xl px-3 py-2.5 text-left text-sm text-zinc-700 transition-colors hover:bg-zinc-100 hover:text-zinc-950 dark:text-zinc-300 dark:hover:bg-zinc-800/80 dark:hover:text-white"
              >
                <span className="flex items-center gap-3">
                  <span className="text-zinc-400">{action.icon}</span>
                  <span>{action.label}</span>
                </span>
                <span className="font-mono text-[11px] text-zinc-400">
                  {action.hint}
                </span>
              </button>
            ))
          ) : (
            <p className="py-8 text-center text-xs text-zinc-500">
              Perintah tidak ditemukan.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
