/** What Home says and shows. Longer project copy lives in the case studies. */

export type PanelTone = "mint" | "sky" | "lilac"

export type WorkPanelContent = {
  slug: string
  title: string
  line: string
  status: string
  tone: PanelTone
  image: { src: string; width: number; height: number; alt: string; zoom?: boolean }
}

/** Short strengths under the hero headline. */
export const heroTags = [
  "Problem solver",
  "Creative thinker",
  "Systems thinker",
  "Curious about AI",
  "Designs and codes",
  "Guides a team",
]

export const workPanels: WorkPanelContent[] = [
  {
    slug: "dopamint",
    title: "Dopamint",
    line: "An AI crypto assistant that shows you every detail before any money moves.",
    status: "Designed and built the frontend, in development",
    tone: "mint",
    image: {
      src: "/images/projects/dopamint-cover.webp",
      width: 1600,
      height: 1000,
      alt: "Dopamint chat: a request to swap 100 USDC to ETH, answered with a confirmation card listing the amounts, wallet, route and fees above Cancel and Confirm swap buttons. Sample data.",
    },
  },
  {
    slug: "shenll-hrms",
    title: "Shenll HRMS",
    line: "One HR platform for people, attendance, leave and payroll.",
    status: "Lead product designer, in production",
    tone: "sky",
    image: {
      src: "/images/projects/hrms-payroll.webp",
      width: 1440,
      height: 1080,
      zoom: true,
      alt: "Shenll HRMS payroll screen: totals for employees, payroll generated and pending, above a table of employees with net salary and status. Sample data.",
    },
  },
  {
    slug: "mg-living-solutions",
    title: "MG Living Solutions",
    line: "Alerts that tell the nearest caregiver who needs help, and where.",
    status: "Sole designer, live on iOS and Android",
    tone: "lilac",
    image: {
      src: "/images/projects/mgliving-cover.webp",
      width: 1600,
      height: 1000,
      alt: "Three MG Living phone screens: alert counts on Home, a new alert with the resident's bed, room and floor, and the event record. Sample data.",
    },
  },
]

export type MoreWorkItem = {
  slug: string
  title: string
  line: string
  image: string
}

export const moreWork: MoreWorkItem[] = [
  {
    slug: "leadlens",
    title: "LeadLens",
    line: "An AI prototype that researches a sales lead",
    image: "/images/projects/leadlens-dashboard.webp",
  },
  {
    slug: "megathil",
    title: "Megathil",
    line: "Brand and app for practising campus interviews",
    image: "/images/projects/megathil-cover.webp",
  },
  {
    slug: "affirmative-assurance",
    title: "Hospital Affirmative Assurance System",
    line: "Hospital audits, moved out of spreadsheets",
    image: "/images/projects/aas-plan-list.webp",
  },
  {
    slug: "healthcare-referral",
    title: "Healthcare Referral Platform",
    line: "Getting a GP's referral to the right specialist",
    image: "/images/projects/ref-specialist-open.webp",
  },
]
