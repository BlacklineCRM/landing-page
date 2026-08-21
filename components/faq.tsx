"use client";

import { useState } from "react";
import { MinusCircle, PlusCircle } from "./ui";

export const FAQ_ITEMS = [
  {
    q: "Am I getting the full source code?",
    a: "Yes, you will receive full source code directly from our Repository. We also have full documentation on how to extend the features, API Calls (swagger) and some video's. Your team will have no problems as our documentation is extensive.",
  },
  {
    q: "What features does it have?",
    a: "Everything an enterprise CRM needs out of the box — lead generation, automation, marketing, support, e-commerce, AI and a full control panel — all of it yours to extend.",
  },
  {
    q: "How many users and contacts can it support?",
    a: "There are no seat or record limits. You own the code and host it yourself, so the platform scales with your business rather than your invoice.",
  },
  {
    q: "What language is the code written in?",
    a: "The web app is built on our own open source PHP framework with a documented REST API, and the mobile app ships with its own full source code and design files.",
  },
];

/** Figma FAQ: a 768px centred column, first row open, hairline between rows. */
export function Faq() {
  const [open, setOpen] = useState(0);

  return (
    <section className="mx-auto w-full max-w-[1440px] px-6 md:px-10">
      <h2 className="text-center text-[30px] leading-[1.2] font-black text-white md:text-[36px]">
        Frequently Asked Questions
      </h2>
      <p className="mt-[18px] text-center text-xl text-body-faq">
        Our current clients had these questions too.
      </p>

      <div className="mx-auto mt-[36px] w-full max-w-[768px]">
        {FAQ_ITEMS.map((item, i) => {
          const isOpen = open === i;
          return (
            <div
              key={item.q}
              className={i < FAQ_ITEMS.length - 1 ? "border-b border-line-faq" : undefined}
            >
              <button
                type="button"
                onClick={() => setOpen(isOpen ? -1 : i)}
                aria-expanded={isOpen}
                className={`flex w-full items-center justify-between gap-6 pt-[27px] text-left ${
                  isOpen ? "pb-[9px]" : "pb-[27px]"
                }`}
              >
                <span className="text-xl leading-[29px] text-white">{item.q}</span>
                <span className="shrink-0 text-white">
                  {isOpen ? <MinusCircle /> : <PlusCircle />}
                </span>
              </button>
              {isOpen && (
                <p className="max-w-[713px] pb-[26px] text-base leading-6 text-body-faq">{item.a}</p>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
