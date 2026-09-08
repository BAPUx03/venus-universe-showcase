import { createFileRoute } from "@tanstack/react-router";
import { ProjectPage } from "@/components/site/ProjectPage";
import { VENUS_PROJECTS, buildProjectHead } from "@/lib/seo/venusProjects";

const SLUG = "stratum-venus-grounds-nehrunagar";

export const Route = createFileRoute("/projects/stratum-venus-grounds-nehrunagar")({
  head: () => buildProjectHead(SLUG),
  component: () => <ProjectPage config={VENUS_PROJECTS[SLUG]} />,
});
