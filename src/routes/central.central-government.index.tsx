import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/central/central-government/")({
  beforeLoad: () => {
    throw redirect({
      to: "/central/central-government/ministries",
    });
  },
});
