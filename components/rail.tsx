/**
 * The decorative "circuit" flourish in the left margin of each Home feature
 * panel: a 4px gradient stem, a tall stadium outline whose left edge sits on the
 * stem, and a connector dot. Drawn twice so the blurred copy reads as a glow.
 *
 * Geometry is measured from page-home.png: the stem occupies x 83-86 of the
 * 1440 frame, the stadium's right edge lands at x 137 and the dot at x 138.
 */
export function Rail({ tint }: { tint: string }) {
  const id = `rail-${tint.replace("#", "")}`;

  const art = (
    <svg width="72" height="544" viewBox="0 0 72 544" fill="none" aria-hidden>
      <defs>
        <linearGradient id={`${id}-stem`} x1="0" y1="0" x2="0" y2="544" gradientUnits="userSpaceOnUse">
          <stop stopColor="#0E0E0E" />
          <stop offset="0.5" stopColor={tint} />
          <stop offset="1" stopColor="#0E0E0E" />
        </linearGradient>
        <linearGradient id={`${id}-pill`} x1="0" y1="145" x2="0" y2="400" gradientUnits="userSpaceOnUse">
          <stop stopColor="#0E0E0E" />
          <stop offset="0.5" stopColor={tint} />
          <stop offset="1" stopColor="#0E0E0E" />
        </linearGradient>
      </defs>
      <path d="M4 0V544" stroke={`url(#${id}-stem)`} strokeWidth="4" />
      <rect
        x="4"
        y="145"
        width="52"
        height="255"
        rx="26"
        stroke={`url(#${id}-pill)`}
        strokeWidth="4"
      />
      <circle cx="57.5" cy="272" r="12" fill="#D9D9D9" fillOpacity="0.08" />
      <circle cx="57.5" cy="272" r="8" fill="#D9D9D9" fillOpacity="0.16" />
      <circle cx="57.5" cy="272" r="4" fill="#D9D9D9" />
    </svg>
  );

  return (
    // Anchored to the enclosing PanelFrame so it stays centred on its panel
    // group no matter how the content above reflows.
    <div
      aria-hidden
      className="pointer-events-none absolute top-1/2 left-[81px] hidden h-[544px] w-[72px] -translate-y-1/2 xl:block"
    >
      <div className="absolute inset-0 blur-[32px]">{art}</div>
      <div className="absolute inset-0">{art}</div>
    </div>
  );
}
