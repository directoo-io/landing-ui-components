export interface NavLinkItem {
  label: string;
  href: string;
}

export interface BookingNavProps {
  basePath?: string;
  enableTableBooking?: boolean;
  enableCateringBooking?: boolean;
  enableFranchiseBooking?: boolean;
}

export function appendBookingLinks(
  baseLinks: NavLinkItem[],
  props: BookingNavProps,
): NavLinkItem[] {
  const base = (props.basePath || '').replace(/\/$/, '');
  const result = [...baseLinks];
  const seen = new Set(result.map((l) => l.href));

  const add = (label: string, path: string) => {
    const href = `${base}${path}`;
    if (!seen.has(href)) {
      seen.add(href);
      result.push({ label, href });
    }
  };

  if (props.enableTableBooking) add('Book Table', '/book-table');
  if (props.enableCateringBooking) add('Catering', '/book-catering');
  if (props.enableFranchiseBooking) add('Franchise', '/book-franchise');

  return result;
}
