import { ArrowRight, ChevronDown } from "lucide-react"
import { ContentContainer } from "@/components/common/content-container"
import { hasCaseStudy } from "@/content/case-studies"
import {
  CaseStudyHero,
  CaseStudyLayout,
  NextProjectNavigation,
  ProjectOverview,
} from "@/features/case-study/components/case-study-primitives"
import { Callout, Chapter } from "@/features/case-study/components/chapter"
import {
  ChapterNav,
  ChapterProgress,
  type ChapterLink,
} from "@/features/case-study/components/chapter-nav"
import { StoryBlockView } from "@/features/case-study/components/story-block"
import type { StoryCaseStudy, StorySection } from "@/types/story-case-study"

/**
 * Renders a narrative case study. A server component: only the recovery demo
 * ships interactive JavaScript. Each rail entry is a group of sections, so
 * the rail stays short while the numbered sections keep their order.
 */
export function StoryCaseStudyPage({ study }: { study: StoryCaseStudy }) {
  const chapters: ChapterLink[] = study.groups.map(({ id, index, label }) => ({
    id,
    index,
    label,
  }))
  const showPrev = study.previousProject ? hasCaseStudy(study.previousProject.slug) : false
  const showNext = hasCaseStudy(study.nextProject.slug)
  const decisionIds = study.groups
    .flatMap((group) => group.sections)
    .filter((section) => section.variant === "decision")
    .map((section) => section.id)

  return (
    <>
      <ChapterProgress chapters={chapters} />

      <ContentContainer data-theme="linear" className="py-8 sm:py-12">
        <CaseStudyLayout
          title={study.eyebrow.split(" · ")[0]}
          sidebar={<ChapterNav chapters={chapters} />}
        >
          {study.groups.map((group, groupIndex) => (
            <div
              key={group.id}
              id={group.id}
              className="flex scroll-mt-12 flex-col gap-10 sm:gap-14"
            >
              {groupIndex === 0 ? <StoryHero study={study} /> : null}

              {group.sections.map((section) =>
                section.variant === "decision" ? (
                  <DecisionFrame
                    key={section.id}
                    section={section}
                    number={decisionIds.indexOf(section.id) + 1}
                  />
                ) : (
                  <StorySectionView key={section.id} section={section} />
                ),
              )}
            </div>
          ))}

          {study.process ? <FullProcess process={study.process} /> : null}

          {study.closingNote ? (
            <aside
              aria-labelledby="closing-note"
              className="flex max-w-[52ch] flex-col gap-2 rounded-lg border border-border-subtle bg-surface p-3 sm:p-4"
            >
              <h2 id="closing-note" className="text-xl leading-snug">
                {study.closingNote.heading}
              </h2>
              <p className="text-sm leading-relaxed text-text-secondary">
                {study.closingNote.body}
              </p>
            </aside>
          ) : null}

          <NextProjectNavigation
            previous={showPrev ? study.previousProject : undefined}
            next={showNext ? study.nextProject : undefined}
          />
        </CaseStudyLayout>
      </ContentContainer>
    </>
  )
}

function StorySectionView({
  section,
  className,
}: {
  section: StorySection
  className?: string
}) {
  return (
    <Chapter
      id={section.id}
      label={section.label}
      heading={section.heading}
      className={className}
    >
      <div className="flex flex-col gap-5">
        {section.blocks.map((block, blockIndex) => (
          <StoryBlockView key={blockIndex} block={block} />
        ))}
      </div>
    </Chapter>
  )
}

/**
 * The longer working material. A native disclosure: it needs no JavaScript,
 * and the content stays in the page for search and find-in-page.
 */
function FullProcess({ process }: { process: NonNullable<StoryCaseStudy["process"]> }) {
  return (
    <details className="group border-t border-border-subtle pt-4">
      <summary className="flex w-fit cursor-pointer list-none items-center gap-1 rounded-md border border-border-strong bg-surface px-2 py-1 text-base text-text-primary transition-standard hover:bg-surface-elevated focus-ring [&::-webkit-details-marker]:hidden">
        {process.label}
        <ChevronDown
          aria-hidden
          className="size-2 group-open:rotate-180"
          strokeWidth={1.5}
        />
      </summary>
      <p className="mt-2 max-w-[56ch] text-sm leading-relaxed text-text-secondary">
        {process.description}
      </p>
      <div className="mt-5 flex flex-col gap-10 sm:gap-14">
        {process.sections.map((section) => (
          <StorySectionView key={section.id} section={section} />
        ))}
      </div>
    </details>
  )
}

/**
 * The case study's centrepiece: each major decision sits on its own ground
 * with its ordinal set large, so a scanning reader finds all of them.
 */
function DecisionFrame({
  section,
  number,
}: {
  section: StorySection
  number: number
}) {
  return (
    <div className="relative overflow-hidden rounded-xl bg-surface px-3 py-4 ring-1 ring-border-subtle sm:px-6 sm:py-6">
      <span
        aria-hidden
        className="pointer-events-none absolute right-6 top-2 hidden font-display text-8xl leading-none text-border-strong sm:block"
      >
        {number}
      </span>
      <StorySectionView section={section} className="relative border-t-0 pt-0" />
    </div>
  )
}

function StoryHero({ study }: { study: StoryCaseStudy }) {
  return (
    <header className="flex flex-col gap-5 sm:gap-6">
      <CaseStudyHero
        eyebrow={study.eyebrow}
        title={study.title}
        subtitle={study.subtitle}
        intro={study.intro}
        coverImage={study.cover?.src}
        coverAlt={study.cover?.alt}
        coverLabel={study.cover?.label}
        published={study.published}
        updated={study.updated}
      />

      {study.question ? (
        <Callout>
          <span className="mb-1 block font-sans text-sm text-text-secondary">
            {study.question.label}
          </span>
          {study.question.text}
        </Callout>
      ) : null}

      {study.factsHeading ? (
        <section aria-labelledby="in-short" className="flex flex-col gap-2">
          <h2 id="in-short" className="font-sans text-sm text-text-secondary">
            {study.factsHeading}
          </h2>
          <ProjectOverview facts={study.facts} />
        </section>
      ) : (
        <ProjectOverview facts={study.facts} />
      )}

      {/* The one-minute scan path: each decision jumps to its section. */}
      <section aria-labelledby="key-decisions" className="flex flex-col gap-2">
        <h2
          id="key-decisions"
          className="font-sans text-sm text-text-secondary"
        >
          {study.keyDecisions.heading}
        </h2>
        <ol className="grid grid-cols-1 gap-2 sm:grid-cols-3">
          {study.keyDecisions.items.map((item) => (
            <li key={item.target}>
              <a
                href={`#${item.target}`}
                className="group flex h-full flex-col gap-2 rounded-lg border border-border-subtle bg-surface p-3 transition-standard hover:border-border-strong focus-ring"
              >
                <span className="font-display text-lg leading-snug text-text-primary">
                  {item.text}
                </span>
                <span className="mt-auto inline-flex items-center gap-1 text-sm text-text-secondary">
                  Read decision
                  <ArrowRight
                    aria-hidden
                    className="size-2 transition-standard group-hover:translate-x-1"
                    strokeWidth={1.5}
                  />
                </span>
              </a>
            </li>
          ))}
        </ol>
      </section>
    </header>
  )
}
