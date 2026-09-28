import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/luxury-5bhk-nehrunagar")({
  beforeLoad: () => {
    throw redirect({ href: "/luxury-5bhk-ahmedabad", statusCode: 301 });
  },
});
