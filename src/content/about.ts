import type { ToolMark } from "@/features/profile/tool-marks"

/**
 * Copy for the About section on Home. Source: the "About Me" text Naveen wrote on 2026-12-24,
 * shortened to fit. The headline and role summaries restate facts from
 * profile.ts, which also holds the dates, education and certifications.
 */
export const about = {
  headline: "I studied mechatronics. Now I design the software people work with.",
  intro:
    "I enjoy understanding how things work, why people use them, and how technology can make everyday experiences better.",

  portrait: {
    src: "/images/naveen-portrait.webp",
    width: 900,
    height: 1200,
    alt: "Naveen Kumar sitting in a café, smiling, with one hand resting against the side of the head.",
  },

  /** One line per role in profile.employer.roles, in the same order. */
  roleSummaries: [
    "I lead the design of Shenll HRMS from research to developer handoff, and guide a team of 5 on design and frontend.",
    "I designed web and mobile screens for HR, CRM and internal business tools.",
  ],

  approach: {
    title: "How I work",
    paragraphs: [
      "I take products from the first question to the build. That means understanding the business goal, doing the research, shaping the structure, designing the screens and working with developers until it ships.",
      "I don't see design and development as separate worlds. Working in React with AI-assisted tools helps me try ideas faster, talk to engineers more clearly and judge what is feasible.",
    ],
    skills: [
      { title: "Product thinking", detail: "Connecting user needs, business goals and technology." },
      { title: "UX research", detail: "Finding friction and deciding from evidence." },
      { title: "Experience design", detail: "Turning complex problems into clear journeys." },
      { title: "Design systems", detail: "Consistent, accessible foundations that can grow." },
      { title: "AI exploration", detail: "Trying out LLMs, RAG and AI agents." },
      { title: "Frontend development", detail: "Bringing designs to life in React." },
    ],
    toolsTitle: "Tools I use every day",
    tools: [
      { name: "Figma", mark: "figma" },
      { name: "FigJam", mark: "figma" },
      { name: "Jira", mark: "jira" },
      { name: "ClickUp", mark: "clickup" },
      { name: "React", mark: "react" },
      { name: "Claude Code", mark: "claude" },
      { name: "ChatGPT", mark: "openai" },
      { name: "Antigravity" },
    ] satisfies { name: string; mark?: ToolMark }[],
  },

  next: {
    title: "What I'm exploring next",
    text: "I want to get better at building complete products as well as designing their interfaces. Right now that means agentic AI, human-AI collaboration and AI-assisted development, used where they help people. I'm just getting started.",
  },
} as const
