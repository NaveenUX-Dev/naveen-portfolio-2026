import Image from "next/image"
import Link from "next/link"
import {
  ArrowRight,
  BrainCircuit,
  Code,
  Layers,
  Lightbulb,
  Orbit,
  Route,
  Search,
  type LucideIcon,
} from "lucide-react"
import { about } from "@/content/about"
import { profile } from "@/content/profile"
import { toolMarks, type ToolMark } from "@/features/profile/tool-marks"
import { cn } from "@/lib/utils"

const approachIcons: Record<(typeof about.approach.items)[number]["icon"], LucideIcon> = {
  product: Lightbulb,
  research: Search,
  experience: Route,
  systems: Layers,
  ai: BrainCircuit,
  frontend: Code,
}

const h2 = "max-w-[24ch] text-balance text-3xl font-medium leading-[1.15] tracking-[-0.02em] sm:text-4xl"
const body = "max-w-[60ch] text-pretty text-base leading-relaxed text-text-secondary"

/** The About page. Copy lives in content/about.ts and content/profile.ts. */
export function AboutPage() {
  const { work, beyond, approach, outside, next } = about

  return (
    <div className="container-page flex flex-col gap-12 pb-12 pt-4 sm:gap-16 sm:pb-16 sm:pt-6">
      <section
        aria-labelledby="about-title"
        className="grid items-center gap-5 md:grid-cols-[1fr_280px] lg:grid-cols-[1fr_360px] lg:gap-8"
      >
        <div className="flex flex-col gap-3">
          <h1
            id="about-title"
            className="text-wrap text-4xl font-medium leading-[1.1] tracking-[-0.025em] lg:text-5xl"
          >
            {about.headline.map((line) => (
              <span key={line} className="block">
                {line}{" "}
              </span>
            ))}
          </h1>
          <p className={body}>{about.intro}</p>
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

      <section aria-labelledby="work-title" className="flex flex-col gap-5">
        <div className="flex flex-col gap-2">
          <h2 id="work-title" className={h2}>
            {work.title}
          </h2>
          <p className={body}>{work.text}</p>
        </div>
        <ul className="grid gap-3 md:grid-cols-[2fr_1fr_1fr]">
          {work.items.map((item) => (
            <li key={item.href} className="group relative flex flex-col gap-1">
              <div className="relative h-28 overflow-hidden rounded-lg border border-border-subtle bg-surface-sunken transition-standard group-hover:border-border-strong md:h-36">
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className={cn("object-cover", item.href.includes("mg-living") ? "object-center" : "object-left-top")}
                />
              </div>
              <h3 className="text-base font-medium tracking-normal">
                <Link
                  href={item.href}
                  className="after:absolute after:inset-0 after:rounded-lg focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-text-primary"
                >
                  {item.label}
                </Link>
              </h3>
              <p className="-mt-1 text-sm text-text-secondary">{item.project}</p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="beyond-title" className="grid items-center gap-5 lg:grid-cols-2 lg:gap-8">
        <div className="overflow-hidden rounded-xl bg-panel-mint px-2 pt-3 sm:px-4 sm:pt-4 lg:order-last">
          <Image
            src={beyond.image.src}
            width={beyond.image.width}
            height={beyond.image.height}
            alt={beyond.image.alt}
            sizes="(min-width: 1024px) 512px, 100vw"
            className="aspect-[4/3] w-full rounded-t-md border border-b-0 border-border-subtle object-cover object-left-top"
          />
        </div>
        <div className="flex flex-col gap-2">
          <h2 id="beyond-title" className={h2}>
            {beyond.title}
          </h2>
          {beyond.paragraphs.map((paragraph) => (
            <p key={paragraph} className={body}>
              {paragraph}
            </p>
          ))}
          <TextLink href={beyond.link.href}>{beyond.link.label}</TextLink>
        </div>
      </section>

      <section aria-labelledby="approach-title" className="flex flex-col gap-5">
        <h2 id="approach-title" className={h2}>
          {approach.title}
        </h2>
        <ul className="grid gap-x-5 gap-y-4 sm:grid-cols-2 lg:grid-cols-3">
          {approach.items.map((item) => {
            const Icon = approachIcons[item.icon]
            return (
              <li key={item.title} className="flex flex-col gap-0.5">
                <Icon aria-hidden className="mb-1 size-3" strokeWidth={1.5} />
                <h3 className="text-base font-medium tracking-normal">{item.title}</h3>
                <p className="max-w-[40ch] text-pretty text-base leading-normal text-text-secondary">
                  {item.detail}
                </p>
              </li>
            )
          })}
        </ul>
        <div id="tools" className="flex scroll-mt-12 flex-col gap-2 border-t border-border-subtle pt-4">
          <h3 className="text-base font-medium tracking-normal">{approach.toolsTitle}</h3>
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

      <section aria-labelledby="outside-title" className="flex flex-col gap-5">
        <div className="flex flex-col gap-2">
          <h2 id="outside-title" className={h2}>
            {outside.title}
          </h2>
          <p className={body}>{outside.text}</p>
          <TextLink href={outside.studio.href} isStatic>
            {outside.studio.label}
          </TextLink>
        </div>
        <Image
          src={outside.studio.src}
          width={outside.studio.width}
          height={outside.studio.height}
          alt={outside.studio.alt}
          sizes="(min-width: 1280px) 1088px, 100vw"
          className="w-full rounded-xl"
        />

        <ul className="grid gap-x-3 gap-y-4 sm:grid-cols-2 lg:grid-cols-6">
          {outside.interests.map((item, index) => (
            <li
              key={item.id}
              className={cn(
                "flex flex-col gap-1",
                index === 0 && "sm:col-span-2 lg:col-span-4",
                index > 0 && "lg:col-span-2",
              )}
            >
              <Photo id={item.id} alt={item.alt} className={index < 2 ? "h-28 lg:h-40" : "h-28"} />
              <h3 className="text-base font-medium tracking-normal">{item.title}</h3>
              <p className="-mt-1 text-pretty text-base leading-normal text-text-secondary">{item.detail}</p>
            </li>
          ))}
        </ul>

        <div className="grid overflow-hidden rounded-xl bg-panel-mint md:grid-cols-2">
          <Photo
            id={outside.solarpunk.id}
            alt={outside.solarpunk.alt}
            className="h-32 rounded-none md:h-48"
          />
          <div className="flex flex-col justify-center gap-1 p-3 sm:p-5">
            <h3 className="text-2xl font-medium leading-tight">{outside.solarpunk.title}</h3>
            <p className="max-w-[44ch] text-pretty text-base leading-relaxed">{outside.solarpunk.detail}</p>
          </div>
        </div>

        <p className="text-sm leading-relaxed text-text-muted">
          Photos on Unsplash by{" "}
          {outside.credits.map((credit, index) => (
            <span key={credit.href}>
              <a
                href={credit.href}
                target="_blank"
                rel="noreferrer noopener"
                className="rounded-sm underline decoration-border-strong underline-offset-4 transition-standard hover:text-text-primary focus-ring"
              >
                {credit.name}
              </a>
              {index < outside.credits.length - 2 ? ", " : index === outside.credits.length - 2 ? " and " : "."}
            </span>
          ))}
        </p>
      </section>

      <section aria-labelledby="next-title" className="flex flex-col gap-2">
        <h2 id="next-title" className={h2}>
          {next.title}
        </h2>
        <p className="max-w-[40ch] text-pretty text-2xl leading-snug">{next.lead}</p>
        <p className={body}>{next.text}</p>
      </section>

      <section
        id="experience"
        aria-labelledby="experience-title"
        className="flex scroll-mt-12 flex-col gap-4 border-t border-border-subtle pt-8"
      >
        <h2 id="experience-title" className={h2}>
          Experience and education
        </h2>
        <dl className="grid gap-x-5 gap-y-4 md:grid-cols-3">
          <div className="flex flex-col gap-2">
            <dt className="text-sm text-text-secondary">{profile.employer.name}</dt>
            {profile.employer.roles.map((role) => (
              <dd key={role.title} className="text-base leading-normal">
                {role.title}
                <span className="block text-sm tabular-nums text-text-secondary">
                  {role.dates.replace(" – ", " to ")}
                </span>
              </dd>
            ))}
          </div>
          <div className="flex flex-col gap-2">
            <dt className="text-sm text-text-secondary">Education</dt>
            {profile.education.map((item) => (
              <dd key={item.name} className="text-base leading-normal">
                {item.name}
                <span className="block text-sm text-text-secondary">{item.institution}</span>
              </dd>
            ))}
          </div>
          <div id="certifications" className="flex scroll-mt-12 flex-col gap-2">
            <dt className="text-sm text-text-secondary">Certifications</dt>
            {profile.certifications.map((item) => {
              const [name, issuer] = item.split(" — ")
              return (
                <dd key={item} className="text-base leading-normal">
                  {name}
                  <span className="block text-sm text-text-secondary">{issuer}</span>
                </dd>
              )
            })}
          </div>
        </dl>
        <TextLink href={profile.resumeUrl}>See my full resume</TextLink>
      </section>
    </div>
  )
}

function Photo({ id, alt, className }: { id: string; alt: string; className?: string }) {
  return (
    <div className={cn("relative overflow-hidden rounded-lg bg-surface-sunken", className)}>
      <Image
        src={`/images/about/${id}.webp`}
        alt={alt}
        fill
        sizes="(min-width: 1024px) 720px, 100vw"
        className="object-cover"
      />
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
      className="mt-1 inline-flex w-fit items-center gap-1 rounded-sm text-base font-medium underline decoration-border-strong underline-offset-4 transition-standard hover:decoration-current focus-ring"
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
