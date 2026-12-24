import type { ToolMark } from "@/features/profile/tool-marks"

/**
 * About page copy. Source: the "About Me" text Naveen wrote on 2026-12-24,
 * shortened for the page. Roles, education and certifications come from
 * profile.ts.
 *
 * Photos in /images/about/ are free under the Unsplash License
 * (https://unsplash.com/license); photographers are credited on the page.
 */
export const about = {
  headline: ["Designing digital experiences.", "Exploring what's possible.", "Building for what comes next."],
  intro:
    "I'm Naveen, a product designer with 4.6 years of experience. I enjoy understanding how things work, why people use them, and how technology can make everyday experiences better.",

  portrait: {
    src: "/images/naveen-portrait.webp",
    width: 900,
    height: 1200,
    alt: "Naveen Kumar sitting in a café, smiling, with one hand resting against the side of the head.",
  },

  work: {
    title: "I take products from the first question to the build",
    text: "That means understanding the business goal, doing the research, shaping the information architecture, designing the interactions, building the design system and working with developers on implementation.",
    items: [
      {
        label: "Enterprise platforms",
        project: "Shenll HRMS",
        href: "/work/shenll-hrms",
        image: "/images/projects/hrms-payroll.webp",
        alt: "Shenll HRMS payroll screen with totals above a table of employees. Sample data.",
      },
      {
        label: "Mobile experiences",
        project: "MG Living Solutions",
        href: "/work/mg-living-solutions",
        image: "/images/projects/mgliving-cover.webp",
        alt: "Three MG Living phone screens showing alert counts, a new alert and the event record. Sample data.",
      },
      {
        label: "Internal business tools",
        project: "Hospital Affirmative Assurance System",
        href: "/work/affirmative-assurance",
        image: "/images/projects/aas-plan-list.webp",
        alt: "List of audit plans in the Hospital Affirmative Assurance System. Sample data.",
      },
    ],
  },

  beyond: {
    title: "Beyond designing interfaces",
    paragraphs: [
      "My curiosity has taken me into frontend development, AI-powered applications and agents. I'm exploring how large language models, RAG and AI agents can change the way people interact with software.",
      "I also enjoy getting my hands dirty with implementation. Working in React with AI-assisted tools helps me try ideas faster, talk to engineers more clearly and judge what is feasible.",
    ],
    link: { label: "See how I designed and built Dopamint", href: "/work/dopamint" },
    image: {
      src: "/images/projects/dopamint-chat-swap.webp",
      width: 1640,
      height: 1283,
      alt: "Dopamint chat: a request to swap 100 USDC to ETH, answered with a confirmation card listing amounts, wallet, route and fees. Sample data.",
    },
  },

  approach: {
    title: "How I work",
    items: [
      { icon: "product", title: "Product thinking", detail: "Connecting user needs, business goals and what the technology can do." },
      { icon: "research", title: "UX research", detail: "Understanding people, finding friction and deciding from evidence." },
      { icon: "experience", title: "Experience design", detail: "Turning complex problems into clear journeys, interactions and screens." },
      { icon: "systems", title: "Design systems", detail: "Building consistent, accessible foundations that can grow." },
      { icon: "ai", title: "AI exploration", detail: "Experimenting with LLMs, RAG, agents and AI workflows." },
      { icon: "frontend", title: "Frontend development", detail: "Bringing designs closer to reality with React and AI-assisted coding." },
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

  outside: {
    title: "Outside the pixels",
    text: "My curiosity doesn't stop when I close Figma. I put most of it into one room.",
    studio: {
      label: "Walk around my 3D studio",
      href: "/studio/",
      src: "/studio/assets/room.webp",
      width: 1672,
      height: 941,
      alt: "Illustrated desk in a warm, plant-filled room: a telescope, headphones, science books and an Iron Man figure, with a green futuristic city outside the window.",
    },
    interests: [
      {
        id: "space",
        title: "Space and science fiction",
        detail: "Star Trek, Star Wars and Foundation, plus the real thing.",
        alt: "The Pillars of Creation, tall clouds of gas and dust photographed by the Hubble Space Telescope.",
      },
      {
        id: "robotics",
        title: "Robotics and engineering",
        detail: "Iron Man, the Avengers and Transformers included.",
        alt: "White industrial robot arm in a bright, circular room lined with shelves.",
      },
      {
        id: "nature",
        title: "The natural world",
        detail: "Ecosystems, biodiversity and a lot of BBC nature documentaries.",
        alt: "Two macaws, one red and one blue, perched on palm fronds in a misty forest.",
      },
      {
        id: "cinema",
        title: "Film and animation",
        detail: "Christopher Nolan, Disney, DreamWorks and Illumination.",
        alt: "Vintage projector throwing a beam of light through smoke.",
      },
      {
        id: "music",
        title: "Music",
        detail: "Hip-hop, pop and rock. Adele and Maroon 5 always get in.",
        alt: "Vinyl record spinning on a turntable, seen from above.",
      },
    ],
    solarpunk: {
      id: "solarpunk",
      title: "Solarpunk",
      detail:
        "One idea I find particularly inspiring: a future where technology, nature and communities live well together. It reminds me that the future depends on how thoughtfully we use technology.",
      alt: "Bosco Verticale in Milan, two residential towers with trees and shrubs growing on every balcony.",
    },
    credits: [
      { name: "NASA Hubble Space Telescope", href: "https://unsplash.com/photos/F2Nw-52w9Ek" },
      { name: "Zhenyu Luo", href: "https://unsplash.com/photos/kE0JmtbvXxM" },
      { name: "Andrea Huls Pareja", href: "https://unsplash.com/photos/pt6G97Gvtgg" },
      { name: "Jeremy Yap", href: "https://unsplash.com/photos/J39X2xX_8CQ" },
      { name: "Andrea Cipriani", href: "https://unsplash.com/photos/GTIutdltrkA" },
      { name: "Mattia Spotti", href: "https://unsplash.com/photos/KOFkcNvkza4" },
    ],
  },

  next: {
    title: "What I'm exploring next",
    lead: "I want to get better at building complete products as well as designing their interfaces.",
    text: "Right now that means agentic AI, human-AI collaboration, AI-assisted development and new ways of interacting with software. I want these to be useful to people, and to make technology feel more human. I'm just getting started.",
  },
} as const
