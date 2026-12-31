import type { StoryCaseStudy } from "@/types/story-case-study"

/**
 * LeadLens: Naveen's first AI agent project, a prototype sales research tool.
 *
 * Source: the project code and prompt files (ai-lead-tool, 2026), read
 * 2026-12-31, and Naveen's own description of what it is for.
 *
 * Evidence rules:
 * - Three agent roles were written as prompts. The shipped code makes one AI
 *   call with all the tasks, so the page never calls it a running multi-agent
 *   system.
 * - Products are typed into a form (not uploaded) and one website is analysed
 *   at a time. A company list is a next step, not a feature.
 * - The score is an AI estimate. It was never compared with real sales.
 * - Screens are the real interface. "Northfield Packaging" and its results are
 *   made up and written by hand, not AI output. Real companies from the saved
 *   history are never named.
 *
 * Diagrams (UX process, journey, product flow, agent design, UX risks,
 * information architecture) are drawn in FigJam: "LeadLens · UX Process &
 * Flow" (key rQZUChbMnTWDPmM7pfVTnK). The four UX risks come from the UX audit
 * note in the project folder.
 */
export const leadlensCaseStudy: StoryCaseStudy = {
  slug: "leadlens",
  eyebrow: "LeadLens",
  title: "Know what to pitch before you write the first email",
  subtitle:
    "My first AI agent project: a prototype that reads a company\u2019s website and drafts a sales plan around our own products.",
  intro: [
    "You save your products once. Then you enter a company\u2019s website, and LeadLens suggests which product fits, how strong the lead looks, and what to say first.",
  ],
  cover: {
    src: "/images/projects/leadlens-dashboard.webp",
    alt: "LeadLens dashboard for a made-up company, Northfield Packaging. Left: company facts and business model. Centre: a score of 68, marked Good, with a Medium Uncertainty tag. Right: a high fit level with key assumptions, and a drafted LinkedIn message.",
    label: "Real interface \u00b7 made-up company",
  },

  factsHeading: "In short",
  facts: [
    {
      label: "Problem",
      value: "A good first message takes research, and that research starts again with every company.",
    },
    {
      label: "My role",
      value: "Product idea, UX, prompts and build, working with AI coding tools.",
    },
    {
      label: "Key decision",
      value: "Save our products first, so every company is read with them in mind.",
    },
    {
      label: "Built with",
      value: "React, FastAPI, Supabase, and language models through OpenRouter.",
    },
    {
      label: "Proof",
      value: "A working prototype, shown here with a made-up company.",
    },
    {
      label: "Status",
      value: "Prototype. The hosted version isn\u2019t reliable yet, and the score hasn\u2019t been tested on real sales.",
    },
  ],

  keyDecisions: {
    heading: "Three decisions that shaped it",
    items: [
      { text: "Our products come first, then the company.", target: "products-first" },
      { text: "Company, score and message sit side by side.", target: "one-screen" },
      { text: "The AI has to separate what it saw from what it guessed.", target: "seen-or-guessed" },
    ],
  },

  groups: [
    {
      id: "problem",
      index: "01",
      label: "The problem",
      sections: [
        {
          id: "research-before-message",
          label: "The problem",
          heading: "The research takes longer than the email.",
          blocks: [
            {
              type: "prose",
              paragraphs: [
                "Before writing to a company, you need to know what it does, whether you have something it needs, and how to open the conversation. That means reading its website, checking its social pages, and then matching it all to your own products.",
                "I wanted one place that does the first pass and hands you a plan you can question.",
              ],
            },
          ],
        },
      ],
    },
    {
      id: "ux-process",
      index: "02",
      label: "UX process",
      sections: [
        {
          id: "idea-to-next-version",
          label: "UX process",
          heading: "From idea to prototype, then back to the start.",
          blocks: [
            {
              type: "prose",
              paragraphs: [
                "I started from my own view of the problem, not from user interviews. So I treated the prototype as a way to test the idea, and what broke now shapes the next version.",
              ],
            },
            {
              type: "figure",
              src: "/images/projects/leadlens-ux-process.webp",
              width: 1600,
              height: 924,
              alt: "UX process for LeadLens in five stages. Understand: sales research starts again for every company, a general AI chat doesn't know our products, and the work is built on my own assumptions with no user interviews yet. Define: one company website in; a score, a pitch and message drafts out; keep what was seen apart from what was guessed. Design: three agent roles, three columns, four UX risks. Build: a saved product list, one AI request that covers all three roles, a working prototype in React and FastAPI. Check: one company scored anywhere from 5 to 72, missing data looked certain, next is to fix the scoring and test with real users. A dashed arrow goes from Check back to Define.",
              label: "Drawn in FigJam",
              caption: "Each column is one stage. The dashed line shows what I learned going back into the next version.",
              annotations: [],
            },
          ],
        },
      ],
    },
    {
      id: "products",
      index: "03",
      label: "Products first",
      sections: [
        {
          id: "products-first",
          label: "Decision: products first",
          heading: "It learns what we sell before it looks at anyone.",
          variant: "decision",
          blocks: [
            {
              type: "prose",
              paragraphs: [
                "A general AI chat can describe a company, but it doesn\u2019t know what you sell. In LeadLens, each product is saved with a name, a tagline and a description. Every analysis after that includes the active ones.",
                "The AI is told to match against those products only, and to leave out anything below a 50% match.",
              ],
            },
            {
              type: "figure",
              src: "/images/projects/leadlens-products.webp",
              width: 1640,
              height: 976,
              alt: "LeadLens product settings. A note explains that active products are added to the AI analysis. Below are six product cards, including Shenll HRMS, Shenll Attendance and Shenll Performance, each marked Active with Deactivate, Edit and Delete buttons.",
              label: "Real interface",
              caption: "Turning a product off removes it from the next analysis.",
              annotations: [],
            },
          ],
        },
      ],
    },
    {
      id: "flow",
      index: "04",
      label: "How it works",
      sections: [
        {
          id: "website-to-plan",
          label: "How it works",
          heading: "One website in, one sales plan out.",
          blocks: [
            {
              type: "figure",
              src: "/images/projects/leadlens-product-flow.webp",
              width: 1600,
              height: 972,
              alt: "Product flow of LeadLens in four rows. Save our products: sign in as admin; add name, tagline and description; saved to the product list; if active it is used in every analysis, if not it is left out. Read the company: enter a website; read the home page and up to three more; if no text is found, say why and what to try; otherwise add our active products and send one AI request. Check the answer: the AI answers; small format errors are fixed; if the answer isn't usable, try the next AI model; otherwise show the dashboard. Use the plan: read the company facts, question the score, decide if it is worth contacting or skip it, pick a matching product, edit and copy the draft, and send it yourself.",
              label: "Drawn in FigJam",
              caption: "Yellow starts a step, purple is a decision, green is the result. It takes one company at a time, and social pages are found only as links on the website.",
              annotations: [],
            },
          ],
        },
        {
          id: "three-roles",
          label: "Agent design",
          heading: "I designed three agents. The prototype runs as one.",
          blocks: [
            {
              type: "prose",
              paragraphs: [
                "I first wrote three separate roles. The first studies the company, and the other two build on its findings.",
              ],
            },
            {
              type: "table",
              caption: "The three roles I wrote",
              columns: ["Role", "What it works out"],
              rows: [
                ["Company research", "What the company does, how it earns, how good its website is, and what seems to be missing."],
                ["Lead scoring", "How strong the lead looks, which product fits, and when not to pitch at all."],
                ["Sales strategy", "How to approach them, likely objections, and drafts for LinkedIn, email and a first call."],
              ],
            },
            {
              type: "prose",
              paragraphs: [
                "In the working version, those jobs are combined into one long AI request. It\u2019s simpler to run, but one weak answer affects everything, and no step checks another. So I call this an agent prototype, not a finished multi-agent system.",
              ],
            },
            {
              type: "figure",
              src: "/images/projects/leadlens-agent-design.webp",
              width: 1600,
              height: 860,
              alt: "Two diagrams. What I designed: the company website and our products go to a company research agent, which passes its findings to a lead scoring agent and a sales strategy agent, and both feed the sales plan. What the prototype runs: the company website and our products go into one request with all three roles inside, then a format check, then the dashboard. A note says this is simpler to run, but no role checks another, and splitting them is the next step.",
              label: "Drawn in FigJam",
              caption: "The design I wrote, and what the prototype runs today.",
              annotations: [],
            },
          ],
        },
      ],
    },
    {
      id: "dashboard",
      index: "05",
      label: "The dashboard",
      sections: [
        {
          id: "one-screen",
          label: "Decision: one screen",
          heading: "Who they are, how they fit, what to say.",
          variant: "decision",
          blocks: [
            {
              type: "prose",
              paragraphs: [
                "The answer covers a lot, so the layout follows the order you\u2019d ask the questions. The company is on the left, the score and matching products are in the centre, and the message is on the right.",
              ],
            },
            {
              type: "figure",
              src: "/images/projects/leadlens-outreach.webp",
              width: 1640,
              height: 1660,
              alt: "LeadLens dashboard, centre and right columns. Centre: workforce complexity, systems the company may need, a custom software idea, and a Shenll Attendance match of 84% with an entry angle. Right: a drafted LinkedIn message and email, each with a copy button. The email shows empty Hook and Context lines.",
              label: "Real interface \u00b7 made-up company",
              caption:
                "Matching products next to the drafts. I wrote this sample text by hand. The empty lines in the email are a real bug, covered below.",
              annotations: [],
            },
          ],
        },
        {
          id: "ux-risks",
          label: "UX risks",
          heading: "Four risks I designed for.",
          blocks: [
            {
              type: "prose",
              paragraphs: [
                "I listed where people could get stuck and gave each risk a design answer. Only one is fully in place so far.",
              ],
            },
            {
              type: "figure",
              src: "/images/projects/leadlens-ux-risks.webp",
              width: 1600,
              height: 664,
              alt: "Four UX risks, the design answer for each, and what the prototype does today. Too many insights at once: show the main points first; partly done, sales approaches stay closed until you open them. No clear place to look first: give the centre column the most space; done, the score sits in the centre. The AI may be wrong: show how sure it is next to the score; partly done, the tag is there but missing data says Low. People read but don't act: keep the next action in view; partly done, drafts have copy buttons but there is no fixed action panel.",
              label: "Drawn in FigJam",
              caption: "Green is done. Pale yellow still needs work.",
              annotations: [],
            },
          ],
        },
      ],
    },
    {
      id: "trust",
      index: "06",
      label: "Trust",
      sections: [
        {
          id: "seen-or-guessed",
          label: "Decision: seen or guessed",
          heading: "A guess should look like a guess.",
          variant: "decision",
          blocks: [
            {
              type: "prose",
              paragraphs: [
                "A website rarely says how many people work there or how payroll is done. The AI will still offer an answer. So the prompts ask it to list what it observed apart from what it inferred.",
                "On the dashboard, the company card lists only what was observed. The assumptions behind the fit have their own list, and the score carries an uncertainty tag.",
              ],
            },
            {
              type: "callout",
              label: "What the score means",
              text: "It\u2019s the AI\u2019s opinion of how well a company fits. It isn\u2019t the chance of winning the sale, because I haven\u2019t compared it with real results.",
            },
          ],
        },
      ],
    },
    {
      id: "what-broke",
      index: "07",
      label: "What broke",
      sections: [
        {
          id: "what-broke-section",
          label: "What broke",
          heading: "The screen looked sure. The data wasn\u2019t.",
          blocks: [
            {
              type: "prose",
              paragraphs: [
                "I went back through the saved results and the code. These are the problems that matter most.",
              ],
            },
            {
              type: "table",
              caption: "Problems in the prototype and how I would fix them",
              columns: ["What happens", "What I would change"],
              rows: [
                [
                  "The same company scored anywhere from 5 to 72 over two days, while I was still changing the prompt.",
                  "Fixed scoring rules, with the reason shown for each point.",
                ],
                [
                  "When the AI gives no uncertainty level, the tag says \u201cLow\u201d. Missing data looks like confidence.",
                  "Say \u201cUnknown\u201d and leave the gap visible.",
                ],
                [
                  "The check for broken answers looks for code words such as \u201cimport\u201d and \u201cclass\u201d. Normal business text uses them too, so it would reject 14 of 16 saved results.",
                  "Check the structure of the answer, not single words.",
                ],
                [
                  "The two readiness bars always show 0, and email drafts lose their subject line.",
                  "One shared format for the AI\u2019s answer and the screen, with a test for each card.",
                ],
              ],
            },
          ],
        },
      ],
    },
    {
      id: "next",
      index: "08",
      label: "What\u2019s next",
      sections: [
        {
          id: "next-version",
          label: "What\u2019s next",
          heading: "What the next version needs.",
          blocks: [
            {
              type: "list",
              items: [
                "Run the three roles as separate steps, so each one can be checked before the next begins.",
                "Accept a list of companies and rank them, instead of one website at a time.",
                "Suggest which role in the company to contact first, with the reason.",
                "Record which leads reply, then compare that with the score.",
              ],
            },
            { type: "subheading", text: "What I learned" },
            {
              type: "list",
              items: [
                "In an AI product, the prompt and the answer format are part of the design.",
                "Empty and uncertain states need as much care as the perfect result.",
                "A number feels like a fact, so it has to show where it came from.",
              ],
            },
          ],
        },
      ],
    },
  ],

  process: {
    label: "See the maps behind it",
    description: "The salesperson\u2019s journey and the information architecture.",
    sections: [
      {
        id: "process-journey",
        label: "UX journey",
        heading: "The journey starts before the score and ends after the email.",
        blocks: [
          {
            type: "figure",
            src: "/images/projects/leadlens-journey-map.webp",
            width: 1600,
            height: 894,
            alt: "A salesperson's journey in six steps, each with what they need, what LeadLens does and what can go wrong. Find a company: takes one website address; a long list means one run each. Wait: shows a message on every card; the steps follow a timer, not real progress. Judge the fit: shows a score, uncertainty and assumptions; no uncertainty given shows as Low. Pick a product: shows products with a match of 50% or more; the match is the AI's opinion. Write the message: drafts LinkedIn, email and call notes to copy; the email loses its subject line. Follow up: nothing yet, planned for the next version; the score is never compared with replies. A note says needs are design assumptions, not research findings.",
            label: "Drawn in FigJam",
            caption: "The biggest gap is at the end: nothing happens after the message is sent.",
            annotations: [],
          },
        ],
      },
      {
        id: "process-information-architecture",
        label: "Information architecture",
        heading: "One start page leads to three places.",
        blocks: [
          {
            type: "figure",
            src: "/images/projects/leadlens-information-architecture.webp",
            width: 1600,
            height: 836,
            alt: "Information architecture of LeadLens. The start page, where you enter a website, leads to three places. Dashboard has Company (overview, business model, digital audit, gaps and risks), Score and fit (lead score, workforce, opportunities, product match, roadmap), Outreach (fit level, LinkedIn, email and call drafts, sales approaches, objections) and Website data (page text, headings, social links, AI answer). Products, for admins, has add, edit, turn on or off, and delete. Saved analyses has search, open, export and run again.",
            label: "Drawn in FigJam",
            caption: "The dashboard holds most of the content, so it gets four groups. Products and saved analyses stay separate.",
            annotations: [],
          },
        ],
      },
    ],
  },

  previousProject: {
    slug: "healthcare-referral",
    title: "Healthcare Referral Platform",
    line: "Routing a GP's referral to the right specialist, by name or in the open",
  },

  nextProject: {
    slug: "ai-agent-workflow",
    title: "Directing an AI agent to build and fix UI",
    line: "One real fix on this site, from bug report to live, with Claude Code",
  },

  published: "2026-12-31",
  metadata: {
    title: "LeadLens: AI sales research prototype case study",
    description:
      "How Naveen Kumar designed and built LeadLens, an AI prototype that reads a company website, matches it to saved products, and drafts a score and outreach plan.",
  },
}
