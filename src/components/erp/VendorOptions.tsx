import { useQuery } from "@tanstack/react-query";
import { listVendorNamesFn } from "@/lib/vendorFns.server";

/** Active vendors from the vendor master, by name. Empty until the list loads. */
export function useVendorNames(): string[] {
  const { data } = useQuery({
    queryKey: ["vendor-names"],
    queryFn: () => listVendorNamesFn(),
    staleTime: 5 * 60_000,
  });
  return data && data.success ? data.data : [];
}

/**
 * <option>s for a native <select> of vendors. A value saved earlier stays selectable even if that
 * vendor is no longer active, so opening an old record never silently changes it.
 */
export function VendorOptions({ current, noPlaceholder }: { current?: string; noPlaceholder?: boolean }) {
  const names = useVendorNames();
  const list = current && !names.includes(current) ? [current, ...names] : names;
  return (
    <>
      {!noPlaceholder && <option value="">{list.length ? "Select a vendor" : "No vendors yet (add them in Accounts Payable)"}</option>}
      {list.map((name) => (
        <option key={name} value={name}>
          {name}
        </option>
      ))}
    </>
  );
}
