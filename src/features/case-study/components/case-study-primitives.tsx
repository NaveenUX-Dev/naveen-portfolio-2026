import Image from "next/image"
import Link from "next/link"
import { ArrowLeft, ArrowRight, ChevronRight, Mail } from "lucide-react"
import { siteConfig } from "@/config/site"
import { cn } from "@/lib/utils"
import type { ReactNode } from "react"

/**
 * Breadcrumb + back-to-work navigation for every case study page.
 */
export function CaseStudyBreadcrumbs({ title }: { title: string }) {
  return (
    <nav
      aria-label="Breadcrumb"
      className="flex flex-wrap items-center justify-between gap-2 border-b border-border-subtle pb-3 text-xs text-text-muted sm:text-sm"
    >
      <ol className="flex flex-wrap items-center gap-1">
        <li>
          <Link href="/" className="transition-standard hover:text-text-primary focus-ring">
            Home
          </Link>
        </li>
        <li aria-hidden>
          <ChevronRight className="size-1.5 text-text-muted" />
        </li>
        <li>
          <Link href="/#work" className="transition-standard hover:text-text-primary focus-ring">
            Work
          </Link>
        </li>
        <li aria-hidden>
          <ChevronRight className="size-1.5 text-text-muted" />
        </li>
        <li aria-current="page" className="font-medium text-text-primary">
          {title}
        </li>
      </ol>

      <Link
        href="/#work"
        className="inline-flex items-center gap-1 text-xs font-medium text-text-secondary transition-standard hover:text-text-primary focus-ring"
      >
        <ArrowLeft aria-hidden className="size-1.5" />
        Back to work
      </Link>
    </nav>
  )
}

export function CaseStudyLayout({
  title,
  sidebar,
  children,
}: {
  title: string
  sidebar?: ReactNode
  children: ReactNode
}) {
  return (
    <div className="grid grid-cols-1 gap-8 xl:grid-cols-[10rem_minmax(0,1fr)] xl:gap-12">
      {sidebar}
      <article className="flex min-w-0 flex-col gap-10 sm:gap-14">
        <CaseStudyBreadcrumbs title={title} />
        {children}
      </article>
    </div>
  )
}

export function SectionHeading({
  id,
  kicker,
  heading,
  standfirst,
}: {
  id: string
  kicker?: string
  heading: string
  standfirst?: string
}) {
  return (
    <div className="flex flex-col gap-2">
      {kicker ? (
        <p className="text-xs font-medium text-text-muted">
          {kicker}
        </p>
      ) : null}
      <h2
        id={id}
        className="max-w-[24ch] text-balance text-xl leading-title xs:text-2xl sm:text-3xl lg:text-4xl"
      >
        {heading}
      </h2>
      {standfirst ? (
        <p className="max-w-[58ch] text-base leading-relaxed text-text-secondary">
          {standfirst}
        </p>
      ) : null}
    </div>
  )
}

/** "2026-12-24" as "24 December 2026", the same on every machine. */
function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  })
}

export function CaseStudyHero({
  eyebrow,
  title,
  subtitle,
  intro,
  coverImage,
  coverAlt,
  coverLabel,
  published,
  updated,
}: {
  eyebrow: string
  title: string
  subtitle: string
  intro: string[]
  coverImage?: string
  coverAlt?: string
  coverLabel?: string
  published: string
  updated?: string
}) {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-1">
        <p className="text-sm font-medium text-text-muted">{eyebrow}</p>
        <h1 className="max-w-[22ch] text-balance text-2xl leading-title xs:text-3xl sm:text-5xl lg:text-6xl">
          {title}
        </h1>
      </div>

      <p className="max-w-[54ch] font-display text-lg leading-snug text-text-primary sm:text-2xl">
        {subtitle}
      </p>

      <div className="flex max-w-[56ch] flex-col gap-3 text-base leading-relaxed text-text-secondary sm:text-lg">
        {intro.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>

      <p className="text-sm leading-relaxed text-text-muted">
        By{" "}
        <Link
          href="/#about"
          rel="author"
          className="rounded-sm text-text-primary underline decoration-border-strong underline-offset-4 transition-standard hover:decoration-current focus-ring"
        >
          {siteConfig.name}
        </Link>
        . Published <time dateTime={published}>{formatDate(published)}</time>
        {updated ? (
          <>
            , updated <time dateTime={updated}>{formatDate(updated)}</time>
          </>
        ) : null}
        .
      </p>

      {coverImage ? (
        <ImageShowcase
          src={coverImage}
          alt={coverAlt ?? title}
          label={coverLabel}
          priority
        />
      ) : null}
    </div>
  )
}

export function ProjectOverview({
  facts,
}: {
  facts: { label: string; value: string; wide?: boolean }[]
}) {
  return (
    <dl
      aria-label="Project overview"
      className="grid grid-cols-1 gap-x-6 gap-y-3 border-t border-border-subtle pt-4 sm:grid-cols-2 lg:grid-cols-3"
    >
      {facts.map((fact) => (
        <div
          key={fact.label}
          className={cn(
            "flex flex-col gap-0.5",
            fact.wide && "max-w-[52ch] sm:col-span-2 lg:col-span-3",
          )}
        >
          <dt className="text-xs font-medium text-text-muted">
            {fact.label}
          </dt>
          <dd className="text-sm leading-relaxed text-text-primary">{fact.value}</dd>
        </div>
      ))}
    </dl>
  )
}

export function ImageShowcase({
  src,
  alt,
  label,
  caption,
  priority = false,
}: {
  src: string
  alt: string
  label?: string
  caption?: string
  priority?: boolean
}) {
  return (
    <figure className="flex flex-col gap-2">
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-border-subtle bg-surface-sunken">
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes="(min-width: 1280px) 920px, 100vw"
          className="object-cover"
        />
        {label ? (
          <span className="absolute bottom-2 left-2 rounded-full border border-border-subtle bg-background/90 px-2 py-0.5 text-xs font-medium text-text-primary backdrop-blur-sm">
            {label}
          </span>
        ) : null}
      </div>
      {caption ? (
        <figcaption className="max-w-[60ch] text-sm text-text-secondary">
          {caption}
        </figcaption>
      ) : null}
    </figure>
  )
}

export function ImageGallery({
  caption,
  items,
}: {
  caption?: string
  items: { src: string; alt: string; title: string; label?: string }[]
}) {
  return (
    <div className="flex flex-col gap-3">
      {caption ? (
        <p className="text-sm font-medium text-text-secondary">{caption}</p>
      ) : null}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {items.map((item) => (
          <figure key={item.src} className="flex flex-col gap-2">
            <div className="relative aspect-[16/10] overflow-hidden rounded-lg border border-border-subtle bg-surface-sunken">
              <Image
                src={item.src}
                alt={item.alt}
                fill
                sizes="(min-width: 1024px) 440px, 100vw"
                className="object-cover"
              />
              {item.label ? (
                <span className="absolute bottom-1.5 left-1.5 rounded-full border border-border-subtle bg-background/90 px-1.5 py-0.5 text-xs text-text-primary backdrop-blur-sm">
                  {item.label}
                </span>
              ) : null}
            </div>
            <figcaption className="text-sm text-text-secondary">
              {item.title}
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  )
}

export function ArchitectureDiagram({
  title,
  caption,
  nodes,
  note,
}: {
  title: string
  caption: string
  nodes: { label: string; detail?: string; badge?: string }[]
  note?: string
}) {
  return (
    <figure className="flex flex-col gap-3 rounded-xl border border-border-subtle bg-surface p-3 sm:p-5">
      <div className="flex flex-col gap-1">
        <p className="text-xs font-medium text-accent-strong">
          Architecture
        </p>
        <p className="font-display text-lg text-text-primary sm:text-xl">{title}</p>
      </div>

      <ol className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-5">
        {nodes.map((node, index) => (
          <li
            key={node.label}
            className="flex flex-col justify-between gap-1 rounded-lg border border-border-subtle bg-surface-elevated p-2.5"
          >
            <div className="flex items-center justify-between gap-1">
              <span className="text-xs font-medium tabular-nums text-text-muted">
                {String(index + 1).padStart(2, "0")}
              </span>
              {node.badge ? (
                <span className="rounded-full bg-surface-sunken px-1.5 py-0.5 text-[11px] text-text-secondary">
                  {node.badge}
                </span>
              ) : null}
            </div>
            <p className="text-sm font-semibold leading-snug text-text-primary">
              {node.label}
            </p>
            {node.detail ? (
              <p className="text-xs leading-relaxed text-text-secondary">
                {node.detail}
              </p>
            ) : null}
          </li>
        ))}
      </ol>

      <figcaption className="text-sm leading-relaxed text-text-secondary">
        {caption}
      </figcaption>
      {note ? (
        <p className="rounded-md border border-border-subtle bg-surface-sunken px-2.5 py-1.5 text-xs text-text-muted">
          {note}
        </p>
      ) : null}
    </figure>
  )
}

export function ProcessFlow({
  title,
  caption,
  steps,
}: {
  title: string
  caption: string
  steps: { label: string; detail?: string }[]
}) {
  return (
    <figure className="flex flex-col gap-3 rounded-xl border border-border-subtle bg-surface p-3 sm:p-5">
      <p className="text-xs font-medium text-text-muted">
        {title}
      </p>
      <ol className="flex flex-wrap items-stretch gap-2">
        {steps.map((step, index) => (
          <li key={step.label} className="flex items-center gap-2">
            <div className="flex flex-col gap-0.5 rounded-lg border border-border-subtle bg-surface-elevated px-2.5 py-2">
              <span className="text-xs font-medium text-text-primary">
                {step.label}
              </span>
              {step.detail ? (
                <span className="text-xs text-text-muted">{step.detail}</span>
              ) : null}
            </div>
            {index < steps.length - 1 ? (
              <ArrowRight aria-hidden className="size-2 shrink-0 text-text-muted" />
            ) : null}
          </li>
        ))}
      </ol>
      <figcaption className="text-sm text-text-secondary">{caption}</figcaption>
    </figure>
  )
}

export function ContributionBreakdown({
  columns,
}: {
  columns: { category: string; scope: string; items: string[] }[]
}) {
  return (
    <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
      {columns.map((col) => (
        <section
          key={col.category}
          className="flex flex-col gap-2 rounded-xl border border-border-subtle bg-surface p-3 sm:p-4"
        >
          <div className="flex flex-col gap-0.5 border-b border-border-subtle pb-2">
            <h3 className="font-display text-lg text-text-primary">{col.category}</h3>
            <p className="text-xs text-text-muted">{col.scope}</p>
          </div>
          <ul className="flex flex-col gap-1.5">
            {col.items.map((item) => (
              <li
                key={item}
                className="flex items-baseline gap-2 text-sm leading-relaxed text-text-secondary"
              >
                <span aria-hidden className="text-accent-strong">·</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  )
}

export function TechnologyStack({
  groups,
}: {
  groups: { label: string; items: { name: string; status?: "verified" | "placeholder" }[] }[]
}) {
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {groups.map((group) => (
        <div
          key={group.label}
          className="flex flex-col gap-2 rounded-xl border border-border-subtle bg-surface p-3"
        >
          <h3 className="text-xs font-medium text-text-muted">
            {group.label}
          </h3>
          <ul className="flex flex-wrap gap-1.5">
            {group.items.map((item) => (
              <li
                key={item.name}
                className={cn(
                  "rounded-full border px-2 py-0.5 text-xs",
                  item.status === "placeholder"
                    ? "border-dashed border-border-strong bg-surface-sunken text-text-muted"
                    : "border-border-subtle bg-surface-elevated text-text-primary",
                )}
              >
                {item.name}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  )
}

export function ChallengeCard({
  items,
}: {
  items: { title: string; summary: string; placeholder?: boolean }[]
}) {
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
      {items.map((item) => (
        <article
          key={item.title}
          className={cn(
            "flex flex-col gap-1.5 rounded-xl border p-3 sm:p-4",
            item.placeholder
              ? "border-dashed border-border-strong bg-surface-sunken/60"
              : "border-border-subtle bg-surface",
          )}
        >
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-display text-lg leading-snug text-text-primary">
              {item.title}
            </h3>
            {item.placeholder ? (
              <span className="shrink-0 rounded-full border border-border-subtle bg-background px-1.5 py-0.5 text-[11px] text-text-muted">
                Editable note
              </span>
            ) : null}
          </div>
          <p className="text-sm leading-relaxed text-text-secondary">
            {item.summary}
          </p>
        </article>
      ))}
    </div>
  )
}

export function OutcomeSection({
  verified,
  placeholders,
}: {
  verified: { value: string; label: string; note: string }[]
  placeholders?: { label: string; prompt: string }[]
}) {
  return (
    <div className="flex flex-col gap-4">
      {verified.length ? (
        <dl className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {verified.map((item) => (
            <div
              key={item.label}
              className="flex flex-col gap-1 rounded-xl border border-border-subtle bg-surface p-3"
            >
              <dt className="text-xs font-medium text-text-muted">{item.label}</dt>
              <dd className="font-display text-3xl text-text-primary">{item.value}</dd>
              <dd className="text-xs leading-relaxed text-text-secondary">{item.note}</dd>
            </div>
          ))}
        </dl>
      ) : null}

      {placeholders?.length ? (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {placeholders.map((p) => (
            <div
              key={p.label}
              className="flex flex-col gap-1 rounded-xl border border-dashed border-border-strong bg-surface-sunken/60 p-3"
            >
              <p className="text-xs font-medium text-text-muted">
                {p.label} · Editable placeholder
              </p>
              <p className="text-sm leading-relaxed text-text-secondary">{p.prompt}</p>
            </div>
          ))}
        </div>
      ) : null}
    </div>
  )
}

export function NextProjectNavigation({
  previous,
  next,
}: {
  previous?: { slug: string; title: string; line: string }
  next?: { slug: string; title: string; line: string }
}) {
  return (
    <div className="flex flex-col gap-6 border-t border-border-subtle pt-6">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {previous ? (
          <Link
            href={`/work/${previous.slug}/`}
            className="group flex flex-col gap-1 rounded-xl border border-border-subtle bg-surface p-3 transition-standard hover:border-border-strong focus-ring sm:p-4"
          >
            <span className="inline-flex items-center gap-1 text-xs text-text-muted">
              <ArrowLeft aria-hidden className="size-1.5" /> Previous case study
            </span>
            <span className="font-display text-xl text-text-primary group-hover:text-accent-strong">
              {previous.title}
            </span>
            <span className="text-sm text-text-secondary">{previous.line}</span>
          </Link>
        ) : (
          <div />
        )}

        {next ? (
          <Link
            href={`/work/${next.slug}/`}
            className="group flex flex-col gap-1 rounded-xl border border-border-subtle bg-surface p-3 text-left transition-standard hover:border-border-strong focus-ring sm:p-4 sm:text-right"
          >
            <span className="inline-flex items-center gap-1 text-xs text-text-muted sm:justify-end">
              Next case study <ArrowRight aria-hidden className="size-1.5" />
            </span>
            <span className="font-display text-xl text-text-primary group-hover:text-accent-strong">
              {next.title}
            </span>
            <span className="text-sm text-text-secondary">{next.line}</span>
          </Link>
        ) : null}
      </div>

      <aside className="flex flex-col items-start justify-between gap-3 rounded-2xl border border-border-subtle bg-surface-elevated p-4 sm:flex-row sm:items-center sm:p-5">
        <div className="flex flex-col gap-1">
          <p className="text-xs font-medium text-accent-strong">
            Let&apos;s work together
          </p>
          <p className="font-display text-xl text-text-primary sm:text-2xl">
            Looking for an AI Product Designer &amp; Design Engineer?
          </p>
          <p className="text-sm text-text-secondary">{siteConfig.contactPrompt}</p>
        </div>
        <a
          href={`mailto:${siteConfig.email}`}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-text-primary px-3 py-1.5 text-xs font-medium text-text-inverse transition-standard hover:bg-accent-strong focus-ring"
        >
          <Mail aria-hidden className="size-2" />
          Get in touch
        </a>
      </aside>
    </div>
  )
}

/**
 * FigJam-style UX Process & User Flow Creation board: dot-grid canvas with
 * sticky-note process phases and a connected user-flow strip.
 */
export function FigJamBoard({
  title,
  caption,
  phases,
  flowTitle,
  flowNodes,
}: {
  title: string
  caption: string
  phases: { phase: string; notes: string[]; accent?: "default" | "cobalt" }[]
  flowTitle?: string
  flowNodes?: {
    label: string
    kind?: "start" | "step" | "decision" | "end"
    branch?: string
  }[]
}) {
  return (
    <figure className="flex flex-col gap-3 rounded-xl border border-border-subtle bg-[radial-gradient(var(--border-subtle)_1px,transparent_1px)] [background-size:16px_16px] bg-surface-sunken/70 p-3 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-col gap-0.5">
          <span className="text-[11px] font-medium text-accent-strong">
            FigJam · UX process &amp; user flow
          </span>
          <p className="font-display text-lg text-text-primary sm:text-xl">{title}</p>
        </div>
        <span className="rounded-full border border-border-subtle bg-surface-elevated px-2 py-0.5 text-[11px] text-text-muted">
          Process canvas
        </span>
      </div>

      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
        {phases.map((col, idx) => (
          <div
            key={col.phase}
            className={cn(
              "flex flex-col gap-2 rounded-lg border p-2.5 shadow-sm",
              col.accent === "cobalt"
                ? "border-accent-strong/40 bg-surface-elevated"
                : "border-border-subtle bg-surface-elevated",
            )}
          >
            <div className="flex items-center justify-between gap-1 border-b border-border-subtle pb-1.5">
              <span className="text-xs font-semibold text-text-primary">{col.phase}</span>
              <span className="text-[11px] tabular-nums text-text-muted">
                {String(idx + 1).padStart(2, "0")}
              </span>
            </div>
            <ul className="flex flex-col gap-1.5">
              {col.notes.map((note) => (
                <li
                  key={note}
                  className={cn(
                    "rounded-md border px-2 py-1.5 text-xs leading-snug",
                    col.accent === "cobalt"
                      ? "border-accent-strong/25 bg-accent-strong/5 text-text-primary"
                      : "border-border-subtle bg-surface-sunken text-text-secondary",
                  )}
                >
                  {note}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {flowNodes?.length ? (
        <div className="flex flex-col gap-2 rounded-lg border border-border-subtle bg-surface-elevated p-3">
          {flowTitle ? (
            <p className="text-xs font-medium text-text-muted">
              {flowTitle}
            </p>
          ) : null}
          <ol className="flex flex-wrap items-center gap-2">
            {flowNodes.map((item, i) => (
              <li key={item.label} className="flex items-center gap-2">
                <div className="flex flex-col gap-0.5">
                  <span
                    className={cn(
                      "inline-flex items-center rounded-md border px-2.5 py-1 text-xs font-medium",
                      item.kind === "decision"
                        ? "border-accent-strong/50 bg-accent-strong/10 text-accent-strong"
                        : item.kind === "end"
                          ? "border-border-strong bg-text-primary text-text-inverse"
                          : "border-border-subtle bg-surface text-text-primary",
                    )}
                  >
                    {item.label}
                  </span>
                  {item.branch ? (
                    <span className="text-[11px] text-text-muted">↳ {item.branch}</span>
                  ) : null}
                </div>
                {i < flowNodes.length - 1 ? (
                  <ArrowRight aria-hidden className="size-2 shrink-0 text-text-muted" />
                ) : null}
              </li>
            ))}
          </ol>
        </div>
      ) : null}

      <figcaption className="text-sm leading-relaxed text-text-secondary">
        {caption}
      </figcaption>
    </figure>
  )
}

/**
 * Low-fidelity structural wireframe blueprint showing layout zones and
 * hierarchy before high-fidelity visual design.
 */
export function WireframeBlueprint({
  title,
  caption,
  frames,
}: {
  title: string
  caption: string
  frames: {
    name: string
    role: string
    zones: { label: string; detail: string; span?: "full" | "half" }[]
  }[]
}) {
  return (
    <figure className="flex flex-col gap-3 rounded-xl border border-border-subtle bg-surface p-3 sm:p-5">
      <div className="flex flex-col gap-0.5">
        <span className="text-[11px] font-medium text-text-muted">
          Low-fidelity wireframes · Structure
        </span>
        <p className="font-display text-lg text-text-primary sm:text-xl">{title}</p>
      </div>

      <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
        {frames.map((frame) => (
          <div
            key={frame.name}
            className="flex flex-col gap-2 rounded-lg border border-dashed border-border-strong bg-surface-sunken/50 p-3"
          >
            <div className="flex items-center justify-between gap-2 border-b border-dashed border-border-strong pb-1.5">
              <span className="text-xs font-semibold text-text-primary">{frame.name}</span>
              <span className="text-[11px] text-text-muted">{frame.role}</span>
            </div>
            <div className="grid grid-cols-2 gap-1.5">
              {frame.zones.map((zone) => (
                <div
                  key={zone.label}
                  className={cn(
                    "flex flex-col gap-0.5 rounded-md border border-dashed border-border-strong bg-surface-elevated p-2",
                    zone.span === "full" ? "col-span-2" : "col-span-2 sm:col-span-1",
                  )}
                >
                  <span className="text-[11px] font-medium text-text-muted">
                    {zone.label}
                  </span>
                  <span className="text-xs leading-snug text-text-secondary">
                    {zone.detail}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <figcaption className="text-sm leading-relaxed text-text-secondary">
        {caption}
      </figcaption>
    </figure>
  )
}

