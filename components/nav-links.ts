/** The three destinations in the Figma nav. "Get It Free" points at the
 *  Section 179 page, which is the page that explains how to get the platform
 *  essentially free. The footer reuses the routes with its own labels. */
export const NAV_LINKS = [
  { label: "Forever Framework", footerLabel: "Forever Framework", href: "/forever-framework" },
  { label: "Get It Free", footerLabel: "Get It FREE", href: "/section-179" },
  { label: "Developer", footerLabel: "Developers", href: "/devs" },
] as const;

export const COMPANY = "AXIS AI Customer Acquisitions";

/** Calendly event opened by the primary call to action. */
export const CALENDLY_URL = "https://calendly.com/blackline-acquisitions";

/** Outbound link behind the Section 179 hero button. */
export const SECTION_179_URL = "https://www.section179.org/";
