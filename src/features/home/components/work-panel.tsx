import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import type { PanelTone, WorkPanelContent } from "@/features/home/home-content"
import { cn } from "@/lib/utils"

const toneClass: Record<PanelTone, string> = {
  mint: "bg-panel-mint",
  sky: "bg-panel-sky",
  lilac: "bg-panel-lilac",
}

/** One project as a coloured panel: a line of text over a large real screen. */
export function WorkPanel({ project, wide = false }: { project: WorkPanelContent; wide?: boolean }) {
  const { slug, title, line, status, tone, image } = project

  return (
    <article
      className={cn(
        "group relative flex flex-col gap-3 overflow-hidden rounded-xl px-2 pt-3 sm:px-4 sm:pt-4",
        toneClass[tone],
      )}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="flex min-w-0 flex-col gap-0.5">
          <h3 className="text-2xl font-medium leading-tight">
            {/* The link covers the panel, so the whole project is one target. */}
            <Link
              href={`/work/${slug}`}
              className="after:absolute after:inset-0 after:rounded-xl focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:-outline-offset-4 focus-visible:after:outline-text-primary"
            >
              {title}
            </Link>
          </h3>
          <p className="max-w-[48ch] text-base leading-normal">{line}</p>
          <p className="text-sm leading-normal text-text-secondary">{status}</p>
        </div>
        <span
          aria-hidden
          className="flex size-5 shrink-0 items-center justify-center rounded-full bg-surface-elevated text-text-primary transition-standard group-hover:bg-text-primary group-hover:text-text-inverse"
        >
          <ArrowRight className="size-2" strokeWidth={1.75} />
        </span>
      </div>

      <div
        className={cn(
          "mt-auto overflow-hidden rounded-t-md border border-b-0 border-border-subtle",
          wide ? "aspect-[4/3] sm:aspect-[2/1]" : "aspect-[4/3]",
        )}
      >
        <Image
          src={image.src}
          width={image.width}
          height={image.height}
          alt={image.alt}
          loading={wide ? "eager" : "lazy"}
          fetchPriority={wide ? "high" : undefined}
          sizes={wide ? "(min-width: 1280px) 1088px, 100vw" : "(min-width: 1024px) 512px, 100vw"}
          className={cn(
            "size-full object-cover",
            // On phones, zoom in on the confirmation card instead of shrinking it.
            wide
              ? "origin-[53%_42%] scale-170 object-[55%_0%] sm:scale-100 sm:object-top"
              : "object-center",
            // Dense desktop screens show their top-left part, large enough to read.
            image.zoom && "origin-top-left scale-160",
          )}
        />
      </div>
    </article>
  )
}
