import Image from "next/image";
import { LogoBadge } from "@/components/brand";
import { CtaBand } from "@/components/cta-band";
import { Faq } from "@/components/faq";
import { BookAppointmentButton } from "@/components/book-appointment";
import { COMPANY } from "@/components/nav-links";
import { Rail } from "@/components/rail";
import { Frame, Panel, PanelFrame, Shell } from "@/components/shell";
import {
  ClockIcon,
  CodeIcon,
  HaloIcon,
  RedButton,
  TextLink,
  UsersIcon,
} from "@/components/ui";

const STATS = [
  { value: "80M+", label: "Verified Contacts in Our Database", tint: "#F01B14", Icon: UsersIcon },
  { value: "48 Hours", label: "Ready in", tint: "#14F089", Icon: ClockIcon },
  { value: "100%", label: "Code Ownership", tint: "#147BF0", Icon: CodeIcon },
];

const DATA_CARDS = [
  {
    title: "80 Million B2B Records",
    body: "Full contact and company information with over 20 fields of data for your exact audience needs.",
  },
  {
    title: "Google Data",
    body: "Real-time data directly from Google on over 200 million global businesses with no usage fees.",
  },
  {
    title: "3rd Party Data via API",
    body: "Additional data integrations are built in with our plug-n-play API for any data source you'd like to use.",
  },
];

const DELIVERABLE_BODY =
  "You'll receive full source code and repositories to both the web app and mobile app. You are free to modify, edit and use as you wish.";

const DELIVERABLES = [
  {
    title: "Complete Documentation",
    variant: "mint" as const,
    art: "home-doc-art",
    // Art offset measured from the card's own border box in the Figma frame.
    artCls: "xl:absolute xl:top-[242px] xl:left-[19px] xl:mt-0 xl:w-[495px]",
  },
  {
    title: "All Design Files",
    variant: "azure" as const,
    art: "home-design-art",
    artCls: "xl:absolute xl:top-[247px] xl:left-[21px] xl:mt-0 xl:w-[480px]",
  },
];

export default function Home() {
  return (
    <Shell glow="corner">
      <main className="relative">
        {/* ------------------------------------------------------------ hero */}
        <Frame className="mt-[82px] flex flex-col items-center gap-12 xl:flex-row xl:justify-between xl:gap-10">
          <div className="w-full max-w-[611px]">
            <h1 className="text-[40px] leading-[1.13] font-black tracking-[-0.011em] text-white md:text-[52px] xl:text-[62px] xl:leading-[70px]">
              The Radical Shift That&rsquo;s Saved{" "}
              <span className="gradient-text">500+</span> Companies Millions in CRM Fees
            </h1>
            <p className="mt-[22px] text-lg leading-[26px] text-white">
              {COMPANY} is the only enterprise level CRM which allows you to own the full source code
              to both the web and mobile app so you&rsquo;ll be able to customize your CRM like never
              before!
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <BookAppointmentButton size="lg" />
              <RedButton href="/forever-framework">Learn More</RedButton>
            </div>
          </div>

          <Image
            src="/design/home-hero.png"
            alt={`${COMPANY} dashboard`}
            width={1152}
            height={718}
            loading="eager"
            fetchPriority="high"
            className="h-auto w-full max-w-[576px] shrink-0 rounded-[20px]"
          />
        </Frame>

        {/* ----------------------------------------------------------- stats */}
        <Frame className="mt-[111px]">
          <div className="grid gap-5 sm:grid-cols-3">
            {STATS.map(({ value, label, tint, Icon }) => (
              <div
                key={label}
                className="flex flex-col items-center gap-[14px] rounded-2xl border border-line-stat p-6"
              >
                <p className="text-[52px] leading-[60px] font-black text-white">{value}</p>
                <div className="flex items-center gap-2.5">
                  <HaloIcon tint={tint}>
                    <Icon />
                  </HaloIcon>
                  <span className="text-lg leading-[26px] text-white">{label}</span>
                </div>
              </div>
            ))}
          </div>
        </Frame>

        {/* ------------------------------------------- own your CRM (panel 1) */}
        <PanelFrame className="relative mt-[124px]">
          <Rail tint="#F01B14" />
          <Panel className="p-6 xl:h-[536px] xl:p-10">
            <div className="flex h-full flex-col justify-center">
              <div className="xl:max-w-[470px]">
                <h2 className="text-[26px] leading-[1.16] font-bold text-white xl:text-[32px] xl:leading-[37px]">
                  Now You Can
                  <br />
                  Finally Own Your CRM
                </h2>
                <div className="mt-4 flex flex-col gap-5 text-base leading-[19px] text-body">
                  <p>
                    You know the drill &ndash; CRM companies have you on a financial leash, charging
                    per user, every month, with no end in sight. It&apos;s like renting an office
                    space that charges more every time you sign a new client or hire a new employee.
                    It doesn&apos;t add up.
                  </p>
                  <p>
                    And that&apos;s how they&apos;ve designed it &ndash; a never-ending cycle where
                    the more you succeed, the more you pay.
                  </p>
                  <p>
                    Our one-of-a-kind solution gives you full ownership of your CRM with all source
                    code so you can stop renting and start owning!
                  </p>
                </div>

                <div className="mt-[34px] flex items-center gap-3.5 rounded-2xl bg-surface-2 p-4 xl:w-[481px]">
                  <LogoBadge variant="red" />
                  <p className="text-base leading-[19px] text-white">
                    {COMPANY} has both a web app and mobile app which can easily be modified to fit
                    your exact needs.
                  </p>
                </div>
              </div>
            </div>

            <Image
              src="/design/home-own-art.png"
              alt=""
              width={880}
              height={1000}
              aria-hidden
              className="pointer-events-none mt-10 h-auto w-full xl:absolute xl:top-[20px] xl:left-[611px] xl:mt-0 xl:w-[440px]"
            />
          </Panel>
        </PanelFrame>

        {/* ------------------------------------------ data platform (panel 2) */}
        <PanelFrame className="relative mt-[128px]">
          <Rail tint="#14F089" />
          <Panel className="p-6 xl:p-10">
            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {DATA_CARDS.map((card) => (
                <div key={card.title} className="rounded-2xl bg-surface-2 p-5">
                  <LogoBadge />
                  <h3 className="mt-4 text-xl leading-6 font-bold text-white">{card.title}</h3>
                  <p className="mt-2.5 text-base leading-[19px] text-body">{card.body}</p>
                </div>
              ))}
            </div>
          </Panel>
        </PanelFrame>

        {/* ------------------------------------- deliverables (panels 3 and 4) */}
        <PanelFrame className="relative mt-[128px]">
          <Rail tint="#147BF0" />
          <div className="flex flex-col gap-7">
            <Panel className="p-6 xl:h-[293px] xl:p-10">
              <div className="xl:max-w-[470px]">
                <LogoBadge variant="red" />
                <h3 className="mt-[22px] text-2xl leading-tight font-bold text-white xl:text-[28px]">
                  Full Source Code
                </h3>
                <p className="mt-3.5 text-base leading-[19px] text-body">{DELIVERABLE_BODY}</p>
                <div className="mt-[22px]">
                  <TextLink href="/devs">Learn More</TextLink>
                </div>
              </div>
              <Image
                src="/design/home-src-art.png"
                alt=""
                width={982}
                height={500}
                aria-hidden
                className="pointer-events-none mt-8 h-auto w-full xl:absolute xl:top-[23px] xl:left-[551px] xl:mt-0 xl:w-[491px]"
              />
            </Panel>

            <div className="grid gap-5 xl:grid-cols-2">
              {DELIVERABLES.map(({ title, variant, art, artCls }) => (
                <Panel key={title} className="p-6 xl:h-[555px] xl:p-10">
                  <LogoBadge variant={variant} />
                  <h3 className="mt-[22px] text-2xl leading-tight font-bold text-white xl:text-[28px]">
                    {title}
                  </h3>
                  <p className="mt-3.5 text-base leading-[19px] text-body">{DELIVERABLE_BODY}</p>
                  <div className="mt-[22px]">
                    <TextLink href="/devs">Learn More</TextLink>
                  </div>
                  <Image
                    src={`/design/${art}.png`}
                    alt=""
                    width={990}
                    height={594}
                    aria-hidden
                    className={`pointer-events-none mt-8 h-auto w-full ${artCls}`}
                  />
                </Panel>
              ))}
            </div>
          </div>
        </PanelFrame>

        {/* ------------------------------------------------------- CTA + FAQ */}
        <div className="mt-[120px]">
          <CtaBand />
        </div>
        <div className="mt-[97px] pb-[68px]">
          <Faq />
        </div>
      </main>
    </Shell>
  );
}
