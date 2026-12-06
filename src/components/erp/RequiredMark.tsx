/**
 * Red asterisk after the label of a mandatory field.
 * `mr-auto` keeps it next to the label in rows laid out with justify-between.
 */
export function RequiredMark() {
  return (
    <span className="ml-0.5 mr-auto font-semibold text-destructive" title="Required">
      *<span className="sr-only"> (required)</span>
    </span>
  );
}
