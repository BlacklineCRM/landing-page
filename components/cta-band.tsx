import { COMPANY } from "./nav-links";
import { CheckCircle } from "./ui";

const CHECKS = ["All Source Code", "Full Documentation & Code Bot"];

/**
 * The full-bleed 466px #131313 band that closes the Home and Section 179 pages.
 *
 * The Figma artwork behind the copy is a translucent mint-to-azure shard sitting
 * on a navy wash; both are rebuilt in CSS because the original bitmap runs
 * underneath the live text and cannot be lifted out cleanly.
 */
export function CtaBand() {
  return (
    <section className="relative h-[466px] overflow-hidden bg-surface">
      <div
        aria-hidden
        className="pointer-events-none absolute top-0 left-1/2 h-full w-[1440px] -translate-x-1/2"
      >
        <div
          className="absolute top-[-40px] left-[420px] h-[420px] w-[620px] blur-[40px]"
          style={{
            background:
              "radial-gradient(50% 50% at 50% 50%, rgba(38,44,88,0.85) 0%, rgba(19,19,19,0) 72%)",
          }}
        />
        <div
          className="absolute top-[217px] left-[512px] h-[248px] w-[550px]"
          style={{
            // Colours are the composite values sampled off the export, so the
            // shard is painted opaque and faded towards its apex with a mask.
            background:
              "linear-gradient(101deg, #3B7A55 0%, #1A6440 20%, #165343 44%, #14324A 71%, #101322 100%)",
            clipPath: "polygon(28.2% 0%, 100% 100%, 0% 100%)",
            maskImage: "linear-gradient(to bottom, rgba(0,0,0,0.12) 0%, #000 52%)",
            WebkitMaskImage: "linear-gradient(to bottom, rgba(0,0,0,0.12) 0%, #000 52%)",
          }}
        />
        {/* The pale streak that runs down the shard's upper-left edge. */}
        <div
          className="absolute top-[217px] left-[512px] h-[248px] w-[550px] opacity-70"
          style={{
            background: "linear-gradient(101deg, rgba(255,255,255,0.16) 0%, rgba(255,255,255,0) 14%)",
            clipPath: "polygon(28.2% 0%, 100% 100%, 0% 100%)",
            maskImage: "linear-gradient(to bottom, rgba(0,0,0,0.12) 0%, #000 52%)",
            WebkitMaskImage: "linear-gradient(to bottom, rgba(0,0,0,0.12) 0%, #000 52%)",
          }}
        />
      </div>

      <div className="relative mx-auto flex h-full w-full max-w-[1440px] items-center px-6 md:px-10 xl:px-20">
        <div className="grid w-full gap-12 xl:grid-cols-[600px_1fr] xl:gap-[86px]">
          <h2 className="text-[26px] leading-[1.32] font-bold text-white md:text-[32px] md:leading-[42px]">
            {COMPANY} Is The Only CRM Company In The World Which Gives You Full Source Code So You
            Can Claim &amp; Use IRS Code <span className="text-mint">Section 179</span>
          </h2>

          <div>
            <p className="text-[40px] leading-[1.1] font-black text-white md:text-[52px]">
              One Time Payment
            </p>
            <p className="mt-[19px] text-2xl leading-tight font-bold text-white md:text-[32px]">
              Fully Installed &amp; Set Up
            </p>
            <ul className="mt-[14px] flex flex-wrap items-center gap-x-8 gap-y-3">
              {CHECKS.map((check) => (
                <li key={check} className="flex items-center gap-2.5">
                  <CheckCircle className="shrink-0 text-brand" />
                  <span className="text-base whitespace-nowrap text-white">{check}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
