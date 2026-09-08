import { createFileRoute } from "@tanstack/react-router";
import { ProjectPage } from "@/components/site/ProjectPage";
import { VENUS_PROJECTS, buildProjectHead } from "@/lib/seo/venusProjects";

const SLUG = "venus-deshna-naranpura";

export const Route = createFileRoute("/projects/venus-deshna-naranpura")({
  head: () => buildProjectHead(SLUG),
  component: () => <ProjectPage config={VENUS_PROJECTS[SLUG]} />,
});
