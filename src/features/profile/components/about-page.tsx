import Image from "next/image"
import Link from "next/link"
import { ArrowRight, BrainCircuit, Box, Code, Layers, Orbit, type LucideIcon } from "lucide-react"
import { ContentContainer } from "@/components/common/content-container"
import { ButtonLink } from "@/components/ui/button"
import { about } from "@/content/about"
import { caseStudies } from "@/content/case-studies"
import { profile } from "@/content/profile"
import { toolMarks, type ToolMark } from "@/features/profile/tool-marks"

const disciplineIcons: Record<(typeof about.disciplines)[number]["icon"], LucideIcon> = {
  layers: Layers,
  brain: BrainCircuit,
  code: Code,
  box: Box,
}

/** The About page. Copy lives in content/about.ts and content/profile.ts. */
export function AboutPage() {
  const stats = [
    { value: "4+", label: "Years of experience" },
    { value: String(Object.keys(caseStudies).length), label: "Case studies" },
    { value: "100+", label: "Customers on Shenll HRMS" },
  ]

  return (
    <div className="flex flex-col">
      {/* Hero: who, in one line, with the proof row and a portrait. */}
      <ContentContainer className="grid grid-cols-1 items-center gap-8 py-10 sm:py-14 lg:grid-cols-[7fr_5fr] lg:gap-12">
        <div className="flex flex-col gap-5">
          <h1 className="max-w-[16ch] text-balance text-4xl leading-display xs:text-5xl lg:text-6xl">
            {about.headline.lead} <Accent>{about.headline.accent}</Accent>
          </h1>
          <p className="max-w-[46ch] text-pretty text-base leading-relaxed text-text-secondary sm:text-lg">
            {about.intro}
          </p>
          <dl className="grid max-w-md grid-cols-3 border-t border-border-subtle pt-4">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="flex flex-col gap-0.5 border-l border-border-subtle pl-3 first:border-l-0 first:pl-0"
              >
                <dt className="sr-only">{stat.label}</dt>
                <dd className="font-serif text-3xl leading-none tabular-nums text-text-primary">
                  {stat.value}
                </dd>
                <dd className="text-sm text-text-secondary">{stat.label}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative mx-auto aspect-[3/4] w-full max-w-sm overflow-hidden rounded-lg border border-border-subtle bg-surface-sunken lg:max-w-none">
          <Image
            src={about.portrait.src}
            alt={about.portrait.alt}
            fill
            priority
            sizes="(min-width: 1024px) 40vw, 384px"
            className="object-cover"
          />
        </div>
      </ContentContainer>

      {/* Story and disciplines. */}
      <Band>
        <ContentContainer className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-12">
          <section aria-labelledby="story-title" className="flex flex-col gap-4">
            <Label id="story-title">My story</Label>
            <div className="flex max-w-[56ch] flex-col gap-3 text-base leading-relaxed text-text-secondary">
              {about.story.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </section>

          <section aria-labelledby="disciplines-title" className="flex flex-col gap-4">
            <Label id="disciplines-title">What I do</Label>
            <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {about.disciplines.map((item) => {
                const Icon = disciplineIcons[item.icon]
                return (
                  <li
                    key={item.title}
                    className="flex flex-col gap-1 rounded-lg border border-border-subtle bg-surface p-3"
                  >
                    <Icon aria-hidden className="mb-1 size-3 text-text-primary" strokeWidth={1.5} />
                    <h3 className="font-sans text-base font-medium text-text-primary">
                      {item.title}
                    </h3>
                    <p className="text-pretty text-sm leading-relaxed text-text-secondary">
                      {item.detail}
                    </p>
                  </li>
                )
              })}
            </ul>
          </section>
        </ContentContainer>
      </Band>

      {/* Tools, and how models are chosen. */}
      <Band id="tools">
        <ContentContainer className="grid grid-cols-1 gap-10 lg:grid-cols-[7fr_5fr] lg:gap-12">
          <section aria-labelledby="tools-title" className="flex flex-col gap-6">
            <h2 id="tools-title" className="text-3xl leading-title sm:text-4xl">
              Tools and tech
            </h2>
            {about.tools.map((group) => (
              <div key={group.name} className="flex flex-col gap-2">
                <h3 className="font-sans text-sm text-text-secondary">{group.name}</h3>
                <ul className="flex flex-wrap gap-1">
                  {group.items.map((tool) => (
                    <li
                      key={tool.name}
                      className="inline-flex items-center gap-1 rounded-md border border-border-subtle bg-surface px-2 py-1 text-sm text-text-primary"
                    >
                      <ToolIcon mark={"mark" in tool ? tool.mark : undefined} />
                      {tool.name}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </section>

          <section
            aria-labelledby="llm-title"
            className="flex flex-col gap-3 self-start rounded-lg border border-border-subtle bg-surface p-4 sm:p-5"
          >
            <span aria-hidden className="flex size-4 items-center justify-center text-text-primary">
              <svg viewBox="0 0 24 24" className="size-3" fill="currentColor">
                <path d={toolMarks.openrouter.path} />
              </svg>
            </span>
            <h2 id="llm-title" className="text-2xl leading-title">
              {about.llm.title}
            </h2>
            {about.llm.paragraphs.map((paragraph) => (
              <p key={paragraph} className="text-pretty text-base leading-relaxed text-text-secondary">
                {paragraph}
              </p>
            ))}
            <Link
              href={about.llm.evidence.href}
              className="group mt-1 inline-flex w-fit items-center gap-1 rounded-sm text-sm font-medium text-accent-strong focus-ring"
            >
              {about.llm.evidence.label}
              <ArrowRight
                aria-hidden
                className="size-2 transition-standard group-hover:translate-x-0.5"
                strokeWidth={1.75}
              />
            </Link>
          </section>
        </ContentContainer>
      </Band>

      {/* Journey: real roles, newest first, then education. */}
      <Band id="experience">
        <ContentContainer className="grid grid-cols-1 gap-8 lg:grid-cols-[5fr_7fr] lg:gap-12">
          <div className="flex flex-col gap-3">
            <h2 id="journey-title" className="max-w-[14ch] text-3xl leading-title sm:text-4xl">
              {about.journey.heading.lead} <Accent>{about.journey.heading.accent}</Accent>{" "}
              {about.journey.heading.tail}
            </h2>
            <p className="max-w-[36ch] text-base leading-relaxed text-text-secondary">
              {about.journey.intro}
            </p>
          </div>

          <ol aria-labelledby="journey-title" className="flex flex-col border-l border-border-strong">
            {profile.employer.roles.map((role) => (
              <li key={role.title} className="relative flex flex-col gap-1 pb-8 pl-5">
                <span
                  aria-hidden
                  className="absolute -left-0.5 top-1 size-1 rounded-full bg-text-primary"
                />
                <p className="text-sm tabular-nums text-text-secondary">
                  <time dateTime={role.start}>{role.dates.split(" – ")[0]}</time> –{" "}
                  {role.end ? (
                    <time dateTime={role.end}>{role.dates.split(" – ")[1]}</time>
                  ) : (
                    "Present"
                  )}
                </p>
                <h3 className="font-serif text-xl leading-snug">{role.title}</h3>
                <p className="text-sm text-text-secondary">{profile.employer.name}</p>
                <ul className="mt-1 flex max-w-[60ch] flex-col gap-1">
                  {role.points.map((point) => (
                    <li
                      key={point}
                      className="flex items-baseline gap-2 text-sm leading-relaxed text-text-secondary"
                    >
                      <span aria-hidden className="size-0.5 shrink-0 -translate-y-0.5 rounded-full bg-text-muted" />
                      {point}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
            {profile.education.map((item) => (
              <li key={item.name} className="relative flex flex-col gap-1 pl-5">
                <span
                  aria-hidden
                  className="absolute -left-0.5 top-1 size-1 rounded-full border border-border-strong bg-background"
                />
                <p className="text-sm text-text-secondary">Education</p>
                <h3 className="font-serif text-xl leading-snug">{item.name}</h3>
                <p className="text-sm text-text-secondary">{item.institution}</p>
              </li>
            ))}
          </ol>
        </ContentContainer>
      </Band>

      {/* Philosophy and the way to get in touch. */}
      <Band>
        <ContentContainer className="flex flex-col items-start gap-4">
          <h2 className="text-4xl leading-title sm:text-5xl">
            {about.philosophy.heading.lead} <Accent>{about.philosophy.heading.accent}</Accent>
          </h2>
          <p className="max-w-[52ch] text-pretty text-base leading-relaxed text-text-secondary sm:text-lg">
            {about.philosophy.text}
          </p>
          <ButtonLink href="#contact" className="group mt-2">
            Let&apos;s connect
            <ArrowRight
              aria-hidden
              className="size-2 transition-standard group-hover:translate-x-0.5"
              strokeWidth={1.75}
            />
          </ButtonLink>
        </ContentContainer>
      </Band>

      {/* Kept from the previous page: recruiter questions and credentials. */}
      <Band>
        <ContentContainer className="grid grid-cols-1 gap-10 lg:grid-cols-[7fr_5fr] lg:gap-12">
          <section id="faq" aria-labelledby="faq-title" className="scroll-mt-12">
            <h2 id="faq-title" className="mb-5 text-2xl leading-title sm:text-3xl">
              Questions recruiters ask
            </h2>
            <dl className="flex max-w-[56ch] flex-col gap-5">
              {profile.faq.map((item) => (
                <div key={item.question} className="flex flex-col gap-1 border-t border-border-subtle pt-3">
                  <dt className="font-serif text-lg leading-snug text-text-primary">{item.question}</dt>
                  <dd className="flex flex-col gap-2">
                    <p className="text-base leading-relaxed text-text-secondary">{item.answer}</p>
                    <p className="flex flex-wrap gap-x-4 gap-y-1">
                      {item.evidence.map((link) => (
                        <Link
                          key={link.href}
                          href={link.href}
                          className="group inline-flex w-fit items-center gap-1 rounded-sm text-sm font-medium text-text-primary focus-ring"
                        >
                          {link.label}
                          <ArrowRight
                            aria-hidden
                            className="size-2 transition-standard group-hover:translate-x-0.5"
                            strokeWidth={1.75}
                          />
                        </Link>
                      ))}
                    </p>
                  </dd>
                </div>
              ))}
            </dl>
          </section>

          <section id="certifications" aria-labelledby="certifications-title" className="scroll-mt-12">
            <h2 id="certifications-title" className="mb-5 text-2xl leading-title sm:text-3xl">
              Certifications
            </h2>
            <ul className="flex flex-col gap-2 text-base leading-relaxed text-text-secondary">
              {profile.certifications.map((item) => (
                <li key={item} className="border-t border-border-subtle pt-2">
                  {item}
                </li>
              ))}
            </ul>
          </section>
        </ContentContainer>
      </Band>
    </div>
  )
}

function Accent({ children }: { children: React.ReactNode }) {
  return <span className="font-serif italic text-accent-strong">{children}</span>
}

function Band({ id, children }: { id?: string; children: React.ReactNode }) {
  return (
    <div id={id} className="scroll-mt-12 border-t border-border-subtle py-12 sm:py-16">
      {children}
    </div>
  )
}

function Label({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <h2 id={id} className="font-sans text-sm text-text-secondary">
      {children}
    </h2>
  )
}

function ToolIcon({ mark }: { mark?: ToolMark }) {
  if (!mark) {
    return <Orbit aria-hidden className="size-2 text-text-secondary" strokeWidth={1.5} />
  }
  const { path } = toolMarks[mark]
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      className="size-2 text-text-secondary"
      fill="currentColor"
      fillRule={"evenOdd" in toolMarks[mark] ? "evenodd" : undefined}
    >
      <path d={path} />
    </svg>
  )
}
