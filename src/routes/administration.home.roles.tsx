import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/administration/home/roles")({
  beforeLoad: () => {
    throw redirect({ to: "/access" });
  },
});
