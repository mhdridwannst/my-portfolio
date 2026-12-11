"use client";

import { useRef, useState } from "react";
import { motion, useMotionTemplate, useMotionValue } from "framer-motion";
import {
  ArrowUp,
  ArrowUpRight,
  Check,
  Copy,
  Download,
  Mail,
  Send,
} from "lucide-react";
import { PROFILE } from "@/data/profile";
import { GitHubIcon, LinkedInIcon, WhatsAppIcon } from "@/components/Icons";
import { Magnetic, ScrollReveal } from "@/components/MotionPrimitives";

const TOPICS = [
  "Kerja Praktik (KP)",
  "Magang Backend / IoT",
  "Network & Cybersecurity",
  "Kolaborasi Proyek",
];

export function ContactStage() {
  const panelRef = useRef<HTMLDivElement | null>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const spotlight = useMotionTemplate`radial-gradient(460px circle at ${mouseX}px ${mouseY}px, rgba(110, 168, 255, 0.14), transparent 72%)`;

  const [selectedTopic, setSelectedTopic] = useState(TOPICS[0]);
  const [senderName, setSenderName] = useState("");
  const [note, setNote] = useState("");
  const [copied, setCopied] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = panelRef.current?.getBoundingClientRect();
    if (!rect) return;
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  const buildMessage = () => {
    const intro = senderName.trim()
      ? `Halo Ridwan, saya ${senderName.trim()}.`
      : "Halo Ridwan,";
    const body = note.trim()
      ? note.trim()
      : `Saya melihat portofolio Anda dan tertarik berdiskusi mengenai peluang ${selectedTopic}.`;
    return `${intro} ${body}`;
  };

  const handleSendWhatsApp = () => {
    const text = encodeURIComponent(buildMessage());
    window.open(
      `https://wa.me/${PROFILE.whatsappNumber}?text=${text}`,
      "_blank",
      "noopener,noreferrer",
    );
  };

  const handleSendEmail = () => {
    const subject = encodeURIComponent(
      `[${selectedTopic}] Peluang untuk ${PROFILE.name}`,
    );
    const body = encodeURIComponent(buildMessage());
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer
      id="contact"
      className="scroll-mt-10 border-t border-[var(--line)] pt-20 pb-28 md:pt-28"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-12">
        <ScrollReveal>
          {/* Interactive High-Contrast Contact Studio Panel */}
          <div
            ref={panelRef}
            onMouseMove={handleMouseMove}
            className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#0D1016] p-7 text-[#F2F1ED] shadow-[0_30px_80px_rgba(0,0,0,0.28)] sm:p-12 lg:p-16"
          >
            {/* Subtle cursor-following spotlight */}
            <motion.div
              aria-hidden="true"
              style={{ background: spotlight }}
              className="pointer-events-none absolute inset-0"
            />

            <div className="relative grid gap-12 lg:grid-cols-12">
              {/* Left: Bold Headline & Direct Channels */}
              <div className="flex flex-col justify-between lg:col-span-6">
                <div>
                  <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-[#6EA8FF]">
                    <span className="h-2 w-2 rounded-full bg-emerald-400" />
                    04 / Open Channel · 2026
                  </span>

                  <h2 className="mt-5 font-display text-3xl leading-[1.06] font-bold tracking-[-0.035em] text-white sm:text-5xl">
                    Mari mulai diskusi untuk tim Anda.
                  </h2>

                  <p className="mt-4 max-w-md text-sm leading-relaxed text-zinc-400">
                    Siap berkontribusi untuk Kerja Praktik (KP), magang, maupun
                    kolaborasi teknis di bidang Telekomunikasi, IoT, Backend,
                    Computer Vision, dan Network Security.
                  </p>
                </div>

                {/* Direct Contact Links */}
                <div className="mt-10 space-y-4">
                  <button
                    type="button"
                    onClick={copyEmail}
                    className="group flex w-full cursor-pointer items-center justify-between gap-3 rounded-2xl border border-white/12 bg-white/[0.03] px-5 py-4 text-left transition-colors hover:border-[#6EA8FF]/50 hover:bg-white/[0.06]"
                  >
                    <div>
                      <div className="font-mono text-[10px] uppercase tracking-wider text-zinc-400">
                        Email Langsung
                      </div>
                      <div className="mt-0.5 break-all font-mono text-sm font-medium text-white sm:text-base">
                        {PROFILE.email}
                      </div>
                    </div>
                    <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-white/15 px-3 py-1.5 font-mono text-[11px] text-zinc-300 group-hover:border-white/40 group-hover:text-white">
                      {copied ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-400" />
                          Tersalin
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          Salin
                        </>
                      )}
                    </span>
                  </button>

                  <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                    <a
                      href={PROFILE.linkedinUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="group flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.02] px-4 py-3 font-mono text-xs text-zinc-300 transition-colors hover:border-white/30 hover:text-white"
                    >
                      <span className="inline-flex items-center gap-2">
                        <LinkedInIcon className="h-3.5 w-3.5" />
                        LinkedIn
                      </span>
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>

                    <a
                      href={PROFILE.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="group flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.02] px-4 py-3 font-mono text-xs text-zinc-300 transition-colors hover:border-white/30 hover:text-white"
                    >
                      <span className="inline-flex items-center gap-2">
                        <GitHubIcon className="h-3.5 w-3.5" />
                        GitHub
                      </span>
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>

                    <a
                      href={PROFILE.cvUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="group col-span-2 flex items-center justify-between rounded-xl border border-[#6EA8FF]/35 bg-[#6EA8FF]/10 px-4 py-3 font-mono text-xs text-[#6EA8FF] transition-colors hover:bg-[#6EA8FF] hover:text-[#0D1016] sm:col-span-1"
                    >
                      <span className="inline-flex items-center gap-2">
                        <Download className="h-3.5 w-3.5" />
                        CV PDF
                      </span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </div>

              {/* Right: Interactive Quick Message Composer */}
              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-sm sm:p-7 lg:col-span-6">
                <div className="font-mono text-[11px] uppercase tracking-wider text-zinc-400">
                  Kirim Pesan Cepat
                </div>

                {/* Step 1: Select Topic */}
                <div className="mt-4 flex flex-wrap gap-2">
                  {TOPICS.map((topic) => {
                    const active = selectedTopic === topic;
                    return (
                      <button
                        key={topic}
                        type="button"
                        onClick={() => setSelectedTopic(topic)}
                        className={`cursor-pointer rounded-full px-3.5 py-1.5 font-mono text-[11px] transition-all ${
                          active
                            ? "bg-white font-semibold text-[#0D1016]"
                            : "border border-white/15 text-zinc-300 hover:border-white/40 hover:text-white"
                        }`}
                      >
                        {topic}
                      </button>
                    );
                  })}
                </div>

                {/* Step 2: Optional Name & Note */}
                <div className="mt-5 space-y-3">
                  <input
                    type="text"
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder="Nama / Perusahaan (opsional)"
                    className="w-full rounded-xl border border-white/12 bg-black/30 px-4 py-3 text-sm text-white placeholder:text-zinc-500 focus:border-[#6EA8FF] focus:outline-none"
                  />
                  <textarea
                    rows={3}
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder={`Tulis detail singkat tentang ${selectedTopic} (opsional)...`}
                    className="w-full resize-none rounded-xl border border-white/12 bg-black/30 px-4 py-3 text-sm text-white placeholder:text-zinc-500 focus:border-[#6EA8FF] focus:outline-none"
                  />
                </div>

                {/* Step 3: Instant Send Actions */}
                <div className="mt-5 flex flex-wrap items-center gap-3">
                  <Magnetic>
                    <button
                      type="button"
                      onClick={handleSendWhatsApp}
                      className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-white px-5 py-3 text-xs font-semibold uppercase tracking-wider text-[#0D1016] transition-opacity hover:opacity-90"
                    >
                      <WhatsAppIcon className="h-4 w-4 text-emerald-600" />
                      Kirim via WhatsApp
                      <Send className="h-3.5 w-3.5" />
                    </button>
                  </Magnetic>

                  <Magnetic>
                    <button
                      type="button"
                      onClick={handleSendEmail}
                      className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/20 px-5 py-3 text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-white/10"
                    >
                      <Mail className="h-3.5 w-3.5" />
                      Kirim via Email
                    </button>
                  </Magnetic>
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>

        {/* Bottom Architectural Signature + Magnetic Back to Top */}
        <div className="mt-10 flex flex-col items-center justify-between gap-4 font-mono text-xs text-[var(--fg-muted)] sm:flex-row">
          <div>
            © 2026 <strong className="text-[var(--fg)]">{PROFILE.name}</strong>{" "}
            — {PROFILE.campus}
          </div>

          <Magnetic>
            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[var(--line-strong)] px-4 py-2 text-[11px] uppercase tracking-wider text-[var(--fg)] transition-colors hover:bg-[var(--fg)] hover:text-[var(--bg)]"
            >
              Kembali ke Atas
              <ArrowUp className="h-3.5 w-3.5" />
            </button>
          </Magnetic>
        </div>
      </div>
    </footer>
  );
}
