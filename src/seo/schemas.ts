import { capabilityGroups } from "@/portfolio/profile";
import { homePage, portfolioOwner, SITE_URL } from "@/portfolio/routes";

/* Existing social card served from /public; no new assets. */
const socialImagePath = "/images/sprioleau-social-card-2026-07.png";

export const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": `${SITE_URL}/#person`,
  name: portfolioOwner.name,
  url: SITE_URL,
  image: new URL(socialImagePath, SITE_URL).href,
  description: homePage.description,
  jobTitle: portfolioOwner.jobTitle,
  worksFor: { "@type": "Organization", name: "Intuit Mailchimp", url: "https://mailchimp.com" },
  alumniOf: { "@type": "CollegeOrUniversity", name: "University of Texas at Austin", url: "https://www.utexas.edu" },
  knowsAbout: capabilityGroups.flatMap(({ skills }) => [...skills]),
  sameAs: [portfolioOwner.gitHubUrl, portfolioOwner.linkedInUrl],
};

export const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  name: portfolioOwner.name,
  alternateName: "sprioleau.dev",
  url: SITE_URL,
  description: homePage.description,
  creator: { "@id": personSchema["@id"] },
};

export const profilePageSchema = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  "@id": `${SITE_URL}/#profilepage`,
  name: homePage.title,
  headline: homePage.title,
  url: SITE_URL,
  description: homePage.description,
  isPartOf: { "@id": websiteSchema["@id"] },
  mainEntity: { "@id": personSchema["@id"] },
};
