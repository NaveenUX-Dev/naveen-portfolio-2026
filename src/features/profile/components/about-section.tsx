import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Orbit } from "lucide-react"
import { about } from "@/content/about"
import { profile } from "@/content/profile"
import { toolMarks, type ToolMark } from "@/features/profile/tool-marks"

const groupTitle = "text-2xl font-medium leading-tight"
const itemTitle = "text-base font-medium leading-normal tracking-normal"
const body = "max-w-[60ch] text-pretty text-base leading-relaxed text-text-secondary"

/** About, the last section of Home. Copy lives in content/about.ts and content/profile.ts. */
export function AboutSection() {
  const { approach, next } = about

  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="container-page flex scroll-mt-4 flex-col gap-8 pt-8 sm:gap-10 sm:pt-12"
    >
      <div className="grid items-center gap-5 md:grid-cols-[1fr_280px] lg:grid-cols-[1fr_360px] lg:gap-8">
        <div className="flex flex-col gap-3">
          <h2
            id="about-title"
            className="max-w-[20ch] text-pretty text-4xl font-medium leading-[1.1] tracking-[-0.025em] sm:text-5xl"
          >
            {about.headline}
          </h2>
          <p className={body}>{about.intro}</p>
          <Link
            href={profile.resumeUrl}
            className="inline-flex w-fit items-center gap-1 rounded-sm text-base font-medium underline decoration-border-strong underline-offset-4 transition-standard hover:decoration-current focus-ring"
          >
            See my resume
            <ArrowRight aria-hidden className="size-2" strokeWidth={1.75} />
          </Link>
        </div>
        <Image
          src={about.portrait.src}
          width={about.portrait.width}
          height={about.portrait.height}
          alt={about.portrait.alt}
          sizes="(min-width: 1024px) 360px, (min-width: 768px) 280px, 100vw"
          className="aspect-[4/5] w-full rounded-xl object-cover"
        />
      </div>

      <div className="flex flex-col gap-4 border-t border-border-subtle pt-5">
        <h3 className={groupTitle}>Experience</h3>
        <div className="grid gap-5 lg:grid-cols-[1fr_360px] lg:gap-8">
          <ol className="flex flex-col gap-3">
            {profile.employer.roles.map((role, index) => (
              <li key={role.title} className="flex flex-col">
                <h4 className={itemTitle}>
                  {role.title}, {profile.employer.name}
                </h4>
                <p className="text-sm tabular-nums text-text-secondary">{role.dates.replace(" – ", " to ")}</p>
                <p className={`mt-0.5 ${body}`}>{about.roleSummaries[index]}</p>
              </li>
            ))}
          </ol>
          <div className="flex flex-col gap-3">
            <div>
              <h4 className={itemTitle}>Education</h4>
              {profile.education.map((item) => (
                <p key={item.name} className="text-sm leading-relaxed text-text-secondary">
                  {item.name}, {item.institution}
                </p>
              ))}
            </div>
            <div>
              <h4 className={itemTitle}>Certifications</h4>
              <ul className="flex flex-col gap-0.5 text-sm leading-relaxed text-text-secondary">
                {profile.certifications.map((item) => (
                  <li key={item}>{item.replace(" — ", ", ")}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-4">
        <h3 className={groupTitle}>{approach.title}</h3>
        <div className="grid gap-5 lg:grid-cols-2 lg:gap-8">
          <div className="flex flex-col gap-2">
            {approach.paragraphs.map((paragraph) => (
              <p key={paragraph} className={body}>
                {paragraph}
              </p>
            ))}
          </div>
          <ul className="grid content-start gap-x-4 gap-y-3 sm:grid-cols-2">
            {approach.skills.map((item) => (
              <li key={item.title}>
                <h4 className={itemTitle}>{item.title}</h4>
                <p className="text-pretty text-sm leading-relaxed text-text-secondary">{item.detail}</p>
              </li>
            ))}
          </ul>
        </div>
        <div className="flex flex-col gap-2 border-t border-border-subtle pt-3">
          <h4 className={itemTitle}>{approach.toolsTitle}</h4>
          <ul className="flex flex-wrap gap-x-4 gap-y-2">
            {approach.tools.map((tool) => (
              <li key={tool.name} className="inline-flex items-center gap-1 text-base">
                <ToolIcon mark={"mark" in tool ? tool.mark : undefined} />
                {tool.name}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <h3 className={groupTitle}>{next.title}</h3>
        <p className={body}>{next.text}</p>
      </div>
    </section>
  )
}

function ToolIcon({ mark }: { mark?: ToolMark }) {
  if (!mark) return <Orbit aria-hidden className="size-2.5" strokeWidth={1.5} />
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
