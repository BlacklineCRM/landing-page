import Link from "next/link";
import { AxisMark } from "./brand";
import { BOOKING_HREF, COMPANY, NAV_LINKS } from "./nav-links";
import { Frame } from "./shell";
import { BookAppointmentButton } from "./ui";

/** Figma nav: mark at x=80, links from x=153, gradient pill flush to x=1360.
 *  The whole row is 49px tall and starts 40px down the page. */
export function SiteNav() {
  return (
    <header className="relative z-20 pt-10">
      <Frame className="flex items-center justify-between">
        <div className="flex items-center gap-8 xl:gap-[30px]">
          <Link href="/" aria-label={`${COMPANY} home`} className="shrink-0">
            <AxisMark width={44} height={40} className="h-10 w-11" />
          </Link>
          <nav className="hidden items-center gap-[30px] md:flex">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-base whitespace-nowrap text-white transition hover:text-white/70"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
        <BookAppointmentButton href={BOOKING_HREF} className="hidden sm:inline-flex" />
      </Frame>
    </header>
  );
}
