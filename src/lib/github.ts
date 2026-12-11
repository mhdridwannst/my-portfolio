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
  tag?: string;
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

export async function getCuratedRepos(limit = 6): Promise<CuratedRepo[]> {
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
      `https://api.github.com/users/${username}/repos?sort=updated&per_page=20`,
      { headers, cache: "no-store" },
    );

    if (!res.ok) return [];

    const data: RawRepo[] = await res.json();

    return data
      .filter((r) => !r.fork && !HIDDEN_REPOS.has(r.name))
      .slice(0, limit)
      .map((r) => {
        const override = REPO_OVERRIDES[r.name];
        return {
          id: r.id,
          name: r.name,
          description:
            override?.description ||
            r.description ||
            "Repositori kode sumber dan dokumentasi teknis.",
          html_url: r.html_url,
          language: r.language,
          stargazers_count: r.stargazers_count,
          forks_count: r.forks_count,
          updated_at: r.updated_at,
          tag: override?.tag,
        };
      });
  } catch {
    return [];
  }
}
