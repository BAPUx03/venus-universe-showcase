import { createFileRoute, redirect } from "@tanstack/react-router";

// This URL duplicated the same component and metadata as /projects.
export const Route = createFileRoute("/venus-projects-ahmedabad")({
  beforeLoad: () => {
    throw redirect({ href: "/projects", statusCode: 301 });
  },
});
