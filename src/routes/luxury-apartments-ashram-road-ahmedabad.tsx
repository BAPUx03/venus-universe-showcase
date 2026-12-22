import { createFileRoute, redirect } from "@tanstack/react-router";

/** Merged into a stronger page that answers the same search (2026-12-22). */
export const Route = createFileRoute("/luxury-apartments-ashram-road-ahmedabad")({
  beforeLoad: () => {
    throw redirect({ href: "/locations/nehrunagar", statusCode: 301 });
  },
});
