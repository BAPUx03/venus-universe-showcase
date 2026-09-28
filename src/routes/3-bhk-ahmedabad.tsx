import { createFileRoute } from "@tanstack/react-router";
import { DiscoveryHubPage } from "@/components/site/DiscoveryHubPage";
import { buildDiscoveryHead, getDiscoveryHub } from "@/lib/seo/discoveryHubs";

const PATH = "/3-bhk-ahmedabad";

export const Route = createFileRoute("/3-bhk-ahmedabad")({
  head: () => buildDiscoveryHead(PATH),
  component: () => <DiscoveryHubPage config={getDiscoveryHub(PATH)!} />,
});
