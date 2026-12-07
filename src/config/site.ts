import { Dribbble, Github, Linkedin } from "lucide-react"
import type { SocialLink } from "@/types/global"

export const siteConfig = {
  name: "Naveen Kumar",
  shortName: "Naveen",
  role: "Product Designer",
  email: "snaveenkumar.design@gmail.com",

  /** The home hero: one value line, then what kind of problems and how. */
  headline: "I turn messy workflows into clear products.",
  intro:
    "My favourite problems sit between the screens: payroll that waits on attendance, an alert that has to reach the nearest caregiver, an AI that must ask before it acts. If it has more states than screens, I want to work on it. I design it, then build the UI in code.",

  /** Shown in metadata; the plain-language version of the above. */
  summary:
    "Product designer who designs and builds enterprise SaaS and AI products. Led Shenll HRMS end to end, now in production at 100+ companies.",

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
