export interface GitHubRepo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
  fork: boolean;
}

export async function getGitHubRepos(limit = 6): Promise<GitHubRepo[]> {
  const username = process.env.GITHUB_USERNAME;
  if (!username) return [];

  const headers: HeadersInit = {
    Accept: "application/vnd.github+json",
    "User-Agent": "nextjs-portfolio",
  };

  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }

  try {
    const res = await fetch(
      `https://api.github.com/users/${username}/repos?sort=updated&per_page=20`,
      {
        headers,
        next: { revalidate: 3600 },
      },
    );

    if (!res.ok) return [];

    const repos: GitHubRepo[] = await res.json();

    return repos.filter((repo) => !repo.fork).slice(0, limit);
  } catch {
    return [];
  }
}
