import Link from "next/link";
import { AxisMark } from "./brand";
import { COMPANY, NAV_LINKS } from "./nav-links";
import { BookAppointmentButton } from "./book-appointment";
import { FacebookIcon, InstagramIcon, LinkedInIcon } from "./ui";

const SOCIALS = [
  { label: "Facebook", Icon: FacebookIcon },
  { label: "Instagram", Icon: InstagramIcon },
  { label: "LinkedIn", Icon: LinkedInIcon },
];

/** Figma footer: a 440px #131313 band with 112px gutters. */
export function SiteFooter() {
  return (
    <footer className="relative z-10 mt-0 bg-surface">
      <div className="mx-auto w-full max-w-[1440px] px-6 pt-16 pb-[47px] md:px-10 xl:px-28">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <Link href="/" className="flex items-center gap-3.5">
            <AxisMark width={40} height={36} className="h-9 w-10" />
            <span className="text-[30px] leading-none font-bold text-white">{COMPANY}</span>
          </Link>
          <BookAppointmentButton />
        </div>

        <p className="mt-[30px] max-w-[533px] text-base leading-6 text-foot">
          {COMPANY} is the only enterprise level CRM which allows you to own the full source code to
          both the web and mobile app so you&apos;ll be able to customize your CRM like never before!
        </p>

        <nav className="mt-[33px] flex flex-wrap items-center gap-x-8 gap-y-3">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-base font-bold whitespace-nowrap text-foot-link transition hover:text-white"
            >
              {link.footerLabel}
            </Link>
          ))}
        </nav>

        <hr className="mt-[63px] border-0 border-t border-line-footer" />

        <div className="mt-[29px] flex flex-col-reverse items-start gap-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-base text-foot">© 2017-2024 {COMPANY}. All rights reserved.</p>
          <ul className="flex items-center gap-5">
            {SOCIALS.map(({ label, Icon }) => (
              <li key={label}>
                <a href="#" aria-label={label} className="block text-foot transition hover:text-white">
                  <Icon />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
