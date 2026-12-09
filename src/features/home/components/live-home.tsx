import Image from "next/image"
import Link from "next/link"
import { ArrowRight, ArrowUpRight } from "lucide-react"
import { featuredProjects } from "@/config/projects"
import { siteConfig, socialLinks } from "@/config/site"
import { LiveMoment } from "@/features/home/components/live-moment"
import { ProjectIndex } from "@/features/home/components/project-index"
import { moments } from "@/features/home/moments"

/**
 * "Live states" home: a fixed intro on the left, a stream of products on the
 * right. Each product shows its key moment as real UI moving through its
 * states. Cobalt is reserved for whatever is live right now.
 */
export function LiveHome() {
  const items = featuredProjects.filter((project) => moments[project.slug])

  return (
    <div className="container-page grid grid-cols-1 gap-8 pb-12 lg:grid-cols-[5fr_7fr] lg:gap-12">
      <aside className="flex flex-col gap-6 lg:sticky lg:top-0 lg:h-dvh lg:justify-between lg:gap-4 lg:py-6">
        <div className="flex flex-col gap-4 pt-8 lg:pt-0">
          <p className="text-sm text-text-secondary">
            {siteConfig.name} · Product Designer &amp; Builder · Chennai, India
          </p>

          <h1 className="text-4xl leading-display xs:text-5xl sm:text-6xl lg:text-5xl">
            Messy workflows.
            <br />
            <span className="text-text-secondary">Clear states.</span>
            <br />
            Shipped in code.
          </h1>

          <p className="max-w-[52ch] text-base leading-relaxed text-text-secondary">
            {siteConfig.intro}
          </p>
        </div>

        <ProjectIndex
          items={items.map((project, index) => ({
            slug: project.slug,
            number: String(index + 1).padStart(2, "0"),
            title: project.title,
            statement: project.statement,
          }))}
        />

        <div className="flex flex-col gap-3">
          <StudioEntry />
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
            <a
              href={`mailto:${siteConfig.email}`}
              className="rounded-sm font-medium text-text-primary underline-offset-4 hover:underline focus-ring"
            >
              {siteConfig.email}
            </a>
            {socialLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noreferrer"
                className="rounded-sm text-text-secondary transition-standard hover:text-text-primary focus-ring"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </aside>

      <section id="work" aria-label="Work" className="scroll-mt-10 flex flex-col gap-12 lg:gap-16 lg:py-8">
        {items.map((project, index) => (
          <article
            key={project.slug}
            id={`moment-${project.slug}`}
            className="scroll-mt-8 flex flex-col gap-3"
          >
            <LiveMoment slug={project.slug} />

            <div className="grid grid-cols-1 gap-2 sm:grid-cols-[1fr_auto] sm:items-baseline">
              <h2 className="font-sans text-sm font-medium text-text-primary">
                <span className="mr-1 text-text-muted tabular-nums">
                  {String(index + 1).padStart(2, "0")}
                </span>
                {project.title}
              </h2>
              <p className="text-sm text-text-muted">
                {project.industries.join(" · ")}
              </p>
            </div>

            <p className="max-w-[34ch] font-display text-2xl leading-title text-text-primary sm:text-3xl">
              {project.headline}
            </p>
            {project.proof ? (
              <p className="text-sm text-text-secondary">{project.proof}</p>
            ) : null}
            <Link
              href={`/work/${project.slug}/`}
              className="group inline-flex w-fit items-center gap-1 rounded-sm text-sm font-medium text-text-primary focus-ring"
            >
              View case study
              <ArrowRight
                aria-hidden
                className="size-2 transition-standard group-hover:translate-x-0.5"
                strokeWidth={1.75}
              />
            </Link>
          </article>
        ))}
      </section>
    </div>
  )
}

/** The personal signature: the 3D studio, where the monitor opens the work. */
function StudioEntry() {
  return (
    <a
      href="/studio/index.html"
      className="group grid grid-cols-[auto_1fr_auto] items-center gap-2 rounded-lg border border-border-subtle bg-surface p-1 pr-2 transition-standard hover:border-border-strong focus-ring"
    >
      <span className="relative block h-6 w-10 overflow-hidden rounded-sm bg-surface-sunken">
        <Image
          src="/studio/assets/room.webp"
          alt=""
          fill
          sizes="80px"
          className="object-cover"
        />
      </span>
      <span className="flex flex-col">
        <span className="text-sm font-medium text-text-primary">
          Step into my studio
        </span>
        <span className="text-sm text-text-muted">
          A 3D room. Dive through the monitor into the work.
        </span>
      </span>
      <ArrowUpRight
        aria-hidden
        className="size-2 text-text-secondary transition-standard group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
        strokeWidth={1.75}
      />
    </a>
  )
}
