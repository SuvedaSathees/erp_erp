import { SelectItem } from "@/components/ui/select";
import { useTeamMembers } from "@/hooks/use-team-members";

// People dropdowns list the team from Users & Access. A value saved earlier stays selectable even if
// that person has since been removed, so opening an old record never silently changes it.
function withCurrent(names: string[], current?: string) {
  return current && !names.includes(current) ? [current, ...names] : names;
}

/** <option>s for a native <select> of people. */
export function TeamMemberOptions({ current, noPlaceholder }: { current?: string; noPlaceholder?: boolean }) {
  const people = withCurrent(useTeamMembers(), current);
  return (
    <>
      {!noPlaceholder && <option value="">{people.length ? "Select a person" : "No team members yet"}</option>}
      {people.map((name) => (
        <option key={name} value={name}>
          {name}
        </option>
      ))}
    </>
  );
}

/** <SelectItem>s for a shadcn <Select> of people. */
export function TeamMemberSelectItems({ current }: { current?: string }) {
  const people = withCurrent(useTeamMembers(), current);
  if (!people.length)
    return (
      <SelectItem value="__no-team-members" disabled>
        No team members yet (add them on Users &amp; Access)
      </SelectItem>
    );
  return (
    <>
      {people.map((name) => (
        <SelectItem key={name} value={name}>
          {name}
        </SelectItem>
      ))}
    </>
  );
}
