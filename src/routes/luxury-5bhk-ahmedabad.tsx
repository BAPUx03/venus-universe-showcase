import { createFileRoute } from "@tanstack/react-router";
import { DiscoveryHubPage } from "@/components/site/DiscoveryHubPage";
import { buildDiscoveryHead, getDiscoveryHub } from "@/lib/seo/discoveryHubs";

const PATH = "/luxury-5bhk-ahmedabad";

export const Route = createFileRoute("/luxury-5bhk-ahmedabad")({
  head: () => buildDiscoveryHead(PATH),
  component: () => <DiscoveryHubPage config={getDiscoveryHub(PATH)!} />,
});
