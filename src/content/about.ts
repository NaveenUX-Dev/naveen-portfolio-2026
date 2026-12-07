import type { ToolMark } from "@/features/profile/tool-marks"

/**
 * About page copy (2026-12-05), following the layout of Naveen's reference
 * design. Facts come from profile.ts and the case studies; the stats row uses
 * verified numbers only (Naveen chose this over the reference's "20+ projects"
 * and "∞ curiosity"). The tools list reflects tools named in profile.ts, the
 * Dopamint stack and the former home tool strip.
 */
export const about = {
  headline: { lead: "I map the system before I draw the", accent: "screens." },
  intro:
    "4+ years designing enterprise SaaS, AI and mobile products. I led Shenll HRMS end to end, now running at 100+ companies, and I build what I design in code, so engineering gets working UI.",

  portrait: {
    src: "/images/naveen-portrait.webp",
    width: 900,
    height: 1200,
    alt: "Naveen Kumar sitting in a café, smiling, with one hand resting against the side of the head.",
  },

  story: [
    "I started at Shenll in 2022 as a UI/UX designer on HR, CRM and internal tools. Every screen looked simple; the hard part sat between them, where a leave request waits on a manager or payroll waits on attendance.",
    "Since 2023 I've led design on Shenll HRMS end to end: research with HR users, a state-based employee lifecycle and one design system across seven modules. It's in production at 100+ companies, and I guide a team of 5 on design and frontend.",
    "Beyond HRMS, I was the sole designer on MG Living's staff app for senior-living communities, live on iOS and Android, and took Megathil from concept to MVP across four products.",
    "I also build. Engineering gets live prototypes and frontend UI from me, made with Figma Make and Claude Code. For Dopamint I designed and built the frontend, where the hard part was making an AI's crypto actions reviewable before anything moves.",
  ],

  disciplines: [
    {
      icon: "layers",
      title: "Product design",
      detail: "Intuitive, scalable experiences for complex workflows.",
    },
    {
      icon: "brain",
      title: "AI product design",
      detail: "How AI features behave: what they understood, what they verified, what they ask you to approve.",
    },
    {
      icon: "code",
      title: "Design engineering",
      detail: "Bridging design and development with working UI.",
    },
    {
      icon: "box",
      title: "AI application development",
      detail: "Turning ideas into working AI-powered MVPs.",
    },
  ],

  tools: [
    {
      name: "Design",
      items: [
        { name: "Figma", mark: "figma" },
        { name: "Figma Make", mark: "figma" },
      ],
    },
    {
      name: "AI and LLMs",
      items: [
        { name: "Claude", mark: "claude" },
        { name: "Claude Code", mark: "claude" },
        { name: "ChatGPT", mark: "openai" },
        { name: "Codex", mark: "openai" },
        { name: "OpenRouter", mark: "openrouter" },
        { name: "Antigravity" },
      ],
    },
    {
      name: "Build",
      items: [
        { name: "React", mark: "react" },
        { name: "Next.js", mark: "nextjs" },
        { name: "TypeScript", mark: "typescript" },
        { name: "Tailwind CSS", mark: "tailwind" },
        { name: "Supabase", mark: "supabase" },
        { name: "Python", mark: "python" },
        { name: "Vercel", mark: "vercel" },
      ],
    },
  ] satisfies { name: string; items: { name: string; mark?: ToolMark }[] }[],

  llm: {
    title: "How I work with LLMs",
    paragraphs: [
      "I access models through OpenRouter, which puts many LLMs behind one API. Before choosing a model for a feature, I run the same prompts across several of them and compare the answers, so the choice comes from evidence rather than habit.",
      "Dopamint's conversational assistant runs on OpenRouter.",
    ],
    evidence: { label: "See it in Dopamint", href: "/work/dopamint" },
  },

  journey: {
    heading: { lead: "From design to", accent: "intelligent", tail: "products." },
    intro:
      "A journey of continuous learning, building and exploring what design and technology can do together.",
  },

  philosophy: {
    heading: { lead: "Design. Think.", accent: "Build." },
    text: "I believe in thoughtful design, in what AI makes possible, and in building real solutions. My approach is simple: understand deeply, design intentionally, and build responsibly.",
  },
} as const
