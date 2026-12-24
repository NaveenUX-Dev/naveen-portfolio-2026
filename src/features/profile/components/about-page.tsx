import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Orbit } from "lucide-react"
import { about } from "@/content/about"
import { profile } from "@/content/profile"
import { StudioPicture } from "@/features/profile/components/studio-picture"
import { toolMarks, type ToolMark } from "@/features/profile/tool-marks"

const h2 = "text-balance text-3xl font-medium leading-[1.15] tracking-[-0.02em] sm:text-4xl"
const h3 = "text-base font-medium leading-normal tracking-normal"
const body = "max-w-[60ch] text-pretty text-base leading-relaxed text-text-secondary"

/** The About page. Copy lives in content/about.ts and content/profile.ts. */
export function AboutPage() {
  const { approach, outside, next } = about

  return (
    <div className="container-page flex flex-col gap-10 pb-10 pt-4 sm:gap-14 sm:pb-14 sm:pt-6">
      <section
        aria-labelledby="about-title"
        className="grid items-center gap-5 md:grid-cols-[1fr_280px] lg:grid-cols-[1fr_360px] lg:gap-8"
      >
        <div className="flex flex-col gap-3">
          <h1
            id="about-title"
            className="max-w-[20ch] text-pretty text-4xl font-medium leading-[1.1] tracking-[-0.025em] lg:text-5xl"
          >
            {about.headline}
          </h1>
          <p className={body}>{about.intro}</p>
          <TextLink href={profile.resumeUrl}>See my resume</TextLink>
        </div>
        <Image
          src={about.portrait.src}
          width={about.portrait.width}
          height={about.portrait.height}
          alt={about.portrait.alt}
          loading="eager"
          fetchPriority="high"
          sizes="(min-width: 1024px) 360px, (min-width: 768px) 280px, 100vw"
          className="aspect-[4/5] w-full rounded-xl object-cover"
        />
      </section>

      <section
        id="experience"
        aria-labelledby="experience-title"
        className="flex scroll-mt-12 flex-col gap-4 border-t border-border-subtle pt-5"
      >
        <h2 id="experience-title" className={h2}>
          Experience
        </h2>
        <div className="grid gap-5 lg:grid-cols-[1fr_360px] lg:gap-8">
          <ol className="flex flex-col gap-3">
            {profile.employer.roles.map((role, index) => (
              <li key={role.title} className="flex flex-col">
                <h3 className={h3}>
                  {role.title}, {profile.employer.name}
                </h3>
                <p className="text-sm tabular-nums text-text-secondary">{role.dates.replace(" – ", " to ")}</p>
                <p className={`mt-0.5 ${body}`}>{about.roleSummaries[index]}</p>
              </li>
            ))}
          </ol>
          <div className="flex flex-col gap-3">
            <div>
              <h3 className={h3}>Education</h3>
              {profile.education.map((item) => (
                <p key={item.name} className="text-sm leading-relaxed text-text-secondary">
                  {item.name}, {item.institution}
                </p>
              ))}
            </div>
            <div id="certifications" className="scroll-mt-12">
              <h3 className={h3}>Certifications</h3>
              <ul className="flex flex-col gap-0.5 text-sm leading-relaxed text-text-secondary">
                {profile.certifications.map((item) => (
                  <li key={item}>{item.replace(" — ", ", ")}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="outside-title" className="flex flex-col gap-4">
        <div className="flex flex-col gap-2">
          <h2 id="outside-title" className={h2}>
            {outside.title}
          </h2>
          <p className={body}>{outside.text}</p>
        </div>
        <StudioPicture />
        <TextLink href={outside.studio.href} isStatic>
          {outside.studio.label}
        </TextLink>
      </section>

      <section aria-labelledby="approach-title" className="flex flex-col gap-4">
        <h2 id="approach-title" className={h2}>
          {approach.title}
        </h2>
        <div className="grid gap-5 lg:grid-cols-2 lg:gap-8">
          <div className="flex flex-col gap-2">
            {approach.paragraphs.map((paragraph) => (
              <p key={paragraph} className={body}>
                {paragraph}
              </p>
            ))}
            <TextLink href={approach.link.href}>{approach.link.label}</TextLink>
          </div>
          <ul className="grid content-start gap-x-4 gap-y-3 sm:grid-cols-2">
            {approach.skills.map((item) => (
              <li key={item.title}>
                <h3 className={h3}>{item.title}</h3>
                <p className="text-pretty text-sm leading-relaxed text-text-secondary">{item.detail}</p>
              </li>
            ))}
          </ul>
        </div>
        <div id="tools" className="flex scroll-mt-12 flex-col gap-2 border-t border-border-subtle pt-3">
          <h3 className={h3}>{approach.toolsTitle}</h3>
          <ul className="flex flex-wrap gap-x-4 gap-y-2">
            {approach.tools.map((tool) => (
              <li key={tool.name} className="inline-flex items-center gap-1 text-base">
                <ToolIcon mark={"mark" in tool ? tool.mark : undefined} />
                {tool.name}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="next-title" className="flex flex-col gap-2">
        <h2 id="next-title" className={h2}>
          {next.title}
        </h2>
        <p className={body}>{next.text}</p>
      </section>
    </div>
  )
}

/** `isStatic` is for pages outside the router, such as the studio: they need a full page load. */
function TextLink({
  href,
  isStatic = false,
  children,
}: {
  href: string
  isStatic?: boolean
  children: React.ReactNode
}) {
  const Component = isStatic ? "a" : Link
  return (
    <Component
      href={href}
      className="inline-flex w-fit items-center gap-1 rounded-sm text-base font-medium underline decoration-border-strong underline-offset-4 transition-standard hover:decoration-current focus-ring"
    >
      {children}
      <ArrowRight aria-hidden className="size-2" strokeWidth={1.75} />
    </Component>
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
