import type { ReactNode } from "react";
import { SiteFooter } from "./site-footer";
import { SiteNav } from "./site-nav";

/**
 * Figma renders the hero wash with a quadratic falloff; a plain two-stop CSS
 * radial reads about twice as hot at the same radius, so the intensity is
 * stepped down as (1 - t)^2.
 */
const RED_FALLOFF =
  "radial-gradient(circle closest-side, #F01B14 0%, rgba(240,27,20,0.5625) 25%, rgba(240,27,20,0.25) 50%, rgba(240,27,20,0.0625) 75%, rgba(0,0,0,0) 100%)";

/** Softer, flatter falloff used by the three diffuse hero washes. */
const RED_SOFT =
  "radial-gradient(closest-side, rgba(240,27,20,1) 0%, rgba(240,27,20,0.9375) 25%, rgba(240,27,20,0.75) 50%, rgba(240,27,20,0.4375) 75%, rgba(240,27,20,0) 100%)";

/** The three diffuse ellipses, measured off the Forever Framework / Devs exports. */
const SOFT_GLOWS = [
  { left: 240, top: 150, w: 1120, h: 460, opacity: 0.29 },
  { left: -240, top: 240, w: 500, h: 460, opacity: 0.115 },
  { left: 710, top: 0, w: 600, h: 480, opacity: 0.07 },
];

/**
 * Nav + footer chrome shared by every route.
 *
 * `glow` paints the Figma hero wash, which differs per page: Home uses only the
 * red radial anchored off the top-left of the 1440 frame, Forever Framework and
 * Devs use only the diffuse ellipses, and Section 179 layers both.
 */
export function Shell({
  children,
  glow = "corner",
}: {
  children: ReactNode;
  glow?: "corner" | "soft" | "both";
}) {
  return (
    <div className="relative overflow-hidden bg-ink">
      <div
        aria-hidden
        className="pointer-events-none absolute top-0 left-1/2 w-[1440px] -translate-x-1/2"
      >
        {glow !== "soft" && (
          <div
            className="absolute top-[-1199px] left-[-1297px] size-[2018px] rounded-full mix-blend-screen"
            style={{ background: RED_FALLOFF }}
          />
        )}
        {glow !== "corner" &&
          SOFT_GLOWS.map((g) => (
            <div
              key={`${g.left}-${g.top}`}
              className="absolute rounded-[50%] mix-blend-screen"
              style={{
                left: g.left,
                top: g.top,
                width: g.w,
                height: g.h,
                opacity: g.opacity,
                background: RED_SOFT,
              }}
            />
          ))}
      </div>

      <SiteNav />
      {children}
      <SiteFooter />
    </div>
  );
}

/** The 1440 design frame with its 80px gutters. */
export function Frame({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`mx-auto w-full max-w-[1440px] px-6 md:px-10 xl:px-20 ${className}`}>
      {children}
    </div>
  );
}

/**
 * The narrower column the feature panels live in: inset 190px from each edge of
 * the 1440 frame, so 1060px wide.
 */
export function PanelFrame({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`mx-auto w-full max-w-[1440px] px-6 md:px-10 xl:px-[189px] ${className}`}>
      {children}
    </div>
  );
}

/** #131313 card with the 24px radius and #262626 hairline used site-wide. */
export function Panel({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`relative overflow-hidden rounded-3xl border border-line bg-surface ${className}`}>
      {children}
    </div>
  );
}
