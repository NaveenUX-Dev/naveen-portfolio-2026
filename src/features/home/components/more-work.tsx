"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { stages } from "@/features/home/components/stages"
import { moreWork } from "@/features/home/home-content"
import { cn } from "@/lib/utils"

/** The other projects as a list; pointing at or tabbing to one previews it. */
export function MoreWork() {
  const [active, setActive] = useState(0)

  return (
    <div className="grid gap-4 lg:grid-cols-2 lg:gap-6">
      <div className="flex flex-col gap-2">
        <h2 className="text-2xl font-medium leading-tight">More work</h2>
        <ul className="border-t border-border-subtle">
          {moreWork.map(({ slug, title, line }, index) => (
            <li key={slug} className="border-b border-border-subtle">
              <Link
                href={`/work/${slug}`}
                onPointerEnter={() => setActive(index)}
                onFocus={() => setActive(index)}
                className="group flex items-center justify-between gap-2 py-2 focus-ring"
              >
                <span className="flex min-w-0 flex-col gap-0.5">
                  <span className="text-base font-medium">{title}</span>
                  <span className="text-sm text-text-secondary">{line}</span>
                </span>
                <ArrowRight
                  aria-hidden
                  strokeWidth={1.75}
                  className="size-2 shrink-0 text-text-muted transition-standard group-hover:text-text-primary"
                />
              </Link>
            </li>
          ))}
        </ul>
      </div>

      {/* Decorative: each row already says what the project is. */}
      <div
        aria-hidden
        className="relative hidden aspect-[3/2] overflow-hidden rounded-xl border border-border-subtle bg-surface-sunken lg:block"
      >
        {moreWork.map(({ slug, image }, index) => (
          <div
            key={slug}
            className={cn(
              "absolute inset-0 flex items-center justify-center transition-opacity duration-200",
              index === active ? "opacity-100" : "opacity-0",
            )}
          >
            {image ? (
              <Image src={image} alt="" fill sizes="560px" className="object-cover object-left-top" />
            ) : (
              <CodedPreview slug={slug} />
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

function CodedPreview({ slug }: { slug: string }) {
  const Stage = stages[slug]
  return <Stage step={3} />
}
