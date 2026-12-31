import type { ToolMark } from "@/features/profile/tool-marks"

/**
 * Copy for the About section on Home, told as one short story. Source: the
 * story Naveen wrote on 2026-12-31, used word for word, plus the roles and degree in
 * profile.ts. Add personal history only when Naveen supplies it.
 */
export const about = {
  opening: "I'm Naveen: curious by nature, an engineer by training, and a designer who builds.",
  story: [
    "I've been interested in designing and building things for as long as I can remember. My creative journey started with 3D art and machine design, where I developed an interest in understanding form, structure and how things work. That curiosity eventually led me from designing physical objects to designing digital experiences.",
    "With a background in Mechatronics Engineering, I naturally became interested in the intersection of mechanical systems, electronics and software. In 2022, I joined Shenll Technology as a UI/UX Designer, working across web and mobile products, including HR, CRM and internal business platforms. A year later, I transitioned into Product Design, taking on broader responsibilities in product thinking, problem-solving and experience design.",
    "Today, I lead the design of Shenll HRMS, working across the product lifecycle, from understanding business requirements and user needs to research, information architecture, interaction design and developer handoff. I also guide a team of five across design and frontend development.",
    "My approach brings together human-centred design, product thinking and technical understanding. I enjoy understanding complex problems, simplifying workflows and creating intuitive experiences. I also work with React and frontend technologies, allowing me to explore ideas beyond static designs and understand how products come together in implementation.",
    "Looking ahead, I'm particularly interested in building AI-powered software products, agentic systems and intelligent workflows. I'm exploring how AI agents, RAG and layered architectures can create more capable and useful experiences. Beyond software, I'm equally curious about Physical AI, robotics and Human-Machine Interfaces (HMI), especially how we design intuitive interactions between people and intelligent devices, including automotive interfaces.",
    "For me, design has never been limited to screens or a particular medium. It's about curiosity, understanding how things work, connecting ideas across disciplines and finding better ways to solve problems. I'm always exploring new technologies, experimenting with ideas and learning how to turn them into meaningful products.",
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
