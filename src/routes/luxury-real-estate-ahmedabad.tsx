import { createFileRoute } from "@tanstack/react-router";
import { DiscoveryHubPage } from "@/components/site/DiscoveryHubPage";
import { buildDiscoveryHead, getDiscoveryHub } from "@/lib/seo/discoveryHubs";

const PATH = "/luxury-real-estate-ahmedabad";

export const Route = createFileRoute("/luxury-real-estate-ahmedabad")({
  head: () => buildDiscoveryHead(PATH),
  component: () => <DiscoveryHubPage config={getDiscoveryHub(PATH)!} />,
});
