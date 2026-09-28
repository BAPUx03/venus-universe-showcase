import { createFileRoute, notFound } from "@tanstack/react-router";
import { ProjectPage } from "@/components/site/ProjectPage";
import { buildProjectHead, getPublishedProject } from "@/lib/seo/venusProjects";

/**
 * Data-driven fallback for every current and future published project.
 * Existing exact route files remain in place to avoid changing established
 * route ownership; newly added project records need no new route component.
 */
export const Route = createFileRoute("/projects/$slug")({
  beforeLoad: ({ params }) => {
    if (!getPublishedProject(params.slug)) throw notFound();
  },
  head: ({ params }) => buildProjectHead(params.slug),
  component: ProjectFromCollection,
});

function ProjectFromCollection() {
  const { slug } = Route.useParams();
  return <ProjectPage config={getPublishedProject(slug)!} />;
}
