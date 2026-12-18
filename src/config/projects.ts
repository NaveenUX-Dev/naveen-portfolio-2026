import type { Project } from "@/types/project"

export const projects: Project[] = [
  {
    slug: "shenll-hrms",
    title: "Shenll HRMS",
    flagship: true,
    headline: "Building a customizable HR platform & AI knowledge experiences",
    description:
      "A modern HRMS platform simplifying employee management, payroll, attendance, leave, recruitment, performance, and AI-assisted knowledge & report workflows.",
    role: "Lead Product Designer & Frontend Developer",
    technologies: ["Figma", "React / Next.js", "LLM API", "RAG Pipeline"],
    proof: "In production, 100+ customers · −35% admin steps · +22% HR task completion",
    statement: "Designing complexity out of everyday HR operations",
    industries: ["SaaS", "HR Technology", "AI"],
    coverImage: "/images/projects/shenll-hrms-dashboard.webp",
    coverAlt:
      "Shenll HRMS on a laptop: the HR dashboard with workforce totals, candidate summary, a leave request status chart and upcoming holidays, beside the mobile view of leave balances and monthly working hours.",
    featured: true,
  },
  {
    slug: "dopamint",
    title: "Dopamint",
    headline: "Making AI-led crypto actions reviewable before anything moves",
    description:
      "Designing the transition from AI conversation to reviewed financial action, with clear wallet context and a recovery path when funds are insufficient.",
    role: "AI Product Designer & Design Engineer",
    technologies: ["Next.js", "React", "TypeScript", "Vercel AI SDK", "OpenRouter"],
    proof: "Designed and built the frontend · Product in development",
    statement: "From questions to informed action",
    industries: ["AI", "Fintech"],
    coverImage: "/images/projects/dopamint-cover.webp",
    coverAlt:
      "Dopamint chat: the user asks to swap 100 USDC to ETH and the reply is a swap confirmation card showing about 0.02865 ETH on Base, with wallet, route, fee and rate details and Cancel and Confirm swap buttons.",
    coverLabel: "Product UI · sample data",
    featured: true,
  },
  {
    slug: "care-search",
    title: "Care Search",
    headline: "Healthcare search that can find, answer and act",
    description:
      "One search box that moves from keyword results to sourced AI answers to an agent that books a doctor, and stops for consent before it acts.",
    role: "Product Designer & Prototype Engineer",
    technologies: ["Figma", "React", "Agentic UX", "Conversational Search"],
    proof: "Client project at Shenll · Interactive walkthrough in the case study",
    statement: "Find. Ask. Delegate, with consent.",
    industries: ["Healthcare", "AI", "Search"],
    featured: true,
  },
  {
    slug: "megathil",
    title: "Megathil",
    headline: "Connecting learning, practice and feedback into career readiness",
    description:
      "An AI-powered career platform connecting skill assessment, personalized learning, interview practice and progress tracking for students and early-career learners.",
    role: "Product Designer & Design System Lead",
    technologies: ["Figma", "Design System", "Mobile & Web", "AI Career Coach"],
    proof: "Concept to MVP across 4 products · Live at megathil.com",
    statement: "Learn. Prepare. Grow.",
    industries: ["EdTech", "AI"],
    coverImage: "/images/projects/megathil-platform.webp",
    coverAlt:
      "Megathil on a laptop and phone: the web dashboard with a four-step learning path and course recommendations, and the mobile home screen with an AI career coach, continue-learning progress and an upcoming interview.",
    featured: true,
  },
  {
    slug: "mg-living-solutions",
    title: "MG Living Solutions",
    headline: "Getting the nearest caregiver to a resident's alert",
    description:
      "A staff app for senior-living communities: real-time alerts that show who needs help and exactly where, taken in one tap by whoever is nearest.",
    role: "Sole Product Designer (iOS & Android)",
    technologies: ["Figma", "iOS", "Android", "Real-Time Alerting"],
    proof: "Sole designer, iOS and Android · Live on the App Store and Google Play",
    statement: "Who needs help, where, and who's on it",
    industries: ["Mobile", "Healthcare"],
    coverImage: "/images/projects/mgliving-cover.webp",
    coverAlt:
      "Three MGLiving iPhone screens: Home with emergency and non-emergency alert counts, a new button-press alert showing the resident's bed, room, floor and building with an On My Way button, and the event record with staff, resolution and status. Sample data.",
    coverLabel: "App Store screenshots · sample data",
    featured: true,
  },
  {
    slug: "affirmative-assurance",
    title: "Hospital Affirmative Assurance System",
    headline: "Moving hospital auditors from spreadsheets to one consistent workflow",
    description:
      "An internal audit system for a hospital network: audit planning, one workpaper for every control, evidence and management responses, and scored reports.",
    role: "Sole Product Designer, end to end",
    technologies: ["Figma", "Enterprise SaaS", "Workflow Design", "Data-Dense UI"],
    proof: "Shenll project for Box File · Built and used",
    statement: "Plan. Test. Respond. Report.",
    industries: ["Enterprise", "Healthcare", "Audit"],
    coverImage: "/images/projects/aas-plan-list.webp",
    coverAlt:
      "Audit Planning screen: a table of audit plans with hospital, location, financial year, reporting period, status, completion and an Auditing details link. Sample names.",
    coverLabel: "Final design · sample names",
    featured: true,
  },
  {
    slug: "healthcare-referral",
    title: "Healthcare Referral Platform",
    headline: "Routing a GP's referral to the right specialist, by name or in the open",
    description:
      "Referrer, specialist and patient portals for Australian healthcare: directed and open referrals, specialist bids, queries on the referral, and a six-step referral flow.",
    role: "Product Designer, brief to hi-fi",
    technologies: ["Figma", "Healthcare SaaS", "Information Architecture", "Workflow Design"],
    proof: "Shenll client project · Hi-fi design delivered",
    statement: "Refer. Query. Bid. Allocate.",
    industries: ["Healthcare", "Marketplace", "SaaS"],
    coverImage: "/images/projects/ref-specialist-open.webp",
    coverAlt:
      "Specialist referrals inbox: decision filters, Open Referrals and Directed to tabs, and rows with Info, Query and Hide actions and a status. Neutral logo, sample data.",
    coverLabel: "Hi-fi design · sample data",
    featured: true,
  },
]

export const featuredProjects = projects.filter((project) => project.featured)
