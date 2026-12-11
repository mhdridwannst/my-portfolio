import { HIDDEN_REPOS, PROFILE, REPO_OVERRIDES } from "@/data/profile";

export interface CuratedRepo {
  id: number;
  name: string;
  description: string;
  html_url: string;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
}

export interface GitHubPayload {
  repos: CuratedRepo[];
  totalRepos: number;
  totalStars: number;
  languages: { name: string; percent: number }[];
}

interface RawRepo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
  fork: boolean;
}

export async function getGitHubPayload(): Promise<GitHubPayload> {
  const username = process.env.GITHUB_USERNAME || PROFILE.githubUsername;
  const headers: HeadersInit = {
    Accept: "application/vnd.github+json",
    "User-Agent": "mhd-ridwan-portfolio",
  };

  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }

  try {
    const res = await fetch(
      `https://api.github.com/users/${username}/repos?sort=updated&per_page=30`,
      { headers, cache: "no-store" },
    );

    if (!res.ok) {
      return { repos: [], totalRepos: 0, totalStars: 0, languages: [] };
    }

    const raw: RawRepo[] = await res.json();
    const own = raw.filter((r) => !r.fork);
    const totalStars = own.reduce((sum, r) => sum + r.stargazers_count, 0);

    const langCounts = new Map<string, number>();
    for (const r of own) {
      if (r.language) {
        langCounts.set(r.language, (langCounts.get(r.language) ?? 0) + 1);
      }
    }

    const sumLangs =
      Array.from(langCounts.values()).reduce((a, b) => a + b, 0) || 1;
    const languages = Array.from(langCounts.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
      .map(([name, count]) => ({
        name,
        percent: Math.round((count / sumLangs) * 100),
      }));

    const repos = own
      .filter((r) => !HIDDEN_REPOS.has(r.name))
      .slice(0, 8)
      .map((r) => ({
        id: r.id,
        name: r.name,
        description:
          REPO_OVERRIDES[r.name]?.description?.id ??
          r.description ??
          "Repositori kode sumber dan dokumentasi teknis.",
        html_url: r.html_url,
        language: r.language,
        stargazers_count: r.stargazers_count,
        forks_count: r.forks_count,
        updated_at: r.updated_at,
      }));

    return { repos, totalRepos: own.length, totalStars, languages };
  } catch {
    return { repos: [], totalRepos: 0, totalStars: 0, languages: [] };
  }
}
