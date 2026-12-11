import fs from "node:fs";
import path from "node:path";
import { CERTIFICATES, PROFILE, PROJECTS } from "@/data/profile";

const IMAGE_EXTS = new Set([".jpg", ".jpeg", ".png", ".webp", ".avif"]);

function readDirSafe(dirPath: string): string[] {
  try {
    if (!fs.existsSync(dirPath)) return [];
    return fs.readdirSync(dirPath).sort();
  } catch {
    return [];
  }
}

function formatCaption(file: string): string {
  return file
    .replace(/\.[^.]+$/, "")
    .replace(/[-_]+/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

export interface ExperiencePhoto {
  src: string;
  caption: string;
}

export interface ExtraCertificateDoc {
  id: string;
  title: string;
  imageSrc: string | null;
  pdfSrc: string | null;
}

export interface ResolvedMedia {
  avatarSrc: string | null;
  projectImages: Record<string, string[]>;
  certificateAssets: Record<
    string,
    { imageSrc: string | null; pdfSrc: string | null }
  >;
  extraCertificates: ExtraCertificateDoc[];
  experiencePhotos: ExperiencePhoto[];
  isDev: boolean;
}

export function resolvePortfolioMedia(): ResolvedMedia {
  const publicDir = path.join(process.cwd(), "public");

  // 1. Avatar
  let avatarSrc: string | null = null;
  for (const ext of IMAGE_EXTS) {
    const candidate = path.join(publicDir, `${PROFILE.avatarBase}${ext}`);
    if (fs.existsSync(candidate)) {
      avatarSrc = `/${PROFILE.avatarBase}${ext}`;
      break;
    }
  }

  // 2. Project Screenshots (supports multiple screenshots per project + keyword matching)
  const projFiles = readDirSafe(path.join(publicDir, "projects")).filter((f) =>
    IMAGE_EXTS.has(path.extname(f).toLowerCase()),
  );

  const projectImages: Record<string, string[]> = {};
  for (const p of PROJECTS) {
    const keys = [
      p.fileKey.toLowerCase(),
      ...p.matchKeywords.map((k) => k.toLowerCase()),
    ];
    const matched = projFiles.filter((file) => {
      const lower = file.toLowerCase();
      return keys.some((k) => lower.includes(k));
    });
    projectImages[p.id] = matched.map((f) => `/projects/${f}`);
  }

  // 3. Certificate Scans & PDFs (exact key OR keyword match + auto-include unmatched files)
  const certFiles = readDirSafe(path.join(publicDir, "certificates"));
  const usedCertFiles = new Set<string>();
  const certificateAssets: Record<
    string,
    { imageSrc: string | null; pdfSrc: string | null }
  > = {};

  for (const cert of CERTIFICATES) {
    const keys = [
      cert.fileKey.toLowerCase(),
      ...cert.matchKeywords.map((k) => k.toLowerCase()),
    ];

    let imageSrc: string | null = null;
    let pdfSrc: string | null = null;

    for (const file of certFiles) {
      if (usedCertFiles.has(file)) continue;
      const lower = file.toLowerCase();
      const ext = path.extname(lower);
      const isMatch = keys.some((k) => lower.includes(k));
      if (!isMatch) continue;

      if (IMAGE_EXTS.has(ext) && !imageSrc) {
        imageSrc = `/certificates/${file}`;
        usedCertFiles.add(file);
      } else if (ext === ".pdf" && !pdfSrc) {
        pdfSrc = `/certificates/${file}`;
        usedCertFiles.add(file);
      }
    }

    certificateAssets[cert.id] = { imageSrc, pdfSrc };
  }

  // Any remaining image/PDF dropped in public/certificates/ still gets displayed automatically
  const extraCertificates: ExtraCertificateDoc[] = [];
  for (const file of certFiles) {
    if (usedCertFiles.has(file)) continue;
    const ext = path.extname(file).toLowerCase();
    if (IMAGE_EXTS.has(ext)) {
      extraCertificates.push({
        id: `extra-${file}`,
        title: formatCaption(file),
        imageSrc: `/certificates/${file}`,
        pdfSrc: null,
      });
    } else if (ext === ".pdf") {
      extraCertificates.push({
        id: `extra-${file}`,
        title: formatCaption(file),
        imageSrc: null,
        pdfSrc: `/certificates/${file}`,
      });
    }
  }

  // 4. Experience & Organization Photos
  const expFiles = readDirSafe(path.join(publicDir, "experiences")).filter(
    (f) => IMAGE_EXTS.has(path.extname(f).toLowerCase()),
  );
  const experiencePhotos: ExperiencePhoto[] = expFiles.map((file) => ({
    src: `/experiences/${file}`,
    caption: formatCaption(file),
  }));

  return {
    avatarSrc,
    projectImages,
    certificateAssets,
    extraCertificates,
    experiencePhotos,
    isDev: process.env.NODE_ENV === "development",
  };
}
