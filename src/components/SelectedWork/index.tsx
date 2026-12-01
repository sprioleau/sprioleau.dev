import PortableTextBlock from "../PortableTextBlock";
import { Project } from "@/schemas/types";
import Link from "next/link";

type TextLink = { label: string; href: string };

function projectLinks(links: Project["links"]): TextLink[] {
  const { gitHubUrl, vsCodeUrl, figmaUrl, deployedUrl } = links ?? {};
  return [
    { label: "GitHub", href: gitHubUrl },
    { label: "VS Code Marketplace", href: vsCodeUrl },
    { label: "Figma", href: figmaUrl },
    { label: "Live site", href: deployedUrl },
  ].filter((link): link is TextLink => Boolean(link.href));
}

export default function SelectedWork({
  projects,
  headingLevel,
}: { projects: Project[]; headingLevel: 2 | 3 }) {
  const Heading = headingLevel === 2 ? "h2" : "h3";
  return (
    <div className="selected-work">
      <ul className="selected-work__works">
        {projects.map(
          ({ _id, title, tags, description, links }) => {
            const links_ = projectLinks(links);

            return (
              <li key={_id} className="selected-work__work">
                <Heading className="selected-work__title">{title}</Heading>
                <p className="selected-work__description">
                  {description.map(({ _key, children, markDefs }) => (
                    <PortableTextBlock
                      key={_key}
                      childrenContent={children}
                      markDefs={markDefs}
                    />
                  ))}
                </p>
                {(tags || links_.length > 0) && (
                  <div className="selected-work__meta">
                    {tags && (
                      <ul className="selected-work__tags">
                        {tags.map(({ _id: tagKey, name }) => (
                          <li
                            key={tagKey}
                            className="selected-work__tag"
                          >
                            {name}
                          </li>
                        ))}
                      </ul>
                    )}
                    {links_.length > 0 && (
                      <ul className="selected-work__links">
                        {links_.map(({ label, href }) => (
                          <li key={label}>
                            <a
                              aria-label={`${title} – ${label}`}
                              href={href}
                              rel="noreferrer"
                              className="selected-work__link shadow-link"
                              target="_blank"
                            >
                              {label}
                            </a>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                )}
              </li>
            );
          }
        )}
      </ul>
      <Link
        href="/projects/all"
        className="button selected-work__view-all-projects-link"
        prefetch={false}
      >
        View All Projects
      </Link>
    </div>
  );
}
