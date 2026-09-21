import { createFileRoute, redirect } from "@tanstack/react-router";

/**
 * /eoi is retired. The token-booking flow was replaced by the price enquiry on
 * the homepage, so old campaign links are permanently redirected there and the
 * URL is kept out of the sitemap.
 */
export const Route = createFileRoute("/eoi")({
  beforeLoad: () => {
    throw redirect({ href: "/#contact", statusCode: 301 });
  },
});
