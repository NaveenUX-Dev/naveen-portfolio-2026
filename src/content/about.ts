import type { ToolMark } from "@/features/profile/tool-marks"

/**
 * About page copy (2026-12-05), following the layout of Naveen's reference
 * design. Facts come from profile.ts and the case studies; the stats row uses
 * verified numbers only (Naveen chose this over the reference's "20+ projects"
 * and "∞ curiosity"). The tools list reflects tools named in profile.ts, the
 * Dopamint stack and the former home tool strip.
 */
export const about = {
  headline: { lead: "I design and build products for what’s", accent: "next." },
  intro:
    "A Product Designer and AI product builder, driven by curiosity, systems thinking and the belief that great technology should feel effortless.",

  portrait: {
    src: "/images/naveen-portrait.webp",
    width: 900,
    height: 1200,
    alt: "Naveen Kumar sitting in a café, smiling, with one hand resting against the side of the head.",
  },

  story: [
    "I'm a Product Designer and AI product builder, interested in where design, technology and intelligent systems meet.",
    "Over the past 4+ years I've worked on complex digital products, from enterprise SaaS platforms like Shenll HRMS to AI-powered applications and mobile apps, turning ideas into experiences people can actually understand.",
    "I enjoy understanding the problem, exploring the possibilities, and working with founders, product managers and engineers to build what makes a real difference.",
    "Lately I've been going deeper into AI: LLM integrations, agentic workflows and human-AI collaboration, aiming for products that are not just intelligent but useful, trustworthy and human.",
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
