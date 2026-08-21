import Image from "next/image";

/** The AXIS triangle. The source artwork sits on a black field, so it is
 *  composited with `screen`: pure black resolves to whatever is behind it while
 *  every metallic facet survives untouched. */
export function AxisMark({
  width,
  height,
  className = "",
}: {
  width: number;
  height: number;
  className?: string;
}) {
  return (
    <Image
      src="/design/axis-mark.png"
      alt=""
      width={width}
      height={height}
      className={`mix-blend-screen ${className}`}
      aria-hidden
    />
  );
}

/** Flat white silhouette of the same triangle, for use inside tinted badges. */
export function AxisMarkWhite({
  width,
  height,
  className = "",
}: {
  width: number;
  height: number;
  className?: string;
}) {
  return (
    <Image
      src="/design/axis-mark-white.png"
      alt=""
      width={width}
      height={height}
      className={className}
      aria-hidden
    />
  );
}

/** Figma "Group 14/15": a 48px halo ring with the mark centred. The red, mint
 *  and azure variants add an inset highlight plus a blurred copy for the glow. */
export function LogoBadge({
  variant = "glass",
  className = "",
}: {
  variant?: "glass" | "red" | "mint" | "azure";
  className?: string;
}) {
  const ring = "shadow-[inset_0_4px_3.6px_rgba(255,255,255,0.25)]";
  const fill =
    variant === "red"
      ? `bg-linear-to-b from-brand to-brand-deep ${ring}`
      : variant === "mint"
        ? `bg-mint ${ring}`
        : variant === "azure"
          ? `bg-azure ${ring}`
          : "bg-linear-to-b from-white/16 to-white/0";

  return (
    <div className={`relative size-12 shrink-0 ${className}`}>
      <div className="absolute inset-0 rounded-full bg-white/8" />
      {variant !== "glass" && (
        <div className={`absolute inset-[5px] rounded-full blur-[6px] ${fill}`} />
      )}
      <div className={`absolute inset-[5px] rounded-full ${fill}`} />
      <div className="absolute inset-0 grid place-items-center">
        <AxisMarkWhite width={19} height={17} className="h-[17px] w-[19px]" />
      </div>
    </div>
  );
}
