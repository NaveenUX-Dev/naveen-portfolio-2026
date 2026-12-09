"use client"

import { useEffect, useState } from "react"
import { cn } from "@/lib/utils"

interface IndexItem {
  slug: string
  number: string
  title: string
  statement: string
}

/** Contents list for the work stream; marks the project currently in view. */
export function ProjectIndex({ items }: { items: IndexItem[] }) {
  const [active, setActive] = useState(items[0]?.slug)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActive(entry.target.id.replace("moment-", ""))
          }
        }
      },
      // A band across the middle of the viewport decides what is "in view".
      { rootMargin: "-45% 0px -45% 0px" },
    )
    for (const item of items) {
      const el = document.getElementById(`moment-${item.slug}`)
      if (el) observer.observe(el)
    }
    return () => observer.disconnect()
  }, [items])

  return (
    <nav aria-label="Projects" className="hidden lg:block">
      <ol className="flex flex-col border-t border-border-subtle">
        {items.map((item) => {
          const isActive = item.slug === active
          return (
            <li key={item.slug} className="border-b border-border-subtle">
              <a
                href={`#moment-${item.slug}`}
                aria-current={isActive ? "true" : undefined}
                className="grid grid-cols-[3ch_1fr_auto] items-center gap-2 rounded-sm py-1 text-sm focus-ring"
              >
                <span className="tabular-nums text-text-muted">{item.number}</span>
                <span
                  className={cn(
                    "truncate transition-standard",
                    isActive ? "text-text-primary" : "text-text-secondary",
                  )}
                >
                  <span className="font-medium">{item.title}</span>
                  <span className="text-text-muted"> — {item.statement}</span>
                </span>
                <span
                  aria-hidden
                  className={cn(
                    "size-1 rounded-full transition-standard",
                    isActive ? "bg-accent-strong" : "bg-transparent",
                  )}
                />
              </a>
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
