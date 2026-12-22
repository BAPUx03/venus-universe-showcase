import { createFileRoute, redirect } from "@tanstack/react-router";

/** Merged into a stronger page that answers the same search (2026-12-22). */
export const Route = createFileRoute("/nri-buy-property-ahmedabad-from-dubai")({
  beforeLoad: () => {
    throw redirect({
      href: "/insights/nri-guide-buying-luxury-property-ahmedabad",
      statusCode: 301,
    });
  },
});
