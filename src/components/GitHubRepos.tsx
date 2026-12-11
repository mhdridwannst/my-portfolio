import { ArrowUpRight, GitFork, Star } from "lucide-react";
import { getCuratedRepos } from "@/lib/github";

const LANG_COLORS: Record<string, string> = {
  Python: "bg-blue-500",
  Go: "bg-cyan-500",
  TypeScript: "bg-indigo-500",
  JavaScript: "bg-amber-400",
  "Jupyter Notebook": "bg-orange-500",
};

export async function GitHubRepos() {
  const repos = await getCuratedRepos(6);

  if (repos.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-zinc-300 bg-white p-8 text-sm text-zinc-500 dark:border-zinc-800 dark:bg-[#111114] dark:text-zinc-400">
        Pastikan{" "}
        <code className="font-mono text-zinc-900 dark:text-zinc-100">
          GITHUB_USERNAME
        </code>{" "}
        sudah dikonfigurasi di <code className="font-mono">.env.local</code>.
      </div>
    );
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {repos.map((repo) => (
        <a
          key={repo.id}
          href={repo.html_url}
          target="_blank"
          rel="noreferrer"
          className="group flex flex-col justify-between rounded-2xl border border-zinc-200/90 bg-white p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-500/40 hover:shadow-[0_12px_30px_rgba(15,23,42,0.06)] dark:border-zinc-800/90 dark:bg-[#111114] dark:hover:border-blue-500/50"
        >
          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-[11px] font-medium text-blue-600 dark:text-blue-400">
                {repo.tag || "Repository"}
              </span>
              <ArrowUpRight className="h-4 w-4 text-zinc-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-blue-500" />
            </div>

            <h3 className="mt-2.5 truncate font-mono text-sm font-semibold text-zinc-950 group-hover:text-blue-600 dark:text-white dark:group-hover:text-blue-400">
              {repo.name}
            </h3>

            <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
              {repo.description}
            </p>
          </div>

          <div className="mt-5 flex items-center justify-between border-t border-zinc-100 pt-3.5 font-mono text-[11px] text-zinc-500 dark:border-zinc-800/80 dark:text-zinc-400">
            <span className="inline-flex items-center gap-1.5 text-zinc-700 dark:text-zinc-300">
              <span
                className={`h-2 w-2 rounded-full ${
                  LANG_COLORS[repo.language || ""] || "bg-zinc-400"
                }`}
              />
              {repo.language || "Code"}
            </span>
            <div className="flex items-center gap-3">
              <span className="inline-flex items-center gap-1">
                <Star className="h-3 w-3" />
                {repo.stargazers_count}
              </span>
              <span className="inline-flex items-center gap-1">
                <GitFork className="h-3 w-3" />
                {repo.forks_count}
              </span>
              <span>{repo.updated_at.slice(0, 7)}</span>
            </div>
          </div>
        </a>
      ))}
    </div>
  );
}
