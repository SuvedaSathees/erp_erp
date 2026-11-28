import { useQuery } from "@tanstack/react-query";
import { listTeamMembersFn } from "@/lib/peopleFns.server";

/** Everyone who can sign in (Users & Access), by name. Empty until the list loads. */
export function useTeamMembers(): string[] {
  const { data } = useQuery({
    queryKey: ["team-members"],
    queryFn: () => listTeamMembersFn(),
    staleTime: 5 * 60_000,
  });
  return data && data.success ? data.data : [];
}
