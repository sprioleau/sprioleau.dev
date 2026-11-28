import { professionalSummary } from "./profile";

export const SITE_URL = "https://www.sprioleau.dev";
export const portfolioOwner = {
  name: "San'Quan Prioleau",
  jobTitle: "Staff AI Product Engineer",
  gitHubUrl: "https://github.com/sprioleau",
  linkedInUrl: "https://www.linkedin.com/in/sanquanprioleau/",
} as const;

export const aboutPage = {
  slug: "about",
  path: "/about",
  label: "About",
  title: "My Story",
  description:
    "Meet San'Quan Prioleau, a Staff AI Product Engineer building AI agents and AI products with a background in visual design.",
} as const;

export const experiencePage = {
  slug: "experience",
  path: "/experience",
  label: "Experience",
  title: "Experience",
  description:
    "Explore San'Quan Prioleau's AI product engineering work at Mailchimp and career in software, visual design, and engineering.",
} as const;

export const workPage = {
  slug: "work",
  path: "/work",
  label: "Work",
  title: "Selected Work",
  description: "Explore featured software projects by San'Quan Prioleau and the technologies behind them.",
} as const;

export const contactPage = {
  slug: "contact",
  path: "/contact",
  label: "Contact",
  title: "Get in Touch",
  description: "Find San'Quan Prioleau's email address and links to his professional profiles.",
} as const;

export const portfolioSections = [aboutPage, experiencePage, workPage, contactPage] as const;

export const homePage = {
  path: "/",
  label: "Home",
  title: `${portfolioOwner.name} | Staff AI Product Engineer | AI Agents`,
  description: professionalSummary,
} as const;

export const projectsArchivePage = {
  path: "/projects/all",
  label: "All Projects",
  title: "All Projects",
  description: "Browse San'Quan Prioleau's project archive by year, technologies, and project links.",
} as const;

export const privacyPage = {
  path: "/privacy",
  label: "Privacy",
  title: "Privacy",
  description: "Learn how sprioleau.dev handles site analytics, claps, and contact information.",
} as const;

/*
  The homepage spotlights a single project; every project stays on /projects/all.
  Matched by title because Sanity projects have no slug field.
*/
export const homeProjectTitle = "Flock";

export function selectHomeProjects<T extends { title: string }>(projects: T[]) {
  return projects.filter(({ title }) => title === homeProjectTitle);
}

export const portfolioPages = [homePage, ...portfolioSections, projectsArchivePage, privacyPage];
