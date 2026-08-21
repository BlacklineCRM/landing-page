import Link from "next/link";
import type { ReactNode } from "react";

/* ---------------------------------------------------------------- icons -- */

export function ChevronRight({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 12 12" fill="none" className={`size-3 ${className}`} aria-hidden>
      <path
        d="M4.25 2.25 8 6l-3.75 3.75"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function CalendarIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" fill="none" className={`size-[18px] ${className}`} aria-hidden>
      <rect x="2.4" y="4" width="15.2" height="13.6" rx="2.4" stroke="currentColor" strokeWidth="1.7" />
      <path d="M2.4 8.4h15.2M6.8 2.4v3.2m6.4-3.2v3.2" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  );
}

export function UsersIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" fill="currentColor" className={`size-5 ${className}`} aria-hidden>
      <circle cx="10" cy="6.6" r="3.1" />
      <path d="M10 11.1c-3 0-5.2 1.7-5.2 3.8v.6c0 .5.4.9.9.9h8.6c.5 0 .9-.4.9-.9v-.6c0-2.1-2.2-3.8-5.2-3.8Z" />
    </svg>
  );
}

export function ClockIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" fill="none" className={`size-5 ${className}`} aria-hidden>
      <circle cx="10" cy="10" r="8" stroke="currentColor" strokeWidth="1.8" />
      <path
        d="M10 5.6V10l3 1.8"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function CodeIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" fill="none" className={`size-5 ${className}`} aria-hidden>
      <path
        d="M7.2 5.4 2.6 10l4.6 4.6m5.6-9.2L17.4 10l-4.6 4.6"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Ringed tick used by the CTA band checklist. */
export function CheckCircle({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" fill="none" className={`size-5 ${className}`} aria-hidden>
      <circle cx="10" cy="10" r="8.1" stroke="currentColor" strokeWidth="1.6" />
      <path
        d="m6.6 10.3 2.2 2.1 4.4-4.5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function PlusCircle({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={`size-6 ${className}`} aria-hidden>
      <circle cx="12" cy="12" r="10.4" stroke="currentColor" strokeWidth="1.4" />
      <path d="M12 7.6v8.8M7.6 12h8.8" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

export function MinusCircle({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={`size-6 ${className}`} aria-hidden>
      <circle cx="12" cy="12" r="10.4" stroke="currentColor" strokeWidth="1.4" />
      <path d="M7.6 12h8.8" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

export function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="size-6" aria-hidden>
      <path d="M12 2a10 10 0 0 0-1.56 19.88v-7.03H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.77-3.89 1.09 0 2.23.2 2.23.2v2.45h-1.26c-1.24 0-1.62.77-1.62 1.56V12h2.76l-.44 2.85h-2.32v7.03A10 10 0 0 0 12 2Z" />
    </svg>
  );
}

export function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="size-6" aria-hidden>
      <rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="1.9" />
      <circle cx="12" cy="12" r="4.1" stroke="currentColor" strokeWidth="1.9" />
      <circle cx="17.2" cy="6.8" r="1.2" fill="currentColor" />
    </svg>
  );
}

export function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="size-6" aria-hidden>
      <path d="M20.45 2H3.55A1.54 1.54 0 0 0 2 3.52v16.96A1.54 1.54 0 0 0 3.55 22h16.9A1.54 1.54 0 0 0 22 20.48V3.52A1.54 1.54 0 0 0 20.45 2ZM8.34 18.34H5.4V9.5h2.94v8.84ZM6.87 8.29a1.7 1.7 0 1 1 0-3.4 1.7 1.7 0 0 1 0 3.4Zm11.48 10.05h-2.93v-4.3c0-1.03-.02-2.35-1.43-2.35-1.44 0-1.66 1.12-1.66 2.27v4.38H9.4V9.5h2.81v1.21h.04a3.08 3.08 0 0 1 2.78-1.53c2.97 0 3.52 1.96 3.52 4.5v4.66Z" />
    </svg>
  );
}

/* -------------------------------------------------------------- buttons -- */

const PILL =
  "inline-flex h-[49px] items-center gap-2.5 rounded-full px-[31px] text-base font-bold whitespace-nowrap text-white transition hover:brightness-110";

/** Solid red pill with a trailing chevron ("Learn More", "Visit The Section 179"). */
export function RedButton({
  children,
  href,
  external = false,
  className = "",
}: {
  children: ReactNode;
  href: string;
  external?: boolean;
  className?: string;
}) {
  const cls = `${PILL} bg-brand ${className}`;
  const inner = (
    <>
      {children}
      <ChevronRight />
    </>
  );
  return external ? (
    <a href={href} target="_blank" rel="noreferrer" className={cls}>
      {inner}
    </a>
  ) : (
    <Link href={href} className={cls}>
      {inner}
    </Link>
  );
}

/**
 * The primary call to action. Uses the brand's brightest treatment (the mint to
 * azure sweep) plus a glow so it reads as the dominant control on the page.
 */
export function BookAppointmentButton({
  href,
  size = "md",
  className = "",
}: {
  href: string;
  size?: "md" | "lg";
  className?: string;
}) {
  const dims =
    size === "lg"
      ? "h-[58px] px-9 text-lg gap-3"
      : "h-[49px] px-[31px] text-base gap-2.5";
  return (
    <a
      href={href}
      className={`brand-gradient inline-flex items-center justify-center rounded-full font-bold whitespace-nowrap text-white shadow-[0_0_28px_rgba(20,240,137,0.28)] transition hover:brightness-110 hover:shadow-[0_0_34px_rgba(20,240,137,0.42)] ${dims} ${className}`}
    >
      <CalendarIcon className={size === "lg" ? "size-5" : undefined} />
      Book an Appointment
    </a>
  );
}

/** Inline "Learn More" text link with the 12px chevron. */
export function TextLink({ children, href }: { children: ReactNode; href: string }) {
  return (
    <Link
      href={href}
      className="inline-flex items-center gap-2.5 self-start text-base font-bold whitespace-nowrap text-white transition hover:text-white/70"
    >
      {children}
      <ChevronRight />
    </Link>
  );
}

/* ---------------------------------------------------------- stat halo -- */

/** Figma "Group 17": concentric tinted rings around a coloured glyph. */
export function HaloIcon({ tint, children }: { tint: string; children: ReactNode }) {
  return (
    <div className="relative size-12 shrink-0">
      <div className="absolute inset-0 rounded-full" style={{ backgroundColor: tint, opacity: 0.08 }} />
      <div className="absolute inset-2 rounded-full" style={{ backgroundColor: tint, opacity: 0.16 }} />
      <div className="absolute inset-0 grid place-items-center" style={{ color: tint }}>
        {children}
      </div>
    </div>
  );
}
