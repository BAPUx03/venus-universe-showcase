import { createFileRoute, redirect } from "@tanstack/react-router";

/**
 * Retired: the project has no standalone 5 BHK inventory, so this page is
 * permanently folded into the 4 BHK page. netlify.toml carries the same 301
 * for the static deployment.
 */
export const Route = createFileRoute("/luxury-5bhk-ahmedabad")({
  beforeLoad: () => {
    throw redirect({ href: "/luxury-4bhk-ahmedabad", statusCode: 301 });
  },
});
