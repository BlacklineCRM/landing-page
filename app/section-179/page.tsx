import type { Metadata } from "next";
import Image from "next/image";
import { CtaBand } from "@/components/cta-band";
import { Faq } from "@/components/faq";
import { COMPANY, SECTION_179_URL } from "@/components/nav-links";
import { Frame, Shell } from "@/components/shell";
import { RedButton } from "@/components/ui";

export const metadata: Metadata = {
  title: `IRS Section 179 — ${COMPANY}`,
  description: `How to write off 100% of your acquisition price this tax year and get ${COMPANY} essentially free.`,
};

const RULES = [
  {
    n: "01",
    title: "The Software Must Readily Available For Purchase By The General Public",
    body: `Check. Any business or company can buy the full source code to ${COMPANY}.`,
  },
  {
    n: "02",
    title: "The Software Must Subject To A Non-Exclusive License",
    body: `Check. ${COMPANY} is not exclusive to your company. There are many companies running The Forever Framework.`,
  },
  {
    n: "03",
    title: "The Software Can Not Be Substantially Modified At Time Of Sale",
    body: `Check. ${COMPANY} is a full enterprise level CRM out of the box and most companies won't need to make any changes to it.  We built the Main Settings Page with pretty much everything you'll need manage all of your customizations without needing a developer. However, after you own it you're free to modify anything you want using any developer you want or you can even hire our team.`,
    art: "s179-c3-art",
  },
  {
    n: "04",
    title: "The Software Must Be Used In Your Trade Or Business",
    body: "Check.",
  },
  {
    n: "05",
    title: "The Software Must Have A Determinable Useful Life  And Expected To Last More Than 1 Year",
    body: "Check. We started building The Forever Framework back in 2008 so it's mature, stable and bug free.",
  },
];

/** A red dot inside two concentric glows — the bullet on every rule card. */
function RuleDot() {
  return (
    <span className="relative grid size-9 place-items-center">
      <span className="absolute inset-0 rounded-full bg-brand/12" />
      <span className="absolute inset-0 rounded-full bg-brand/25 blur-[6px]" />
      <span className="relative size-3.5 rounded-full bg-brand" />
    </span>
  );
}

function RuleCard({ rule, h }: { rule: (typeof RULES)[number]; h: string }) {
  return (
    <div
      className={`relative flex flex-col overflow-hidden rounded-3xl border border-line-rule bg-rule p-6 xl:p-[26px] ${h}`}
    >
      {rule.art && (
        <Image
          src={`/design/${rule.art}.png`}
          alt=""
          width={616}
          height={460}
          aria-hidden
          className="pointer-events-none absolute top-[3px] left-[210px] h-auto w-[308px]"
        />
      )}
      <div className="relative flex items-start justify-between gap-4">
        <RuleDot />
        <span className="text-[32px] leading-none font-black text-white/12">{rule.n}</span>
      </div>
      {/* The copy sits at the foot of the card, which is what keeps the red
          shard on rule 03 clear of the heading. */}
      <div className="relative mt-auto pt-[38px]">
        <h3 className="text-lg leading-[26px] font-bold text-white xl:text-xl">{rule.title}</h3>
        <p className="mt-3 text-base leading-[22px] text-body-rule">{rule.body}</p>
      </div>
    </div>
  );
}

export default function Section179() {
  const [r1, r2, r3, r4, r5] = RULES;

  return (
    <Shell glow="both">
      <main className="relative">
        {/* ------------------------------------------------------------ hero */}
        <Frame className="mt-[82px] flex flex-col items-center gap-12 xl:flex-row xl:justify-between xl:gap-10">
          <div className="w-full max-w-[625px]">
            <h1 className="text-[40px] leading-[1.13] font-black text-white md:text-[52px] xl:text-[62px] xl:leading-[70px]">
              Here&apos;s How To Get {COMPANY} Essentially FREE By Using{" "}
              <span className="gradient-text">IRS Section 179</span>
            </h1>
            <p className="mt-[18px] text-lg leading-[30px] font-bold text-white xl:text-xl">
              This little known tax &ldquo;loophole&rdquo; allows you write off 100% of acquisition
              price this tax year making {COMPANY} essentially FREE to your company.
            </p>
            <p className="mt-[13px] text-base text-body-faq">
              Click Here To Visit The Section 179 Website With More Information
            </p>
            <div className="mt-[22px]">
              <RedButton href={SECTION_179_URL} external>
                Visit The Section 179
              </RedButton>
            </div>
          </div>

          <Image
            src="/design/s179-hero.png"
            alt={`${COMPANY} on desktop and mobile`}
            width={990}
            height={760}
            loading="eager"
            fetchPriority="high"
            className="h-auto w-full max-w-[495px] shrink-0"
          />
        </Frame>

        {/* ------------------------------------------------------ five rules */}
        <Frame className="mt-[111px]">
          <h2 className="text-center text-[32px] leading-[1.2] font-black text-white md:text-[41px] md:leading-[50px]">
            Here Are The <span className="text-brand">5 Simple</span>
            <br />
            Rules Of Section 179
          </h2>
          <p className="mx-auto mt-[17px] max-w-[768px] text-center text-lg leading-[26px] text-body-faq">
            Section 179 of the IRS tax code allows businesses to deduct the full acquisition cost of
            qualifying equipment or software from your gross income. This code was written to
            encourage businesses to buy software or equipment and invest in themselves.
          </p>
        </Frame>

        {/* The Figma grid stacks rules 01 and 02 beside the taller rule 03,
            then puts 04 and 05 in their own row. */}
        <div className="mx-auto mt-[62px] w-full max-w-[1440px] px-6 md:px-10 xl:px-[189px]">
          <div className="grid gap-[22px] xl:grid-cols-2 xl:items-start">
            <div className="flex flex-col gap-[22px]">
              <RuleCard rule={r1} h="xl:h-[213px]" />
              <RuleCard rule={r2} h="xl:h-[213px]" />
            </div>
            <RuleCard rule={r3} h="xl:h-[447px]" />
            <RuleCard rule={r4} h="xl:h-[213px]" />
            <RuleCard rule={r5} h="xl:h-[213px]" />
          </div>
        </div>

        {/* ------------------------------------------------------- CTA + FAQ */}
        <div className="mt-[121px]">
          <CtaBand />
        </div>
        <div className="mt-[97px] pb-[68px]">
          <Faq />
        </div>
      </main>
    </Shell>
  );
}
