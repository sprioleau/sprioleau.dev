import { capabilityGroups } from "@/portfolio/profile";
import { homePage, portfolioOwner, SITE_URL } from "@/portfolio/routes";

/* Headshot from the Sanity "about" document; a face photo is what search engines expect for a Person */
export const headshotUrl =
  "https://cdn.sanity.io/images/76u9ka0u/production/97d01ddc188c6d6c1e4b33e0e125963a9637c04b-400x400.png";

/* One ImageObject reused as the Person image and the page's primary image so Google gets a single,
   consistent "this is the preferred thumbnail" signal (see Search Central: "Specify a preferred image") */
const headshotImage = {
  "@type": "ImageObject",
  "@id": `${SITE_URL}/#headshot`,
  url: headshotUrl,
  contentUrl: headshotUrl,
  width: 400,
  height: 400,
  caption: `${portfolioOwner.name}, ${portfolioOwner.jobTitle}`,
};

export const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": `${SITE_URL}/#person`,
  name: portfolioOwner.name,
  url: SITE_URL,
  image: headshotImage,
  description: homePage.description,
  jobTitle: portfolioOwner.jobTitle,
  worksFor: { "@type": "Organization", name: "Intuit Mailchimp", url: "https://mailchimp.com" },
  alumniOf: { "@type": "CollegeOrUniversity", name: "University of Texas at Austin", url: "https://www.utexas.edu" },
  homeLocation: {
    "@type": "Place",
    name: "Atlanta, GA",
    address: { "@type": "PostalAddress", addressLocality: "Atlanta", addressRegion: "GA", addressCountry: "US" },
  },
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
  primaryImageOfPage: headshotImage,
  mainEntity: { "@id": personSchema["@id"], "@type": "Person", name: portfolioOwner.name, image: headshotImage },
};
