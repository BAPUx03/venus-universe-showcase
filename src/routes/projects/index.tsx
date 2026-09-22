import { createFileRoute } from "@tanstack/react-router";
import { ProjectHub } from "@/components/site/ProjectHub";
import { buildProjectHubHead } from "@/lib/seo/venusProjects";

export const Route = createFileRoute("/projects/")({
  head: () => buildProjectHubHead(),
  component: ProjectHub,
});
