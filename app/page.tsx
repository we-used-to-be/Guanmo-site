import { FirstVisibility } from "@/components/site/first-visibility";
import { AiSection } from "@/components/site/ai-section";
import { FaqSection } from "@/components/site/faq-section";
import { Footer } from "@/components/site/footer";
import { FullscreenSection } from "@/components/site/fullscreen-section";
import { Hero } from "@/components/site/hero";
import { latestRelease } from "@/components/site/latest-release";
import { Navbar } from "@/components/site/navbar";
import { ReadingSection } from "@/components/site/reading-section";
import { ArtifactsSection } from "@/components/site/artifacts-section";
import { FeatureCardsSection } from "@/components/site/feature-cards-section";
import { githubUrl, releasesUrl } from "@/components/site/site-links";
import { PromoSection } from "@/components/site/promo-section";

export default function Home() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "观墨 Guanmo",
    applicationCategory: "ProductivityApplication",
    operatingSystem: "Windows",
    description: "面向长文阅读、原地编辑与 AI 辅助理解的开源 Markdown 应用。",
    softwareVersion: latestRelease?.version,
    license: "https://opensource.org/license/mit",
    codeRepository: githubUrl,
    downloadUrl: releasesUrl,
  };

  return (
    <>
      <a className="skip-link" href="#main-content">跳到主要内容</a>
      <main className="site-shell" id="main-content">
      <FirstVisibility />
      <Navbar />
      <Hero />
      <div className="story">
        <ReadingSection />
        <FullscreenSection />
        <AiSection />
        <ArtifactsSection />
        <FeatureCardsSection />
        <PromoSection />
        <FaqSection />
      </div>
      <Footer />
      </main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
    </>
  );
}
