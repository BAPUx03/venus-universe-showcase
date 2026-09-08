import { createFileRoute } from "@tanstack/react-router";
import { ProjectPage } from "@/components/site/ProjectPage";
import { VENUS_PROJECTS, buildProjectHead } from "@/lib/seo/venusProjects";

const SLUG = "the-planet-by-venus-shela";

export const Route = createFileRoute("/projects/the-planet-by-venus-shela")({
  head: () => buildProjectHead(SLUG),
  component: () => <ProjectPage config={VENUS_PROJECTS[SLUG]} />,
});
