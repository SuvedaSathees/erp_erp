import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/state/state-government/")({
  beforeLoad: () => {
    throw redirect({
      to: "/state/state-government/secretariat",
    });
  },
});

