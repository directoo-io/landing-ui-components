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
export declare function appendBookingLinks(baseLinks: NavLinkItem[], props: BookingNavProps): NavLinkItem[];
//# sourceMappingURL=bookingLinks.d.ts.map