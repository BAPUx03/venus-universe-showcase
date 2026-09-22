import { createFileRoute } from "@tanstack/react-router";
import { ProjectHub } from "@/components/site/ProjectHub";
import { buildProjectHubHead } from "@/lib/seo/venusProjects";

// Existing URL remains available while search performance is checked.
// Its canonical points to the new portfolio hub.
export const Route = createFileRoute("/venus-projects-ahmedabad")({
  head: () => buildProjectHubHead(),
  component: ProjectHub,
});
