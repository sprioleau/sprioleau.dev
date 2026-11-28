import { PageSectionLayout } from "@/components";
import { privacyIntro, privacySections } from "@/portfolio/privacy";
import { privacyPage } from "@/portfolio/routes";
import { getPortfolioMetadata } from "@/seo";

export const metadata = getPortfolioMetadata(privacyPage);
export const dynamic = "force-dynamic";

export default function PrivacyPage() {
  return (
    <PageSectionLayout sectionId="privacy" sectionTitle="Privacy" headingLevel={1}>
      <p className="privacy__intro">{privacyIntro}</p>
      {privacySections.map(({ heading, paragraphs, links }) => (
        <section key={heading} className="privacy__section">
          <h2 className="privacy__heading">{heading}</h2>
          {paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          {links && (
            <ul className="privacy__links">
              {links.map(({ label, href }) => (
                <li key={href}><a className="a" href={href}>{label}</a></li>
              ))}
            </ul>
          )}
        </section>
      ))}
    </PageSectionLayout>
  );
}
