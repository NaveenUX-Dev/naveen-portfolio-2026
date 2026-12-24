import type { ToolMark } from "@/features/profile/tool-marks"

/**
 * Copy for the About section on Home, told as one short story. Source: the
 * "About Me" text Naveen wrote on 2026-12-24, plus the roles and degree in
 * profile.ts. Add personal history only when Naveen supplies it.
 */
export const about = {
  opening: "I'm Naveen: curious by nature, an engineer by training, and a designer who builds.",
  story: [
    "I studied mechatronics, where machines, electronics and software all have to work together. I still look at products that way. I want to understand how a thing works, why people use it, and how it could make their day easier.",
    "In 2022 I joined Shenll Technology as a UI/UX designer, working on web and mobile screens for HR, CRM and internal business tools. A year later I became a product designer. Today I lead the design of Shenll HRMS, from research to developer handoff, and guide a team of five on design and frontend.",
    "I start with the problem: what the business needs, who will use the product and where they get stuck. Then I shape the structure, design the screens and work with the developers until it ships. I don't see design and development as separate worlds, so I build in React too. It lets me try ideas faster and judge what is feasible.",
    "Lately I've been exploring AI agents, RAG and how people and AI can work together, and I want to use them where they help people. There's always another problem to solve and another technology to understand. I'm just getting started.",
  ],

  portrait: {
    src: "/images/naveen-portrait.webp",
    width: 900,
    height: 1200,
    alt: "Naveen Kumar sitting in a café, smiling, with one hand resting against the side of the head.",
  },

  toolsTitle: "Tools and technologies I use",
  tools: [
    { name: "Figma", mark: "figma" },
    { name: "FigJam", mark: "figma" },
    { name: "Jira", mark: "jira" },
    { name: "ClickUp", mark: "clickup" },
    { name: "JavaScript", mark: "javascript" },
    { name: "TypeScript", mark: "typescript" },
    { name: "React", mark: "react" },
    { name: "Next.js", mark: "nextjs" },
    { name: "Three.js", mark: "threejs" },
    { name: "Claude Code", mark: "claude" },
    { name: "ChatGPT", mark: "openai" },
    { name: "Antigravity", icon: "orbit" },
    { name: "RAG", icon: "rag" },
    { name: "LLMs", icon: "llm" },
  ] satisfies ({ name: string; mark: ToolMark } | { name: string; icon: "orbit" | "rag" | "llm" })[],
} as const
