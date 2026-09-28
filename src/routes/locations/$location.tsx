import { createFileRoute, notFound } from "@tanstack/react-router";
import { DiscoveryHubPage } from "@/components/site/DiscoveryHubPage";
import { buildDiscoveryHead, getDiscoveryHub } from "@/lib/seo/discoveryHubs";

export const Route = createFileRoute("/locations/$location")({
  beforeLoad: ({ params }) => {
    if (!getDiscoveryHub(`/locations/${params.location}`)) throw notFound();
  },
  head: ({ params }) => buildDiscoveryHead(`/locations/${params.location}`),
  component: LocationHub,
});

function LocationHub() {
  const { location } = Route.useParams();
  return <DiscoveryHubPage config={getDiscoveryHub(`/locations/${location}`)!} />;
}
