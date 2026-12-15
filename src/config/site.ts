import { Dribbble, Github, Linkedin } from "lucide-react"
import type { SocialLink } from "@/types/global"

export const siteConfig = {
  name: "Naveen Kumar",
  shortName: "Naveen",
  role: "AI Product Designer & Design Engineer",
  email: "snaveenkumar.design@gmail.com",

  /** The home hero: one value line, then what kind of problems and how. */
  headline: "Designing AI-powered products and building them in code.",
  intro:
    "I'm an AI Product Designer & Design Engineer combining product strategy, UX architecture, conversational AI interfaces, LLM API integration, and RAG-based knowledge assistants with React and Next.js frontend implementation.",

  /** Shown in metadata; the plain-language version of the above. */
  summary:
    "AI Product Designer & Design Engineer specializing in enterprise SaaS, conversational AI interfaces, RAG-based knowledge assistants, design systems, and React/Next.js frontend implementation.",

  contactPrompt: "Always up for a conversation.",
} as const

export const socialLinks: SocialLink[] = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/naveen-productdesign/",
    icon: Linkedin,
  },
  {
    label: "Dribbble",
    href: "https://dribbble.com/Naveenkumar-designs",
    icon: Dribbble,
  },
  { label: "GitHub", href: "https://github.com/NaveenUX-Dev", icon: Github },
]
