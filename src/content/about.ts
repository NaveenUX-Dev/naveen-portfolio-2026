import type { ToolMark } from "@/features/profile/tool-marks"

/**
 * About page copy. Source: the "About Me" text Naveen wrote on 2026-12-24,
 * shortened for the page. The headline and role summaries restate facts from
 * profile.ts, which also holds the dates, education and certifications.
 */
export const about = {
  headline: "I studied mechatronics. Now I design the software people work with.",
  intro:
    "I'm Naveen, a product designer with 4.6 years of experience. I enjoy understanding how things work, why people use them, and how technology can make everyday experiences better.",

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
    link: { label: "See how I designed and built Dopamint", href: "/work/dopamint" },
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

  outside: {
    title: "Outside the pixels",
    text: "My curiosity doesn't stop when I close Figma. This is the studio I imagine working in. Pick something in it.",
    studio: {
      label: "Walk around it in 3D",
      href: "/studio/",
      src: "/studio/assets/room.webp",
      width: 1672,
      height: 941,
      alt: "Illustrated desk in a warm, plant-filled room, with a green futuristic city outside the window.",
    },
    /** x, y and radius are in pixels of the 1672 x 941 picture. */
    objects: [
      {
        name: "Iron Man",
        x: 445,
        y: 440,
        radius: 130,
        detail:
          "Marvel has always been a favourite, especially Iron Man and the Avengers. I love technology, engineering and imagination coming together to make something extraordinary.",
      },
      {
        name: "Green city",
        x: 930,
        y: 230,
        radius: 290,
        detail:
          "This is solarpunk, a future where technology, nature and communities live well together. It reminds me that the future depends on how thoughtfully we use technology.",
      },
      {
        name: "Telescope",
        x: 1450,
        y: 450,
        radius: 150,
        detail: "I'm fascinated by science and space exploration, along with robotics and artificial intelligence.",
      },
      {
        name: "Starship",
        x: 1078,
        y: 575,
        radius: 110,
        detail:
          "Star Trek, Star Wars, Foundation and Transformers. I also love how Christopher Nolan explores time, science and human possibility.",
      },
      {
        name: "Dragon",
        x: 255,
        y: 450,
        radius: 140,
        detail:
          "Animation has a special place in my heart. Disney, DreamWorks and Illumination films show how powerful storytelling and world-building can be.",
      },
      {
        name: "Headphones",
        x: 500,
        y: 740,
        radius: 150,
        detail:
          "Music is a constant. I move between hip-hop, pop and rock, and Adele and Maroon 5 always find their way into the playlist.",
      },
      {
        name: "Wildlife photo",
        x: 1583,
        y: 513,
        radius: 80,
        detail:
          "I find ecosystems and biodiversity fascinating, and I watch a lot of BBC nature documentaries.",
      },
    ],
  },

  next: {
    title: "What I'm exploring next",
    text: "I want to get better at building complete products as well as designing their interfaces. Right now that means agentic AI, human-AI collaboration and AI-assisted development, used where they help people. I'm just getting started.",
  },
} as const
