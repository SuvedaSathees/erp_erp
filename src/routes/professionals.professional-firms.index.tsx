import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/professionals/professional-firms/")({
  beforeLoad: () => {
    throw redirect({ to: "/professionals/professional-firms/overview" });
  },
});

