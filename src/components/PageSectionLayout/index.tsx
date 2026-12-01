import { composeClasses } from "@/utils";
import { portfolioSections } from "@/portfolio/routes";
import SectionHeader from "../SectionHeader";
import BackButton from "../BackButton";

// The section's position in the portfolio order drives its "01." label
function sectionNumber(sectionId: string): number | undefined {
  const index = portfolioSections.findIndex((section) => section.slug === sectionId);
  return index === -1 ? undefined : index + 1;
}

type Props = {
  sectionTitle: string;
  children: React.ReactNode;
  headingLevel?: 1 | 2;
  sectionId?: string;
  shouldCenter?: boolean;
};

export default function PageSectionLayout({
  sectionTitle,
  children,
  headingLevel = 2,
  sectionId = "",
  shouldCenter = false,
}: Props) {
  const pageSectionLayoutClasses = composeClasses({
    section: true,
    [sectionId]: Boolean(sectionId),
  });
  const headingId = sectionId ? `${sectionId}-heading` : undefined;

  return (
    <section
      id={sectionId || undefined}
      className={pageSectionLayoutClasses}
      aria-labelledby={headingId}
      tabIndex={sectionId ? -1 : undefined}
    >
      <div className="container">
        {headingLevel === 1 && <BackButton title="Back to homepage" />}
        <SectionHeader
          id={headingId}
          sectionHref={sectionId ? `/#${sectionId}` : undefined}
          headingLevel={headingLevel}
          sectionTitle={sectionTitle}
          shouldCenter={shouldCenter}
          index={sectionId ? sectionNumber(sectionId) : undefined}
        />
        <div className={sectionId ? `${sectionId}__main-content` : undefined}>{children}</div>
      </div>
    </section>
  );
}
