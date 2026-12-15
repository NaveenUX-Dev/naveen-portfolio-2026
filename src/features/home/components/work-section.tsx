import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Kicker } from "@/components/common/rail-card"
import { ScrollMarquee } from "@/components/motion/scroll-marquee"
import { featuredProjects } from "@/config/projects"
import { LiveMoment } from "@/features/home/components/live-moment"
import { NameStrip } from "@/features/home/components/name-strip"
import { moments } from "@/features/home/moments"
import { cn } from "@/lib/utils"

/**
 * The work: an oversized "Work" line, the product-name band, then one card
 * per project. Each card pairs the claim, role, stack, and thumbnail with
 * its key moment as real UI moving through its states.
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
                className={cn(
                  "scroll-mt-4 overflow-hidden rounded-2xl border bg-surface-elevated",
                  project.flagship ? "border-accent-strong/40" : "border-border-subtle",
                )}
              >
                <div className="grid grid-cols-1 gap-4 p-3 sm:p-5 lg:grid-cols-[5fr_7fr] lg:gap-8">
                  <div className="flex flex-col gap-3 lg:justify-between lg:py-2">
                    <div className="flex flex-col gap-2">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <Kicker>
                          <span className="tabular-nums">{number}</span> / {project.industries.join(" · ")}
                        </Kicker>
                        {project.flagship ? (
                          <span className="rounded-full bg-accent-strong/10 px-1.5 py-0.5 text-xs font-medium text-accent-strong">
                            Flagship Case Study
                          </span>
                        ) : null}
                      </div>
                      <h3
                        id={`work-${project.slug}`}
                        className="text-3xl font-bold uppercase leading-[0.95] tracking-[-0.03em] sm:text-4xl"
                      >
                        {project.title}
                      </h3>
                      <p className="max-w-[34ch] font-display text-xl leading-snug text-text-primary sm:text-2xl">
                        {project.headline}
                      </p>
                      <p className="max-w-[44ch] text-sm leading-relaxed text-text-secondary">
                        {project.description}
                      </p>
                    </div>

                    <div className="flex flex-col gap-2">
                      {project.role ? (
                        <p className="text-xs font-medium uppercase tracking-wider text-text-muted">
                          Role: <span className="text-text-primary">{project.role}</span>
                        </p>
                      ) : null}

                      {project.technologies?.length ? (
                        <ul className="flex flex-wrap gap-1" aria-label="Technologies">
                          {project.technologies.map((tech) => (
                            <li
                              key={tech}
                              className="rounded-full border border-border-subtle bg-surface px-1.5 py-0.5 text-xs text-text-secondary"
                            >
                              {tech}
                            </li>
                          ))}
                        </ul>
                      ) : null}

                      {project.proof ? (
                        <p className="text-sm text-text-secondary">{project.proof}</p>
                      ) : null}

                      {project.coverImage ? (
                        <div className="relative mt-1 aspect-[16/9] w-full max-w-[260px] overflow-hidden rounded-lg border border-border-subtle bg-surface-sunken">
                          <Image
                            src={project.coverImage}
                            alt={project.coverAlt ?? `${project.title} preview`}
                            fill
                            sizes="260px"
                            className="object-cover"
                          />
                        </div>
                      ) : null}
                    </div>
                  </div>
                  <LiveMoment slug={project.slug} />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border-subtle px-3 py-1.5 sm:px-5">
                  <Kicker>{project.statement}</Kicker>
                  <Link
                    href={`/work/${project.slug}/`}
                    className="group inline-flex items-center gap-1 rounded-full bg-text-primary px-2 py-1 text-xs font-medium uppercase tracking-wider text-text-inverse transition-standard hover:bg-accent-strong focus-ring"
                  >
                    View Case Study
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
