import { Suspense } from "react";
import { resolvePortfolioMedia } from "@/lib/media";
import { getGitHubPayload } from "@/lib/github";
import { CinematicHero } from "@/components/CinematicHero";
import { ContactStage } from "@/components/ContactStage";
import { CredentialsVault } from "@/components/CredentialsVault";
import { FloatingDock } from "@/components/FloatingDock";
import { GitHubExplorer } from "@/components/GitHubExplorer";
import { InteractiveWork } from "@/components/InteractiveWork";

async function GitHubSectionServer() {
  const data = await getGitHubPayload();
  return <GitHubExplorer data={data} />;
}

export default function Home() {
  const media = resolvePortfolioMedia();

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--fg)]">
      <FloatingDock />

      <main>
        <CinematicHero avatarSrc={media.avatarSrc} />

        <InteractiveWork
          projectImages={media.projectImages}
          isDev={media.isDev}
        />

        <CredentialsVault
          certificateAssets={media.certificateAssets}
          extraCertificates={media.extraCertificates}
          experiencePhotos={media.experiencePhotos}
          isDev={media.isDev}
        />

        <Suspense
          fallback={
            <div className="mx-auto max-w-[1440px] px-6 py-24 font-mono text-xs text-[var(--fg-muted)] md:px-12">
              Memuat repositori GitHub...
            </div>
          }
        >
          <GitHubSectionServer />
        </Suspense>
      </main>

      <ContactStage />
    </div>
  );
}
