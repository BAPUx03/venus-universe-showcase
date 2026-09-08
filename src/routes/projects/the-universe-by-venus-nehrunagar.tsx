import { createFileRoute } from "@tanstack/react-router";
import { ProjectPage } from "@/components/site/ProjectPage";
import { VENUS_PROJECTS, buildProjectHead } from "@/lib/seo/venusProjects";

const SLUG = "the-universe-by-venus-nehrunagar";

export const Route = createFileRoute("/projects/the-universe-by-venus-nehrunagar")({
  head: () => buildProjectHead(SLUG),
  component: () => <ProjectPage config={VENUS_PROJECTS[SLUG]} />,
});
