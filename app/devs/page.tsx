import type { Metadata } from "next";
import Image from "next/image";
import { COMPANY } from "@/components/nav-links";
import { Frame, Panel, PanelFrame, Shell } from "@/components/shell";

export const metadata: Metadata = {
  title: `Developers — ${COMPANY}`,
  description:
    "Complete documentation. Full source code. Built by developers for developers, from our PHP framework to our documentation.",
};

const CARDS = [
  {
    title: "Framework",
    body: "Custom written open source PHP framework which we built exclusively developed for this CRM.",
    art: "devs-1a-art",
    artCls: "xl:absolute xl:top-[137px] xl:left-[11px] xl:mt-0 xl:w-[500px]",
  },
  {
    title: "Documentation",
    body: "All Source Code is fully documented including how to add new modules, edit and update.",
    art: "devs-1b-art",
    artCls: "xl:absolute xl:top-[137px] xl:left-[12px] xl:mt-0 xl:w-[500px]",
  },
  {
    title: "API",
    body: "Open API's for both the web & mobile app so you can integrate with any current outside services.",
    art: "devs-2a-art",
    artCls: "xl:absolute xl:top-[132px] xl:left-[11px] xl:mt-0 xl:w-[500px]",
  },
  {
    title: "Support",
    body: "Technical support desk allows you to get the exact code questions and support you need.",
    art: "devs-2b-art",
    artCls: "xl:absolute xl:top-[132px] xl:left-[12px] xl:mt-0 xl:w-[500px]",
  },
  {
    title: "Code Bot",
    body: "There's also a fully trained codebot which can help you write additonal code, find errors and explain logic.",
    art: "devs-3a-art",
    artCls: "xl:absolute xl:top-[137px] xl:left-[11px] xl:mt-0 xl:w-[500px]",
  },
  {
    title: "Hire Us",
    body: "You can also hire us to create, edit or update any part of the platform if that is easier for you.",
    art: "devs-3b-art",
    artCls: "xl:absolute xl:top-[137px] xl:left-[12px] xl:mt-0 xl:w-[500px]",
  },
];

export default function Devs() {
  return (
    <Shell glow="soft">
      <main className="relative">
        {/* ------------------------------------------------------------ hero */}
        <Frame className="mt-[81px] flex flex-col items-center text-center">
          <h1 className="gradient-text text-[44px] leading-[1.1] font-black md:text-[52px] xl:text-[60px] xl:leading-[68px]">
            Developers
          </h1>
          <h2 className="mt-4 text-xl leading-[30px] font-bold text-white xl:text-[21px]">
            Complete Documentation. Full Source Code.
          </h2>
          <p className="mt-4 max-w-[490px] text-base leading-[22px] text-body-faq">
            Built by Developers for Developers. From our PHP Framework to our documentation.
            Everything was created for you.
          </p>
          <Image
            src="/design/devs-hero.png"
            alt={`${COMPANY} team and integrations`}
            width={1020}
            height={560}
            loading="eager"
            fetchPriority="high"
            className="mt-[33px] h-auto w-full max-w-[510px]"
          />
        </Frame>

        {/* ----------------------------------------------------------- cards */}
        <PanelFrame className="mt-[126px] pb-[126px]">
          <div className="grid gap-5 xl:grid-cols-2 xl:items-start xl:gap-x-5 xl:gap-y-[30px]">
            {CARDS.map((card) => (
              <Panel key={card.title} className="p-6 xl:h-[410px] xl:p-10">
                <h3 className="text-2xl leading-tight font-bold text-white xl:text-[28px]">
                  {card.title}
                </h3>
                <p className="mt-3.5 max-w-[440px] text-base leading-[19px] text-body-dim">
                  {card.body}
                </p>
                <Image
                  src={`/design/${card.art}.png`}
                  alt=""
                  width={1000}
                  height={526}
                  aria-hidden
                  className={`pointer-events-none mt-8 h-auto w-full ${card.artCls}`}
                />
              </Panel>
            ))}
          </div>
        </PanelFrame>
      </main>
    </Shell>
  );
}
