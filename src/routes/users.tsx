import { createFileRoute, redirect } from "@tanstack/react-router";

// The old sample "Users & Roles" page: real sign-in access is managed on Users & Access.
export const Route = createFileRoute("/users")({
  beforeLoad: () => {
    throw redirect({ to: "/access" });
  },
});
