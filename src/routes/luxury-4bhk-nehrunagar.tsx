import { createFileRoute, redirect } from "@tanstack/react-router";

/** Merged into a stronger page that answers the same search (2026-12-22). */
export const Route = createFileRoute("/luxury-4bhk-nehrunagar")({
  beforeLoad: () => {
    throw redirect({ href: "/property-in-nehrunagar-ahmedabad", statusCode: 301 });
  },
});
