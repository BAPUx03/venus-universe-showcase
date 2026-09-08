import { createFileRoute } from "@tanstack/react-router";
import { ProjectPage } from "@/components/site/ProjectPage";
import { VENUS_PROJECTS, buildProjectHead } from "@/lib/seo/venusProjects";

const SLUG = "venus-pashmina-bodakdev";

export const Route = createFileRoute("/projects/venus-pashmina-bodakdev")({
  head: () => buildProjectHead(SLUG),
  component: () => <ProjectPage config={VENUS_PROJECTS[SLUG]} />,
});
