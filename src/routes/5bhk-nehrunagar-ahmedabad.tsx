import { createFileRoute, redirect } from "@tanstack/react-router";

/** Consolidate an unsupported legacy location claim into the verified city hub. */
export const Route = createFileRoute("/5bhk-nehrunagar-ahmedabad")({
  beforeLoad: () => {
    throw redirect({ href: "/luxury-5bhk-ahmedabad", statusCode: 301 });
  },
});
