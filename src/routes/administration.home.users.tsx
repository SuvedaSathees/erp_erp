import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/administration/home/users")({
  beforeLoad: () => {
    throw redirect({ to: "/access" });
  },
});
