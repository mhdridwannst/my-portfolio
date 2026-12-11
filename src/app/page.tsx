import Link from "next/link";
import { ArrowUpRight, GitFork, Github, Mail, Star } from "lucide-react";
import { FEATURED_PROJECTS, TECH_MATRIX } from "@/data/projects";
import { getGitHubRepos } from "@/lib/github";

export default async function Home() {
  const repos = await getGitHubRepos(6);
  const githubUsername = process.env.GITHUB_USERNAME || "username_kamu";

  return (
    <div className="min-h-screen bg-[#09090B] text-zinc-100">
      {/* Top Navigation */}
      <header className="sticky top-0 z-20 border-b border-zinc-800/80 bg-[#09090B]/85 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-4xl items-center justify-between px-6">
          <Link
            href="/"
            className="font-mono text-sm font-medium tracking-tight text-zinc-100"
          >
            iin.dev
          </Link>

          <nav className="flex items-center gap-6 text-sm text-zinc-400">
            <a href="#work" className="transition-colors hover:text-zinc-100">
              Work
            </a>
            <a href="#repos" className="transition-colors hover:text-zinc-100">
              GitHub
            </a>
            <a href="#stack" className="transition-colors hover:text-zinc-100">
              Stack
            </a>
            <a
              href="#contact"
              className="transition-colors hover:text-zinc-100"
            >
              Contact
            </a>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-6">
        {/* Hero Section */}
        <section className="border-b border-zinc-800/80 py-20 md:py-28">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-900/60 px-3 py-1 font-mono text-xs text-zinc-400">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            Open for Backend & Engineering Internships
          </div>

          <h1 className="max-w-2xl text-3xl font-semibold tracking-tight text-zinc-50 sm:text-5xl sm:leading-[1.12]">
            Building reliable backend services and applied signal &amp; vision
            systems.
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-zinc-400">
            Mahasiswa Teknik Telekomunikasi yang fokus pada pengembangan{" "}
            <span className="text-zinc-200">Backend (Go &amp; FastAPI)</span>,{" "}
            <span className="text-zinc-200">Computer Vision</span>, dan{" "}
            <span className="text-zinc-200">Digital Signal Processing</span>.
            Berorientasi pada arsitektur yang terukur, reproduksibel, dan bersih
            hingga tahap produksi.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#work"
              className="inline-flex items-center gap-2 rounded-md bg-zinc-100 px-4 py-2 text-sm font-medium text-zinc-950 transition-colors hover:bg-zinc-200"
            >
              Selected Work
              <ArrowUpRight className="h-4 w-4" />
            </a>

            <a
              href={`https://github.com/${githubUsername}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-md border border-zinc-800 bg-zinc-900/40 px-4 py-2 text-sm font-medium text-zinc-200 transition-colors hover:border-zinc-700 hover:bg-zinc-900"
            >
              <Github className="h-4 w-4" />
              GitHub Profile
            </a>
          </div>
        </section>

        {/* Featured Work */}
        <section id="work" className="border-b border-zinc-800/80 py-20">
          <div className="mb-10 flex items-baseline justify-between">
            <h2 className="font-mono text-xs uppercase tracking-widest text-zinc-500">
              01 / Selected Engineering Work
            </h2>
            <span className="font-mono text-xs text-zinc-500">
              {FEATURED_PROJECTS.length} Case Studies
            </span>
          </div>

          <div className="divide-y divide-zinc-800/80 border-t border-b border-zinc-800/80">
            {FEATURED_PROJECTS.map((project) => (
              <article
                key={project.index}
                className="group grid gap-4 py-8 transition-colors md:grid-cols-12 md:gap-8"
              >
                <div className="flex items-center justify-between md:col-span-3 md:flex-col md:items-start md:justify-start md:gap-1">
                  <span className="font-mono text-xs text-zinc-500">
                    {project.index} — {project.year}
                  </span>
                  <span className="font-mono text-xs text-zinc-400">
                    {project.category}
                  </span>
                </div>

                <div className="md:col-span-9">
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="text-lg font-medium tracking-tight text-zinc-100 transition-colors group-hover:text-white">
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5"
                      >
                        {project.title}
                        <ArrowUpRight className="h-4 w-4 text-zinc-500 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-zinc-200" />
                      </a>
                    </h3>
                  </div>

                  <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
                    {project.summary}
                  </p>

                  <p className="mt-3 font-mono text-xs text-zinc-300">
                    {project.metrics}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded border border-zinc-800 bg-zinc-900/50 px-2 py-0.5 font-mono text-[11px] text-zinc-400"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Live GitHub Repositories */}
        <section id="repos" className="border-b border-zinc-800/80 py-20">
          <div className="mb-10 flex items-baseline justify-between">
            <h2 className="font-mono text-xs uppercase tracking-widest text-zinc-500">
              02 / Latest GitHub Repositories
            </h2>
            <a
              href={`https://github.com/${githubUsername}?tab=repositories`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 font-mono text-xs text-zinc-400 transition-colors hover:text-zinc-100"
            >
              View all
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>

          {repos.length > 0 ? (
            <div className="grid gap-4 sm:grid-cols-2">
              {repos.map((repo) => (
                <a
                  key={repo.id}
                  href={repo.html_url}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex flex-col justify-between rounded-lg border border-zinc-800/90 bg-zinc-900/20 p-5 transition-colors hover:border-zinc-700 hover:bg-zinc-900/50"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="truncate font-mono text-sm font-medium text-zinc-100 group-hover:text-white">
                        {repo.name}
                      </h3>
                      <ArrowUpRight className="h-4 w-4 shrink-0 text-zinc-600 transition-colors group-hover:text-zinc-300" />
                    </div>
                    <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-zinc-400">
                      {repo.description ||
                        "No repository description provided."}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center gap-4 font-mono text-[11px] text-zinc-500">
                    {repo.language && (
                      <span className="text-zinc-300">{repo.language}</span>
                    )}
                    <span className="inline-flex items-center gap-1">
                      <Star className="h-3 w-3" />
                      {repo.stargazers_count}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <GitFork className="h-3 w-3" />
                      {repo.forks_count}
                    </span>
                  </div>
                </a>
              ))}
            </div>
          ) : (
            <div className="rounded-lg border border-dashed border-zinc-800 p-6 font-mono text-xs text-zinc-500">
              Set <span className="text-zinc-300">GITHUB_USERNAME</span> di{" "}
              <span className="text-zinc-300">.env.local</span> untuk
              menampilkan repositori publik secara otomatis.
            </div>
          )}
        </section>

        {/* Technical Stack Matrix */}
        <section id="stack" className="border-b border-zinc-800/80 py-20">
          <h2 className="mb-10 font-mono text-xs uppercase tracking-widest text-zinc-500">
            03 / Technical Stack
          </h2>

          <div className="grid gap-8 sm:grid-cols-3">
            {TECH_MATRIX.map((category) => (
              <div key={category.group}>
                <h3 className="mb-4 text-sm font-medium text-zinc-200">
                  {category.group}
                </h3>
                <ul className="space-y-2 border-l border-zinc-800 pl-4 font-mono text-xs text-zinc-400">
                  {category.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Contact & Footer */}
        <footer id="contact" className="py-16">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <h2 className="font-mono text-xs uppercase tracking-widest text-zinc-500">
                04 / Contact
              </h2>
              <p className="mt-3 text-lg font-medium text-zinc-100">
                Tertarik berdiskusi soal peluang magang atau kolaborasi teknis?
              </p>
              <a
                href="mailto:emailkamu@domain.com"
                className="mt-3 inline-flex items-center gap-2 font-mono text-sm text-zinc-400 underline decoration-zinc-700 underline-offset-4 transition-colors hover:text-zinc-100"
              >
                <Mail className="h-4 w-4" />
                emailkamu@domain.com
              </a>
            </div>

            <div className="flex items-center gap-5 font-mono text-xs text-zinc-500">
              <a
                href={`https://github.com/${githubUsername}`}
                target="_blank"
                rel="noreferrer"
                className="hover:text-zinc-200"
              >
                GitHub
              </a>
              <a
                href="https://linkedin.com/in/username_kamu"
                target="_blank"
                rel="noreferrer"
                className="hover:text-zinc-200"
              >
                LinkedIn
              </a>
              <span>© {new Date().getFullYear()}</span>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}
