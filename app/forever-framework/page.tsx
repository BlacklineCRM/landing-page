import type { Metadata } from "next";
import Image from "next/image";
import { COMPANY } from "@/components/nav-links";
import { Frame, Panel, PanelFrame, Shell } from "@/components/shell";
import type { Section } from "@/content/forever-framework";
import { PAIR_1, PAIR_2, PAIR_3, WIDE_1, WIDE_2, WIDE_3, WIDE_4 } from "@/content/forever-framework";

export const metadata: Metadata = {
  title: `The Forever Framework™ — ${COMPANY}`,
  description:
    "How a single CRM is disrupting an entire industry by ending monthly subscriptions with a simple code change.",
};

function Copy({ title, paras, width }: Pick<Section, "title" | "paras"> & { width: string }) {
  return (
    <div className={width}>
      <h3 className="text-2xl leading-[1.2] font-bold text-white xl:text-[28px] xl:leading-[34px]">
        {title}
      </h3>
      <div className="mt-4 flex flex-col gap-[19px] text-base leading-[19px] text-body-dim">
        {paras.map((p) => (
          <p key={p.slice(0, 32)}>{p}</p>
        ))}
      </div>
    </div>
  );
}

function Art({ art, artCls }: Pick<Section, "art" | "artCls">) {
  return (
    <Image
      src={`/design/${art}.png`}
      alt=""
      width={1060}
      height={914}
      aria-hidden
      className={`pointer-events-none mt-8 h-auto w-full ${artCls}`}
    />
  );
}

/** Full-width panel: copy on one side, artwork bled to the other. */
function WidePanel(s: Section) {
  const onLeft = s.artSide === "left";
  return (
    <Panel className={`p-6 xl:p-10 ${s.h}`}>
      <div className="flex h-full flex-col justify-center">
        <Copy
          title={s.title}
          paras={s.paras}
          width={onLeft ? "xl:ml-auto xl:max-w-[473px]" : "xl:max-w-[487px]"}
        />
      </div>
      <Art art={s.art} artCls={s.artCls} />
    </Panel>
  );
}

/** A row of two cards: copy at the top, artwork pinned underneath. */
function PairRow({ sections }: { sections: Section[] }) {
  return (
    <div className="grid gap-5 xl:grid-cols-2 xl:items-start">
      {sections.map((s) => (
        <Panel key={s.title} className={`p-6 xl:p-10 ${s.h}`}>
          <Copy title={s.title} paras={s.paras} width="xl:max-w-[473px]" />
          <Art art={s.art} artCls={s.artCls} />
        </Panel>
      ))}
    </div>
  );
}

export default function ForeverFramework() {
  return (
    <Shell glow="soft">
      <main className="relative">
        {/* ------------------------------------------------------------ hero */}
        <Frame className="mt-[80px] flex flex-col items-center text-center">
          <h1 className="text-[40px] leading-[1.13] font-black tracking-[-0.011em] text-white md:text-[52px] xl:text-[62px] xl:leading-[70px]">
            The Forever <span className="gradient-text">Framework™</span>
          </h1>
          <h2 className="mt-[17px] max-w-[660px] text-xl leading-[30px] font-bold text-white xl:text-[21px]">
            How A Single CRM is Disrupting an Entire Industry By Ending Monthly Subscriptions With A
            Simple Code Change
          </h2>
          <p className="mt-4 max-w-[640px] text-lg leading-[26px] text-body-faq">
            In a world where business owners constantly grapple with spiraling CRM costs, a seismic
            shift is underway. This isn&apos;t just another tech update; it&apos;s a revolution, and
            it&apos;s called &ldquo;The Forever Framework™.&rdquo;
          </p>
          <Image
            src="/design/ff-hero.png"
            alt="The Forever Framework source code"
            width={1182}
            height={746}
            loading="eager"
            fetchPriority="high"
            className="mt-[38px] h-auto w-full max-w-[591px]"
          />
        </Frame>

        {/* -------------------------------------------------------- sections */}
        <PanelFrame className="mt-[111px] pb-[124px]">
          <div className="flex flex-col gap-[31px]">
            <WidePanel {...WIDE_1} />
            <PairRow sections={PAIR_1} />
            <WidePanel {...WIDE_2} />
            <PairRow sections={PAIR_2} />
            <WidePanel {...WIDE_3} />
            <PairRow sections={PAIR_3} />
            <WidePanel {...WIDE_4} />
          </div>
        </PanelFrame>
      </main>
    </Shell>
  );
}
