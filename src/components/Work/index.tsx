import { client, queries } from "@/libs/sanity";

import { selectHomeProjects } from "@/portfolio/routes";
import { Project } from "@/schemas/types";
import SelectedWork from "../SelectedWork";

export default async function Work({
  headingLevel = 3,
  isHome = false,
}: { headingLevel?: 2 | 3; isHome?: boolean }) {
  const featuredProjects = await client.fetch<Project[]>(
    queries.featuredProjects
  );
  const projects = isHome ? selectHomeProjects(featuredProjects) : featuredProjects;

  return <SelectedWork projects={projects} headingLevel={headingLevel} />;
}
