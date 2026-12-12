import { Suspense } from "react";
import { resolvePortfolioMedia } from "@/lib/media";
import { getGitHubPayload } from "@/lib/github";
import { ContactSection } from "@/components/ContactSection";
import { CredentialsVault } from "@/components/CredentialsVault";
import { GitHubExplorer } from "@/components/GitHubExplorer";
import { PortfolioHeader } from "@/components/PortfolioHeader";
import { PortfolioHero } from "@/components/PortfolioHero";
import { SelectedWork } from "@/components/SelectedWork";

async function GitHubSectionServer() {
  const data = await getGitHubPayload();
  return <GitHubExplorer data={data} />;
}

export default function Home() {
  const media = resolvePortfolioMedia();

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--fg)]">
      <PortfolioHeader />

      <main>
        <PortfolioHero avatarSrc={media.avatarSrc} />

        <SelectedWork projectImages={media.projectImages} />

        <CredentialsVault
          certificateAssets={media.certificateAssets}
          extraCertificates={media.extraCertificates}
          experiencePhotos={media.experiencePhotos}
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

      <ContactSection />
    </div>
  );
}
