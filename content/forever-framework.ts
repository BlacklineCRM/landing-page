import { COMPANY } from "@/components/nav-links";

/** Copy transcribed from page-forever-framework.png, with the product name
 *  swapped for the AXIS brand. */
export type Section = {
  title: string;
  paras: string[];
  art: string;
  /** Panel height lifted straight out of the Figma frame. */
  h: string;
  /** Artwork offset, measured from the panel's own border box. */
  artCls: string;
  /** Which side the artwork sits on in the wide panels. */
  artSide?: "left" | "right";
};

const b = `${COMPANY} Benefits:`;

/** The two full-width panels alternate the artwork side; the rows in between
 *  are pairs of equal-width cards. */
export const WIDE_1: Section = {
  h: "xl:h-[498px]",
  artCls: "xl:absolute xl:top-[20px] xl:left-[531px] xl:mt-0 xl:w-[511px]",
  title: "Step Off The Endless Escalator Of Monthly Fees",
  art: "ff-1-art",
  artSide: "right",
  paras: [
    "Subscription-based CRMs are prevalent in the market, offering cloud-based services with monthly fees. They claim ease of use, scalability, and integration with other tools.",
    "Drawbacks: Now, let's be real for a second. The monthly subscription model is a financial drain. Every additional user, email, or call incurs extra costs, hindering scalability. Also, these CRMs often offer limited customization, meaning your team is constantly adapting their workflow to the software, not the other way around.",
    `${b} With ${COMPANY}, you pay once, and it's yours – no hidden fees, no extra charges for growing your team. And the customization? Well, let me tell you something, it's like having a tailor-made suit; it fits your company's needs perfectly and you can use our team or yours to expand and extend it.`,
  ],
};

export const PAIR_1: Section[] = [
  {
    h: "xl:h-[789px]",
    artCls: "xl:absolute xl:top-[394px] xl:left-[11px] xl:mt-0 xl:w-[500px]",
    title: "Disrupting The Status Quo",
    art: "ff-2a-art",
    paras: [
      "Low cost CRM solutions entice businesses with no upfront costs, promising basic CRM functionalities without the financial commitment.",
      "Drawbacks: 'Low cost' sounds great until you realize the limitations. These CRMs often come with restricted features, minimal support, and lack the scalability needed by most companies. This means you team will end up spending more time on workarounds than on actual productive tasks.",
      `${b} ${COMPANY} is a one-time investment, offering full functionality and freedom to customize. This means your team isn't just saving money; they're boosting productivity and aligning the CRM with their real-life processes. It's a clear win-win situation.`,
    ],
  },
  {
    h: "xl:h-[789px]",
    artCls: "xl:absolute xl:top-[374px] xl:left-[12px] xl:mt-0 xl:w-[500px]",
    title: "The Forever Flexible CRM",
    art: "ff-2b-art",
    paras: [
      "Industry-specific CRMs claim to offer tailored solutions for specific business sectors, promising an intuitive understanding of unique needs.",
      "Drawbacks: Okay, so here's the thing: while they cater to specific industries, they often lack flexibility. If your company decides to diversify or change its approach, you're stuck with a system that's too rigid to adapt. Plus, these can be costly with their niche market pricing.",
      `${b} ${COMPANY}, on the other hand, is like a chameleon. It adapts to whatever your business needs are, whether you're sticking to your roots or branching out. The one-time fee and full source code access means you can mold the CRM to your evolving business, not the other way around.`,
    ],
  },
];

export const WIDE_2: Section = {
  h: "xl:h-[423px]",
  artCls: "xl:absolute xl:top-[11px] xl:left-[11px] xl:mt-0 xl:w-[530px]",
  title: "A Simple Code Change, A Monumental Shift",
  art: "ff-3-art",
  artSide: "left",
  paras: [
    "Some CRMs require specific hardware or in-house servers, claiming enhanced security and control.",
    "Drawbacks: Now, don't get me wrong, security is crucial, but these systems can be a logistical nightmare. They require significant upfront investment in infrastructure, ongoing maintenance, and aren't exactly friendly when it comes to remote access – something crucial in today's business environment.",
    `${b} ${COMPANY}, meanwhile, offers the flexibility of a mobile app and cloud-based access with robust security. It's like having a secure vault you can access anytime, anywhere, without the hassle of managing physical servers. Plus, there's no additional cost for remote access.`,
  ],
};

export const PAIR_2: Section[] = [
  {
    h: "xl:h-[770px]",
    artCls: "xl:absolute xl:top-[365px] xl:left-[11px] xl:mt-0 xl:w-[500px]",
    title: "Redefining Business Efficiency",
    art: "ff-4a-art",
    paras: [
      "Complex enterprise-level CRMs boast extensive features and integrations, targeting large organizations.",
      "Drawbacks: But here's the catch: they're often overkill. Plus, they come with a steep learning curve, require dedicated staff for maintenance, and let's not forget the hefty price tag, both for the software and the never-ending training sessions.",
      `${b} ${COMPANY}, however, brings simplicity and efficiency. It's designed for easy use without sacrificing depth of features. You'll get a powerful tool without the complexity or cost of most enterprise systems. It's like having an elite athlete on your team who doesn't demand a superstar salary.`,
    ],
  },
  {
    h: "xl:h-[791px]",
    artCls: "xl:absolute xl:top-[373px] xl:left-[12px] xl:mt-0 xl:w-[500px]",
    title: "The Tipping Point Of Tech Freedom",
    art: "ff-4b-art",
    paras: [
      "Some CRMs offer limited integration with other business tools, focusing on basic CRM functionalities.",
      "Drawbacks: When a CRM doesn't play well with other software, it's like trying to fit a square peg in a round hole. It leads to fragmented systems, data silos, and a lot of manual data entry – not exactly a recipe for efficiency.",
      `${b} In contrast, ${COMPANY} is like the social butterfly of CRMs. It integrates seamlessly with a wide range of business tools, ensuring your data flows smoothly across systems. No more data silos, just streamlined efficiency and better decision-making.`,
    ],
  },
];

export const WIDE_3: Section = {
  h: "xl:h-[423px]",
  artCls: "xl:absolute xl:top-[11px] xl:left-[541px] xl:mt-0 xl:w-[512px]",
  title: "Your Chance For Change",
  art: "ff-5-art",
  artSide: "right",
  paras: [
    "Some CRMs provide limited customer support, offering basic assistance but lacking in-depth, personalized service.",
    "Drawbacks: When you're facing a technical hiccup or need a bit of guidance, limited support feels like being stranded in the middle of the ocean without a lifeboat. It's frustrating and can halt productivity in its tracks.",
    `${b} But with ${COMPANY}, you're not just buying a product; you're getting a partner. Our team offers robust support, ensuring your journey is smooth sailing. It's like having a dedicated guide in uncharted waters.`,
  ],
};

export const PAIR_3: Section[] = [
  {
    h: "xl:h-[713px]",
    artCls: "xl:absolute xl:top-[300px] xl:left-[11px] xl:mt-0 xl:w-[500px]",
    title: "Expand The Experience",
    art: "ff-6a-art",
    paras: [
      "Most CRM's have complicated user interfaces, claiming comprehensive functionality at the expense of user-friendliness.",
      'Drawbacks:  A complicated interface is like a maze. It confuses users, slows down processes, and let\'s face it, nobody has time for a CRM that needs a manual the size of "War and Peace."',
      `${b} On the flip side, ${COMPANY} is designed with user experience in mind. It's intuitive, easy to navigate, and doesn't require a PhD to operate. It's like having a friendly guide in the complex world of CRM.`,
    ],
  },
  {
    h: "xl:h-[713px]",
    artCls: "xl:absolute xl:top-[300px] xl:left-[12px] xl:mt-0 xl:w-[500px]",
    title: "Complete Mobile Accessibility",
    art: "ff-6b-art",
    paras: [
      "Most CRM's lack mobile accessibility, focusing primarily on desktop use.",
      "Drawbacks: In today's world, that's like having a car that can't use highways. It limits accessibility, hampers remote work, and in a fast-paced business environment, that's a big no-no.",
      `${b} ${COMPANY}, however, is like having a top-of-the-line sports car with access to all roads. Its mobile app ensures Jonathan and his team stay connected and productive, no matter where they are.`,
    ],
  },
];

export const WIDE_4: Section = {
  h: "xl:h-[369px]",
  artCls: "xl:absolute xl:top-[11px] xl:left-[11px] xl:mt-0 xl:w-[530px]",
  title: "Specifically Built For You",
  art: "ff-7-art",
  artSide: "left",
  paras: [
    "Generic, one-size-fits-all CRM solutions claim to meet the needs of any business, regardless of size or industry.",
    "Drawbacks: The issue here is simple: no two businesses are the same. A one-size-fits-all solution is like wearing your dad's suit to a job interview – it just doesn't fit right. It fails to address the unique needs and processes of your specific company, leading to inefficiencies and frustration.",
    `${b} It's like a custom-tailored suit, made to fit your business perfectly. The ability to customize and adapt the CRM to your specific needs means no more compromises, just pure, streamlined efficiency.`,
  ],
};
