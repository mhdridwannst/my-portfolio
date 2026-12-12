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
import { PROFILE, pickLang } from "@/data/profile";
import { GitHubIcon, LinkedInIcon, WhatsAppIcon } from "@/components/Icons";
import { useLanguage } from "@/components/LanguageProvider";
import { Magnetic, ScrollReveal } from "@/components/MotionPrimitives";

const TOPICS = [
  { id: "Kerja Praktik (KP)", en: "Internship (KP)" },
  { id: "Magang Backend / IoT", en: "Backend / IoT Internship" },
  { id: "Network & Cybersecurity", en: "Network & Cybersecurity" },
  { id: "Kolaborasi Proyek", en: "Project Collaboration" },
];

export function ContactStage() {
  const { lang } = useLanguage();
  const panelRef = useRef<HTMLDivElement | null>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const spotlight = useMotionTemplate`radial-gradient(460px circle at ${mouseX}px ${mouseY}px, var(--accent-soft), transparent 72%)`;

  const [topicIdx, setTopicIdx] = useState(0);
  const [senderName, setSenderName] = useState("");
  const [note, setNote] = useState("");
  const [copied, setCopied] = useState(false);

  const selectedTopic = TOPICS[topicIdx][lang];

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = panelRef.current?.getBoundingClientRect();
    if (!rect) return;
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  const buildMessage = () => {
    if (lang === "id") {
      const intro = senderName.trim()
        ? `Halo Ridwan, saya ${senderName.trim()}.`
        : "Halo Ridwan,";
      const body = note.trim()
        ? note.trim()
        : `Saya melihat portofolio Anda dan tertarik berdiskusi mengenai peluang ${selectedTopic}.`;
      return `${intro} ${body}`;
    }

    const intro = senderName.trim()
      ? `Hi Ridwan, I'm ${senderName.trim()}.`
      : "Hi Ridwan,";
    const body = note.trim()
      ? note.trim()
      : `I reviewed your portfolio and would like to discuss opportunities regarding ${selectedTopic}.`;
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
      lang === "id"
        ? `[${selectedTopic}] Peluang untuk ${PROFILE.name}`
        : `[${selectedTopic}] Opportunity for ${PROFILE.name}`,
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
          {/* Interactive Theme-Adaptive Contact Studio Panel */}
          <div
            ref={panelRef}
            onMouseMove={handleMouseMove}
            className="relative overflow-hidden rounded-3xl border border-[var(--line-strong)] bg-[var(--elevated)] p-7 text-[var(--fg)] shadow-[0_24px_70px_rgba(0,0,0,0.08)] dark:shadow-[0_30px_80px_rgba(0,0,0,0.35)] sm:p-12 lg:p-16"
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
                  <span className="inline-flex items-center font-mono text-xs uppercase tracking-[0.18em] text-[var(--accent)]">
                    04 / Open Channel · 2026
                  </span>

                  <h2 className="mt-5 font-display text-3xl leading-[1.06] font-bold tracking-[-0.035em] text-[var(--fg)] sm:text-5xl">
                    {lang === "id"
                      ? "Mari mulai diskusi untuk tim Anda."
                      : "Let's start a conversation for your team."}
                  </h2>

                  <p className="mt-4 max-w-md text-sm leading-relaxed text-[var(--fg-muted)]">
                    {lang === "id"
                      ? "Siap berkontribusi untuk Kerja Praktik (KP), magang, maupun kolaborasi teknis di bidang Telekomunikasi, IoT, Backend, Computer Vision, dan Network Security."
                      : "Ready to contribute to internships, engineering roles, or technical collaborations across Telecommunication, IoT, Backend, Computer Vision, and Network Security."}
                  </p>
                </div>

                {/* Direct Contact Links */}
                <div className="mt-10 space-y-4">
                  <button
                    type="button"
                    onClick={copyEmail}
                    className="group flex w-full cursor-pointer items-center justify-between gap-3 rounded-2xl border border-[var(--line)] bg-[var(--surface)]/60 px-5 py-4 text-left transition-colors hover:border-[var(--accent)]/60 hover:bg-[var(--surface)]"
                  >
                    <div>
                      <div className="font-mono text-[10px] uppercase tracking-wider text-[var(--fg-muted)]">
                        {lang === "id" ? "Email Langsung" : "Direct Email"}
                      </div>
                      <div className="mt-0.5 break-all font-mono text-sm font-medium text-[var(--fg)] sm:text-base">
                        {PROFILE.email}
                      </div>
                    </div>
                    <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[var(--line-strong)] px-3 py-1.5 font-mono text-[11px] text-[var(--fg-muted)] group-hover:border-[var(--fg)] group-hover:text-[var(--fg)]">
                      {copied ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-500" />
                          {lang === "id" ? "Tersalin" : "Copied"}
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          {lang === "id" ? "Salin" : "Copy"}
                        </>
                      )}
                    </span>
                  </button>

                  <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                    <a
                      href={PROFILE.linkedinUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="group flex items-center justify-between rounded-xl border border-[var(--line)] bg-[var(--surface)]/40 px-4 py-3 font-mono text-xs text-[var(--fg-muted)] transition-colors hover:border-[var(--line-strong)] hover:text-[var(--fg)]"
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
                      className="group flex items-center justify-between rounded-xl border border-[var(--line)] bg-[var(--surface)]/40 px-4 py-3 font-mono text-xs text-[var(--fg-muted)] transition-colors hover:border-[var(--line-strong)] hover:text-[var(--fg)]"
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
                      className="group col-span-2 flex items-center justify-between rounded-xl border border-[var(--accent)]/35 bg-[var(--accent-soft)] px-4 py-3 font-mono text-xs text-[var(--accent)] transition-colors hover:bg-[var(--accent)] hover:text-[var(--bg)] sm:col-span-1"
                    >
                      <span className="inline-flex items-center gap-2">
                        <Download className="h-3.5 w-3.5" />
                        CV
                      </span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </div>

              {/* Right: Interactive Quick Message Composer */}
              <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface)]/65 p-6 backdrop-blur-sm sm:p-7 lg:col-span-6">
                <div className="font-mono text-[11px] uppercase tracking-wider text-[var(--fg-muted)]">
                  {lang === "id" ? "Kirim Pesan Cepat" : "Quick Message"}
                </div>

                {/* Step 1: Select Topic */}
                <div className="mt-4 flex flex-wrap gap-2">
                  {TOPICS.map((topic, idx) => {
                    const active = topicIdx === idx;
                    return (
                      <button
                        key={topic.id}
                        type="button"
                        onClick={() => setTopicIdx(idx)}
                        className={`cursor-pointer rounded-full px-3.5 py-1.5 font-mono text-[11px] transition-all ${
                          active
                            ? "bg-[var(--fg)] font-semibold text-[var(--bg)]"
                            : "border border-[var(--line-strong)] text-[var(--fg-muted)] hover:border-[var(--fg)] hover:text-[var(--fg)]"
                        }`}
                      >
                        {topic[lang]}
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
                    placeholder={
                      lang === "id"
                        ? "Nama / Perusahaan (opsional)"
                        : "Name / Company (optional)"
                    }
                    className="w-full rounded-xl border border-[var(--line)] bg-[var(--bg)] px-4 py-3 text-sm text-[var(--fg)] placeholder:text-[var(--fg-muted)]/70 focus:border-[var(--accent)] focus:outline-none"
                  />
                  <textarea
                    rows={3}
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder={
                      lang === "id"
                        ? `Tulis detail singkat tentang ${selectedTopic} (opsional)...`
                        : `Write a brief note about ${selectedTopic} (optional)...`
                    }
                    className="w-full resize-none rounded-xl border border-[var(--line)] bg-[var(--bg)] px-4 py-3 text-sm text-[var(--fg)] placeholder:text-[var(--fg-muted)]/70 focus:border-[var(--accent)] focus:outline-none"
                  />
                </div>

                {/* Step 3: Instant Send Actions */}
                <div className="mt-5 flex flex-wrap items-center gap-3">
                  <Magnetic>
                    <button
                      type="button"
                      onClick={handleSendWhatsApp}
                      className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[var(--fg)] px-5 py-3 text-xs font-semibold uppercase tracking-wider text-[var(--bg)] transition-opacity hover:opacity-90"
                    >
                      <WhatsAppIcon className="h-4 w-4" />
                      {lang === "id"
                        ? "Kirim via WhatsApp"
                        : "Send via WhatsApp"}
                      <Send className="h-3.5 w-3.5" />
                    </button>
                  </Magnetic>

                  <Magnetic>
                    <button
                      type="button"
                      onClick={handleSendEmail}
                      className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[var(--line-strong)] px-5 py-3 text-xs font-semibold uppercase tracking-wider text-[var(--fg)] transition-colors hover:bg-[var(--elevated)]"
                    >
                      <Mail className="h-3.5 w-3.5" />
                      {lang === "id" ? "Kirim via Email" : "Send via Email"}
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
            — {pickLang(PROFILE.campus, lang)}
          </div>

          <Magnetic>
            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[var(--line-strong)] px-4 py-2 text-[11px] uppercase tracking-wider text-[var(--fg)] transition-colors hover:bg-[var(--fg)] hover:text-[var(--bg)]"
            >
              {lang === "id" ? "Kembali ke Atas" : "Back to Top"}
              <ArrowUp className="h-3.5 w-3.5" />
            </button>
          </Magnetic>
        </div>
      </div>
    </footer>
  );
}
