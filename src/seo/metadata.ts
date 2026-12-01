import type { Metadata, Viewport } from "next";

import { portfolioOwner, SITE_URL } from "@/portfolio/routes";

const fullName = portfolioOwner.name;
const keywords = [
  fullName,
  "Portfolio",
  "Work",
  "Projects",
  "Web Development",
  "AI Product Engineering",
  "AI Agents",
  "Agent Orchestration",
  "Human/Agent Collaboration",
  "Software Engineer",
  "Full-Stack",
  "Full-Stack Engineer",
  "React",
  "TypeScript",
  "Atlanta",
];

const socialImages = [
  {
    url: "/images/sprioleau-social-card-2026-11.png",
    width: 2400,
    height: 1260,
    alt: `${fullName}, Staff AI Product Engineer`,
  },
];

export const homepageViewport: Viewport = {
  initialScale: 1,
  width: "device-width",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fafaf7" },
    { media: "(prefers-color-scheme: dark)", color: "#101012" },
  ],
  colorScheme: "light dark",
};

export const siteMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: "sprioleau.dev",
  generator: "Next.js",
  referrer: "origin-when-cross-origin",
  icons: {
    icon: "/favicon.png",
  },
  manifest: "/manifest.json",
  keywords,
  authors: [{ name: fullName, url: SITE_URL }],
  creator: fullName,
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
};

export function getPortfolioMetadata({
  path,
  title,
  description,
}: {
  path: string;
  title: string;
  description: string;
}): Metadata {
  const pageTitle = path === "/" ? title : `${title} | ${fullName}`;
  const url = new URL(path, SITE_URL).href;

  return {
    title: pageTitle,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: pageTitle,
      description,
      url,
      siteName: fullName,
      locale: "en_US",
      type: "website",
      images: socialImages,
    },
    twitter: {
      card: "summary_large_image",
      title: pageTitle,
      description,
      images: socialImages,
    },
  };
}
