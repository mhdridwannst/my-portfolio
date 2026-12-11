"use client";

import { useEffect, useState } from "react";
import { GraduationCap, MapPin, User } from "lucide-react";
import { PROFILE } from "@/data/profile";

export function PortraitCard() {
  const [imgError, setImgError] = useState(false);
  const [wibTime, setWibTime] = useState<string>("--:-- WIB");

  useEffect(() => {
    const updateClock = () => {
      try {
        const now = new Date();
        const formatted = new Intl.DateTimeFormat("id-ID", {
          timeZone: "Asia/Jakarta",
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        }).format(now);
        setWibTime(`${formatted} WIB`);
      } catch {
        setWibTime("Surabaya · WIB");
      }
    };

    updateClock();
    const timer = setInterval(updateClock, 30000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative mx-auto w-full max-w-md lg:ml-auto lg:mr-0">
      {/* Main Studio Portrait Frame */}
      <div className="overflow-hidden rounded-3xl border border-zinc-200/90 bg-white p-3 shadow-[0_20px_50px_rgba(15,23,42,0.08)] dark:border-zinc-800 dark:bg-[#111114] dark:shadow-[0_24px_60px_rgba(0,0,0,0.45)]">
        {/* Photo Container (4:5 editorial ratio) */}
        <div className="relative aspect-[4/4.6] w-full overflow-hidden rounded-2xl bg-zinc-100 dark:bg-zinc-900">
          {!imgError ? (
            <img
              src={PROFILE.avatarUrl}
              alt={`Foto profil ${PROFILE.name}`}
              onError={() => setImgError(true)}
              className="h-full w-full object-cover object-top transition-transform duration-500 hover:scale-[1.02]"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-b from-zinc-100 to-zinc-200/80 p-8 text-center dark:from-zinc-900 dark:to-zinc-950">
              <div className="flex h-20 w-20 items-center justify-center rounded-full border border-zinc-300 bg-white text-zinc-400 shadow-xs dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-500">
                <User className="h-9 w-9" />
              </div>
              <p className="mt-5 font-display text-base font-semibold text-zinc-900 dark:text-zinc-100">
                {PROFILE.name}
              </p>
              <p className="mt-1.5 max-w-[220px] font-mono text-[11px] leading-relaxed text-zinc-500 dark:text-zinc-400">
                Taruh foto terbaikmu di{" "}
                <span className="font-semibold text-blue-600 dark:text-blue-400">
                  public/ridwan.jpg
                </span>{" "}
                agar tampil otomatis di frame ini.
              </p>
            </div>
          )}

          {/* Top Floating Location + Live Clock Pill */}
          <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-zinc-950/65 px-3 py-1 font-mono text-[11px] text-white backdrop-blur-md">
              <MapPin className="h-3 w-3 text-blue-400" />
              Surabaya
            </span>
            <span className="rounded-full border border-white/25 bg-zinc-950/65 px-3 py-1 font-mono text-[11px] text-zinc-100 backdrop-blur-md">
              {wibTime}
            </span>
          </div>

          {/* Bottom Subtle Gradient Overlay Caption */}
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/35 to-transparent px-4 pt-12 pb-4 text-white">
            <p className="font-display text-lg font-semibold leading-tight">
              {PROFILE.name}
            </p>
            <p className="mt-0.5 text-xs text-zinc-200">
              {PROFILE.degree} · {PROFILE.campusShort}
            </p>
          </div>
        </div>

        {/* Academic Proof Bar underneath portrait */}
        <div className="mt-3 grid grid-cols-3 gap-2">
          <div className="rounded-2xl bg-zinc-50 p-3 dark:bg-zinc-900/90">
            <div className="flex items-center gap-1 text-[10px] font-medium uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
              <GraduationCap className="h-3 w-3 text-blue-600 dark:text-blue-400" />
              IPK
            </div>
            <div className="mt-1 font-mono text-sm font-semibold text-zinc-950 dark:text-white">
              3.33
            </div>
          </div>

          <div className="rounded-2xl bg-zinc-50 p-3 dark:bg-zinc-900/90">
            <div className="text-[10px] font-medium uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
              Sertifikasi
            </div>
            <div className="mt-1 font-mono text-sm font-semibold text-zinc-950 dark:text-white">
              9 Verified
            </div>
          </div>

          <div className="rounded-2xl bg-zinc-50 p-3 dark:bg-zinc-900/90">
            <div className="text-[10px] font-medium uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
              Kampus
            </div>
            <div className="mt-1 font-mono text-sm font-semibold text-blue-600 dark:text-blue-400">
              PENS
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
