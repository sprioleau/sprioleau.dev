"use client";

import { type ContactData } from "@/schemas/types";
import handleCopyEmailToClipboard from "@/utils/handleCopyEmailToClipboard";

type ProfileLink = { label: string; href: string };

type Props = {
  contact: ContactData;
  profiles: ProfileLink[];
  headingLevel: 2 | 3;
};

export default function ContactCard({
  contact: { email, overline },
  profiles,
  headingLevel,
}: Props) {
  const Heading = headingLevel === 2 ? "h2" : "h3";
  const [userName, serverDomain] = email.split("@");

  return (
    <>
      <a
        className="contact__card"
        href={`mailto:${email}`}
        onClick={(event) => handleCopyEmailToClipboard(event, email)}
      >
        <Heading className="contact__card-heading">{overline}</Heading>
        <p className="a contact__card-email">
          <span>{userName}</span>
          <span>@{serverDomain}</span>
        </p>
      </a>
      {profiles.length > 0 && (
        <ul className="contact__profiles">
          {profiles.map(({ label, href }) => (
            <li key={label}>
              <a
                href={href}
                rel="noreferrer"
                target="_blank"
                className="shadow-link"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
