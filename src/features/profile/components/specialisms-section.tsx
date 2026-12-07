import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { ContentContainer } from "@/components/common/content-container"
import { profile } from "@/content/profile"

/**
 * What I do: the four specialisms from content/profile.ts, each pointing at
 * the case-study section that evidences it. Facts only, no capability tags.
 */
export function SpecialismsSection() {
  return (
    <section
      aria-labelledby="specialisms-title"
      className="border-t border-border-subtle bg-background py-12 sm:py-16"
    >
      <ContentContainer className="grid grid-cols-1 gap-8 lg:grid-cols-[5fr_7fr] lg:gap-12">
        <div className="flex flex-col gap-3">
          <h2 id="specialisms-title" className="text-3xl leading-title sm:text-4xl">
            What I do
          </h2>
          <p className="max-w-[44ch] text-pretty text-base leading-relaxed text-text-secondary sm:text-lg">
            {profile.summary[0]}
          </p>
          <Link
            href="/about"
            className="group mt-1 inline-flex w-fit items-center gap-1 rounded-sm text-sm font-medium text-text-primary focus-ring"
          >
            Experience, education and how I work
            <ArrowRight
              aria-hidden
              className="size-2 transition-standard group-hover:translate-x-0.5"
              strokeWidth={1.75}
            />
          </Link>
        </div>

        <ul className="grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2">
          {profile.specialisms.map((item) => (
            <li
              key={item.name}
              className="flex flex-col gap-1 border-t border-border-strong pt-3"
            >
              <h3 className="font-display text-xl leading-snug">{item.name}</h3>
              <p className="text-pretty text-sm leading-relaxed text-text-secondary">
                {item.detail}
              </p>
              <Link
                href={item.evidence.href}
                className="mt-1 w-fit text-sm text-accent-strong underline decoration-current/30 underline-offset-4 transition-standard hover:decoration-current focus-ring"
              >
                See it in {item.evidence.label}
              </Link>
            </li>
          ))}
        </ul>
      </ContentContainer>
    </section>
  )
}
