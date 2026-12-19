/**
 * Verified professional facts. Source: Naveen's resume, the Google Doc linked
 * from the site navigation ("Naveen Kumar Product Designer .docx", read
 * 2026-10-08), plus the case studies in this folder.
 *
 * Deliberately NOT published, pending Naveen's confirmation (see
 * docs/deployment.md → Missing facts): phone number,
 * availability, notice period and work-arrangement preferences, and the
 * resume's "AI-powered employee experiences" for HRMS, which the HRMS case
 * study presents only as a proposal.
 */
export const profile = {
  name: "Naveen Kumar",
  role: "AI Product Designer & Design Engineer",
  location: { city: "Chennai", country: "India", countryCode: "IN" },

  summary: [
    "I'm an AI Product Designer & Design Engineer with 4+ years of experience designing and building enterprise SaaS, conversational AI interfaces, and B2B platforms.",
    "My work combines product strategy, UX research, UX architecture, interaction design, LLM API integration, RAG-based knowledge assistants, design systems, and React/Next.js frontend implementation.",
  ],

  /** Shown as capability tags and as structured-data `knowsAbout`. */
  skills: [
    "Product strategy & UX research",
    "UX architecture & interaction design",
    "AI-powered product experiences",
    "Conversational AI interfaces",
    "LLM API integration",
    "RAG-based knowledge assistants",
    "React & Next.js frontend",
    "Design systems & reusable components",
    "AI-assisted product development",
  ],

  employer: {
    name: "Shenll Technology Solutions (P) Ltd",
    roles: [
      {
        title: "Product Designer",
        start: "2023-06",
        end: null,
        dates: "Jun 2023 – Present",
        points: [
          "Lead end-to-end product design for Shenll HRMS, working with founders, product managers and engineers from discovery through developer handoff.",
          "Guide a team of 5 on design and frontend.",
          "Design role-based experiences for HR teams, managers and employees across attendance, payroll, leave, recruitment, performance and employee self-service.",
          "Build reusable design systems, interaction patterns and documentation used across multiple enterprise products.",
          "Validate decisions through UX research, usability testing, journey mapping and heuristic evaluation.",
          "Work closely with frontend engineers on responsive, production-ready, accessible implementation.",
        ],
      },
      {
        title: "UI/UX Designer",
        start: "2022-06",
        end: "2023-06",
        dates: "Jun 2022 – Jun 2023",
        points: [
          "Designed responsive web and mobile experiences for enterprise SaaS products, including HR, CRM and internal business applications.",
          "Ran user interviews, usability testing and workflow analysis to find usability gaps in key journeys.",
          "Produced wireframes, interactive prototypes and production-ready UI aligned with business goals and technical constraints.",
        ],
      },
    ],
  },

  /**
   * Two separate capabilities, kept apart on purpose: designing how an AI
   * product behaves, and using AI tools in my own workflow.
   */
  ai: {
    productDesign:
      "I design how AI features behave for the people using them: what the assistant understood, what the system verified, and what the user is being asked to approve. Dopamint's swap review and deposit recovery are the clearest example.",
    tooling:
      "Separately, I use AI tools in my own design and prototyping workflow, including Claude Code, Antigravity, ChatGPT and Figma AI, and I build AI-powered MVPs with Claude Code, OpenRouter, Supabase and Python.",
  },

  /** Each specialism points at the case-study section that evidences it. */
  specialisms: [
    {
      name: "AI & RAG product experiences",
      detail:
        "Conversational AI interfaces, RAG-based knowledge assistants, and database-driven report assistants with clear trust boundaries.",
      evidence: { label: "Shenll HRMS", href: "/work/shenll-hrms#ai-experiences" },
    },
    {
      name: "Design systems & React UI",
      detail:
        "Reusable Figma and React/Next.js component patterns that encode product states and reduce repeated design-development decisions.",
      evidence: { label: "Shenll HRMS", href: "/work/shenll-hrms#consistency" },
    },
    {
      name: "AI interaction & consent",
      detail:
        "Separating what an AI suggests from what the user authorises, and designing recovery when a task cannot continue.",
      evidence: { label: "Dopamint", href: "/work/dopamint#answers-actions" },
    },
    {
      name: "Multi-surface UX architecture",
      detail:
        "One product language across mobile, web, admin panels, and search workflows, delivered from concept to production.",
      evidence: { label: "Megathil", href: "/work/megathil#contribution" },
    },
  ],

  faq: [
    {
      question: "What kind of products do you design?",
      answer:
        "Enterprise SaaS, AI-powered products, conversational interfaces, and mobile apps. My flagship case study is Dopamint, alongside Shenll HRMS (including its AI knowledge and report assistants), Care Search, Megathil, and MG Living Solutions.",
      evidence: [
        { label: "Shenll HRMS", href: "/work/shenll-hrms" },
        { label: "Dopamint", href: "/work/dopamint" },
        { label: "Care Search", href: "/work/care-search" },
        { label: "Megathil", href: "/work/megathil" },
        { label: "MG Living Solutions", href: "/work/mg-living-solutions" },
      ],
    },
    {
      question: "Do you design AI features, or build them in code?",
      answer:
        "Both. I design conversational UX, trust boundaries, and state flows in Figma, and implement React/Next.js chat interfaces, LLM API integrations, and RAG pipelines (PDF extraction, chunking, embeddings, vector retrieval, and context injection).",
      evidence: [
        { label: "Shenll HRMS: AI experiences", href: "/work/shenll-hrms#ai-experiences" },
        { label: "Dopamint: separating answers from actions", href: "/work/dopamint#answers-actions" },
      ],
    },
    {
      question: "How do you work with engineering?",
      answer:
        "Through the build, not just at handoff: delivering live prototypes and React/Next.js UI modules, defining validation, permissions, loading and failure states, and partnering on API integration.",
      evidence: [
        { label: "Shenll HRMS: from static handoff to working prototypes", href: "/work/shenll-hrms#design-to-code" },
        { label: "Dopamint: connecting design to implementation", href: "/work/dopamint#implementation" },
        { label: "Directing an AI agent to build and fix UI", href: "/work/ai-agent-workflow" },
      ],
    },
  ],

  education: [
    {
      name: "B.Tech, Mechatronics",
      institution: "SRM Institute of Science and Technology",
    },
  ],

  certifications: [
    "Product Management: Building AI-Powered Products — IBM (2025)",
    "Foundations of User Experience (UX) Design — Google / Coursera",
    "Foundations of Project Management — Google / Coursera",
  ],


  /** Home "How I work". Drawn from the process in the HRMS case study. */
  process: [
    {
      title: "Understand the work",
      detail:
        "I start with the people doing the task: what triggers it, who does it, what it depends on and what goes wrong. For Shenll HRMS that meant interviews and prototype walkthroughs with HR users.",
    },
    {
      title: "Model the system, then the screens",
      detail:
        "Before any UI, I map states, owners and exceptions. The screens come out of that model, so every record shows its status, its owner and the next step.",
    },
    {
      title: "Review with users and engineering",
      detail:
        "I walk users and engineers through prototypes early, so confusion and feasibility questions surface while the design can still change.",
    },
    {
      title: "Deliver working UI",
      detail:
        "I hand off live prototypes and frontend UI modules built with Figma Make and Claude Code, which engineering refines and connects to the APIs.",
    },
  ],

  email: "snaveenkumar.design@gmail.com",
  resumeUrl: "/resume",
  profiles: [
    { label: "LinkedIn", url: "https://www.linkedin.com/in/naveen-productdesign/" },
    { label: "Dribbble", url: "https://dribbble.com/Naveenkumar-designs" },
    { label: "GitHub", url: "https://github.com/NaveenUX-Dev" },
  ],
} as const
