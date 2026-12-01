import { client, queries } from "@/libs/sanity";

import ContactCard from "./ContactCard";
import { ContactData, SiteDetails } from "@/schemas/types";

export default async function Contact({ headingLevel = 3 }: { headingLevel?: 2 | 3 }) {
  const [contactContent, siteDetails] = await Promise.all([
    client.fetch<ContactData>(queries.contact),
    client.fetch<SiteDetails>(queries.siteDetails),
  ]);

  // Social profiles moved here from the removed fixed InfoRail (spec D3)
  const { gitHubUrl, linkedInUrl } = siteDetails.creator.links;
  const profiles = (
    [
      { label: "GitHub", href: gitHubUrl },
      { label: "LinkedIn", href: linkedInUrl },
    ] satisfies { label: string; href?: string }[]
  ).filter((profile): profile is { label: string; href: string } => Boolean(profile.href));

  return <ContactCard contact={contactContent} profiles={profiles} headingLevel={headingLevel} />;
}
