import { createFileRoute, redirect } from "@tanstack/react-router";

/** Merged into a stronger page that answers the same search (2026-12-22). */
export const Route = createFileRoute("/large-carpet-area-flats-ahmedabad")({
  beforeLoad: () => {
    throw redirect({ href: "/luxury-4bhk-ahmedabad", statusCode: 301 });
  },
});
