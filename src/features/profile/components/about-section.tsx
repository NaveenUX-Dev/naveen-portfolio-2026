import Link from "next/link"
import { ArrowRight, BrainCircuit, FileSearch, Orbit } from "lucide-react"
import { about } from "@/content/about"
import { profile } from "@/content/profile"
import { toolMarks, type ToolMark } from "@/features/profile/tool-marks"

const itemTitle = "text-base font-medium leading-normal tracking-normal"
const detail = "text-sm leading-relaxed text-text-secondary"

/** About, the last section of Home. Copy lives in content/about.ts and content/profile.ts. */
export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="container-page flex scroll-mt-4 flex-col gap-5 pt-8 sm:gap-6 sm:pt-12"
    >
      <h2
        id="about-title"
        className="max-w-[30ch] text-balance text-4xl font-medium leading-[1.1] tracking-[-0.025em] sm:text-5xl"
      >
        {about.opening}
      </h2>

      <div className="grid gap-6 lg:grid-cols-[1fr_360px] lg:gap-8">
        <div className="flex flex-col gap-2">
          {about.story.map((paragraph) => (
            <p key={paragraph} className="max-w-[64ch] text-pretty text-base leading-relaxed text-text-secondary">
              {paragraph}
            </p>
          ))}
        </div>

        <div className="flex flex-col gap-3">
          <div>
            <h3 className={itemTitle}>Experience</h3>
            <ul className={`flex flex-col gap-0.5 ${detail}`}>
              {profile.employer.roles.map((role) => (
                <li key={role.title} className="tabular-nums">
                  {role.title}, {role.dates.replace(" – ", " to ")}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className={itemTitle}>Education</h3>
            {profile.education.map((item) => (
              <p key={item.name} className={detail}>
                {item.name}, {item.institution}
              </p>
            ))}
          </div>
          <div>
            <h3 className={itemTitle}>Certifications</h3>
            <ul className={`flex flex-col gap-0.5 ${detail}`}>
              {profile.certifications.map((item) => (
                <li key={item}>{item.replace(" — ", ", ")}</li>
              ))}
            </ul>
          </div>
          <Link
            href={profile.resumeUrl}
            className="inline-flex w-fit items-center gap-1 rounded-sm text-base font-medium underline decoration-border-strong underline-offset-4 transition-standard hover:decoration-current focus-ring"
          >
            See my resume
            <ArrowRight aria-hidden className="size-2" strokeWidth={1.75} />
          </Link>
        </div>
      </div>

      <div className="flex flex-col gap-2 border-t border-border-subtle pt-3">
        <h3 className={itemTitle}>{about.toolsTitle}</h3>
        <ul className="flex flex-wrap gap-x-4 gap-y-2">
          {about.tools.map((tool) => (
            <li key={tool.name} className="inline-flex items-center gap-1 text-base">
              {tool.mark ? <ToolIcon mark={tool.mark} /> : <ConceptIcon name={tool.icon} />}
              {tool.name}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

/** For entries without a brand mark: Antigravity, and techniques such as RAG. */
const conceptIcons = { orbit: Orbit, rag: FileSearch, llm: BrainCircuit }

function ConceptIcon({ name }: { name: keyof typeof conceptIcons }) {
  const Icon = conceptIcons[name]
  return <Icon aria-hidden className="size-2.5" strokeWidth={1.5} />
}

function ToolIcon({ mark }: { mark: ToolMark }) {
  const tool = toolMarks[mark]
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      className="size-2.5"
      fill="currentColor"
      fillRule={"evenOdd" in tool ? "evenodd" : undefined}
    >
      <path d={tool.path} />
    </svg>
  )
}
