import Hero from "@/components/Hero";
import StructuredData from "@/components/StructuredData";
import PortfolioSection from "@/portfolio/PortfolioSection";
import { homePage, portfolioSections } from "@/portfolio/routes";
import { getPortfolioMetadata, profilePageSchema } from "@/seo";

export const dynamic = "force-dynamic";
export const metadata = getPortfolioMetadata(homePage);

export default function HomePage() {
  return (
    <>
      <StructuredData structuredData={[profilePageSchema]} />
      <Hero />
      {portfolioSections.map((section) => (
        <PortfolioSection
          key={section.slug}
          section={section}
          isHome
        />
      ))}
    </>
  );
}
