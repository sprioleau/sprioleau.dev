import { composeClasses } from "../../utils";

// "01."–style label; position comes from the portfolio section order
export function sectionIndexLabel(index: number): string {
  return `${String(index).padStart(2, "0")}.`;
}

type Props = {
  id?: string;
  headingLevel: 1 | 2;
  sectionHref?: string;
  sectionTitle: string;
  shouldCenter?: boolean;
  index?: number;
};

export default function SectionHeader({ id, headingLevel, sectionTitle, sectionHref, shouldCenter = false, index }: Props) {
  const Heading = headingLevel === 1 ? "h1" : "h2";
  const sectionHeaderClasses = composeClasses({
    "section-header": true,
    center: shouldCenter,
  });

  return (
    <header className={sectionHeaderClasses}>
      <Heading
        id={id}
        className="section-header__title"
      >
        {sectionHref && (
          <a
            className="section-header__anchor"
            href={sectionHref}
            aria-label={`Link to the ${sectionTitle} section`}
          >
            #
          </a>
        )}
        {typeof index === "number" && (
          <span
            className="section-header__index"
            aria-hidden
          >
            {sectionIndexLabel(index)}
          </span>
        )}
        {sectionTitle}
      </Heading>
      <div className="section-header__accent-line" />
    </header>
  );
}
