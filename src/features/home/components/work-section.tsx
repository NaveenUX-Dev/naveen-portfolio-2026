import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Kicker } from "@/components/common/rail-card"
import { ScrollMarquee } from "@/components/motion/scroll-marquee"
import { featuredProjects } from "@/config/projects"
import { LiveMoment } from "@/features/home/components/live-moment"
import { NameStrip } from "@/features/home/components/name-strip"
import { moments } from "@/features/home/moments"

/**
 * The work: an oversized "Work" line, the product-name band, then one card
 * per project. Each card pairs the claim with its key moment as real UI
 * moving through its states.
 */
export function WorkSection() {
  const items = featuredProjects.filter((project) => moments[project.slug])

  return (
    <section id="work" aria-labelledby="work-title" className="scroll-mt-4 flex flex-col gap-4">
      <div className="container-page">
        <div className="overflow-hidden rounded-2xl border border-border-subtle bg-surface-elevated">
          <NameStrip />
          <h2 id="work-title" className="m-0">
            <span className="sr-only">Selected work</span>
            <ScrollMarquee distance={30} className="py-2 sm:py-3">
              <span
                aria-hidden
                className="-ml-[0.06em] block text-[clamp(4.5rem,15vw,12rem)] font-bold uppercase leading-[0.84] tracking-[-0.045em]"
              >
                Work <span className="font-normal">✱</span>{" "}
                <span className="text-text-muted">Selected</span>{" "}
                <span className="font-normal">✱</span> Work
              </span>
            </ScrollMarquee>
          </h2>
        </div>
      </div>

      <div className="container-page flex flex-col gap-4">
        {items.map((project, index) => {
          const number = String(index + 1).padStart(2, "0")
          return (
              <article
                key={project.slug}
                id={`moment-${project.slug}`}
                aria-labelledby={`work-${project.slug}`}
                className="scroll-mt-4 overflow-hidden rounded-2xl border border-border-subtle bg-surface-elevated"
              >
                <div className="grid grid-cols-1 gap-4 p-3 sm:p-5 lg:grid-cols-[5fr_7fr] lg:gap-8">
                  <div className="flex flex-col gap-3 lg:justify-between lg:py-2">
                    <div className="flex flex-col gap-2">
                      <Kicker>
                        <span className="tabular-nums">{number}</span> / {project.industries.join(" · ")}
                      </Kicker>
                      <h3
                        id={`work-${project.slug}`}
                        className="text-3xl font-bold uppercase leading-[0.95] tracking-[-0.03em] sm:text-4xl"
                      >
                        {project.title}
                      </h3>
                      <p className="max-w-[34ch] font-display text-xl leading-snug text-text-secondary sm:text-2xl">
                        {project.headline}
                      </p>
                    </div>
                    {project.proof ? (
                      <p className="text-sm text-text-secondary">{project.proof}</p>
                    ) : null}
                  </div>
                  <LiveMoment slug={project.slug} />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border-subtle px-3 py-1.5 sm:px-5">
                  <Kicker>{project.statement}</Kicker>
                  <Link
                    href={`/work/${project.slug}/`}
                    className="group inline-flex items-center gap-1 rounded-full bg-text-primary px-2 py-1 text-xs font-medium uppercase tracking-wider text-text-inverse transition-standard hover:bg-accent-strong focus-ring"
                  >
                    Case study {number}
                    <span className="sr-only">: {project.title}</span>
                    <ArrowRight
                      aria-hidden
                      className="size-2 transition-standard group-hover:translate-x-0.5"
                      strokeWidth={1.75}
                    />
                  </Link>
                </div>
              </article>
          )
        })}
      </div>
    </section>
  )
}
