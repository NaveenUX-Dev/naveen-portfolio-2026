import Link from "next/link"
import { ContentContainer } from "@/components/common/content-container"
import { profile } from "@/content/profile"

/**
 * Proof directly under the hero: a few verified results, each linking to the
 * case study that backs it. A quiet row with hairlines, not stat cards.
 */
export function ImpactStrip() {
  return (
    <section aria-labelledby="impact-title" className="bg-background pb-10 sm:pb-12">
      <ContentContainer>
        <h2 id="impact-title" className="font-sans text-sm text-text-secondary">
          Impact
        </h2>

        <ul className="mt-3 grid grid-cols-2 border-t border-border-subtle lg:grid-cols-4 lg:border-b">
          {profile.impact.map((item) => (
            <li
              key={item.label}
              className="border-b border-border-subtle odd:border-r odd:pr-3 even:pl-3 lg:border-b-0 lg:border-r lg:px-3 lg:first:pl-0 lg:last:border-r-0 lg:last:pr-0"
            >
              <Link
                href={item.source.href}
                className="group flex h-full flex-col gap-1 py-3 transition-standard focus-ring"
              >
                <span className="font-serif text-3xl leading-none tabular-nums text-text-primary sm:text-4xl">
                  {item.value}
                </span>
                <span className="text-sm text-text-secondary">{item.label}</span>
                <span className="mt-auto pt-1 text-xs text-text-muted transition-standard group-hover:text-accent-strong">
                  {item.source.label}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </ContentContainer>
    </section>
  )
}
