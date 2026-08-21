"use client";

import type { MouseEvent } from "react";
import { CALENDLY_URL } from "./nav-links";

declare global {
  interface Window {
    Calendly?: { initPopupWidget: (options: { url: string }) => void };
  }
}

function CalendarIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" fill="none" className={`size-[18px] ${className}`} aria-hidden>
      <rect x="2.4" y="4" width="15.2" height="13.6" rx="2.4" stroke="currentColor" strokeWidth="1.7" />
      <path d="M2.4 8.4h15.2M6.8 2.4v3.2m6.4-3.2v3.2" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  );
}

/**
 * The primary call to action. Uses the brand's brightest treatment (the mint to
 * azure sweep) plus a glow so it reads as the dominant control on the page.
 *
 * Clicking opens the Calendly popup. The href stays pointed at the real booking
 * page so the control still works if the widget script has not loaded yet.
 */
export function BookAppointmentButton({
  size = "md",
  className = "",
}: {
  size?: "md" | "lg";
  className?: string;
}) {
  const dims =
    size === "lg"
      ? "h-[58px] px-9 text-lg gap-3"
      : "h-[49px] px-[31px] text-base gap-2.5";

  function openPopup(event: MouseEvent<HTMLAnchorElement>) {
    const calendly = window.Calendly;
    // No widget yet: let the anchor navigate to Calendly as a fallback.
    if (!calendly) return;
    event.preventDefault();
    calendly.initPopupWidget({ url: CALENDLY_URL });
  }

  return (
    <a
      href={CALENDLY_URL}
      target="_blank"
      rel="noreferrer"
      onClick={openPopup}
      className={`brand-gradient inline-flex items-center justify-center rounded-full font-bold whitespace-nowrap text-white shadow-[0_0_28px_rgba(20,240,137,0.28)] transition hover:brightness-110 hover:shadow-[0_0_34px_rgba(20,240,137,0.42)] ${dims} ${className}`}
    >
      <CalendarIcon className={size === "lg" ? "size-5" : undefined} />
      Book an Appointment
    </a>
  );
}
