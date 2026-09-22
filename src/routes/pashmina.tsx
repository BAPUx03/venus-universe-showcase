import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/pashmina")({
  beforeLoad: () => { throw redirect({ to: "/projects/venus-pashmina-bodakdev" }); },
});
