import type { Project } from "@/types/project"

export const projects: Project[] = [
  {
    slug: "dopamint",
    title: "Dopamint",
    flagship: true,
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
    slug: "shenll-hrms",
    title: "Shenll HRMS",
    headline: "Building a customizable HR platform & AI knowledge experiences",
    description:
      "A modern HRMS platform simplifying employee management, payroll, attendance, leave, recruitment, performance, and AI-assisted knowledge & report workflows.",
    role: "Lead Product Designer & Frontend Developer",
    technologies: ["Angular", "Java", "Python", "RAG"],
    proof: "In production, 100+ customers · est. −35% admin steps · est. +22% HR task completion",
    statement: "Designing complexity out of everyday HR operations",
    industries: ["SaaS", "HR Technology", "AI"],
    coverImage: "/images/projects/shenll-hrms-dashboard.webp",
    coverAlt:
      "Shenll HRMS on a laptop: the HR dashboard with workforce totals, candidate summary, a leave request status chart and upcoming holidays, beside the mobile view of leave balances and monthly working hours.",
    featured: true,
  },
  {
    slug: "megathil",
    title: "Megathil",
    headline: "Practise the interview before the interview",
    description:
      "The brand and app for Megathil, which helps final-year students learn interview skills, practise out loud and get AI feedback.",
    role: "Product Designer & Design System Lead",
    technologies: ["React.js", "Node.js", "Python", "LLM", "RAG"],
    proof: "Live on Android and iPhone, 1K+ Google Play downloads",
    statement: "Learn. Prepare. Grow.",
    industries: ["EdTech", "AI"],
    coverImage: "/images/projects/megathil-cover.webp",
    coverAlt:
      "The Megathil logo, a hummingbird wearing a graduation cap, beside three app screens: a lesson path, a quiz and a detailed analysis of a spoken answer.",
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
  {
    slug: "leadlens",
    title: "LeadLens",
    headline: "Know what to pitch before you write the first email",
    description:
      "An AI prototype that reads a company's website, matches it to saved products, and drafts a score and an outreach plan.",
    role: "Product Designer & Builder",
    technologies: ["React", "FastAPI", "Supabase", "LLM"],
    proof: "Working prototype",
    statement: "Research. Match. Draft.",
    industries: ["AI", "Sales"],
    coverImage: "/images/projects/leadlens-dashboard.webp",
    coverAlt:
      "LeadLens dashboard for a made-up company: company facts on the left, a score of 68 in the centre, and fit assumptions with a drafted LinkedIn message on the right.",
    coverLabel: "Real interface · made-up company",
    featured: true,
  },
]

export const featuredProjects = projects.filter((project) => project.featured)
