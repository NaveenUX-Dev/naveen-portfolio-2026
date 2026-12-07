import { ContentContainer } from "@/components/common/content-container"
import { profile } from "@/content/profile"

/**
 * How I work: the four-step loop from the HRMS case study. Numbered because
 * the order is the point.
 */
export function HowIWork() {
  return (
    <section
      aria-labelledby="how-i-work-title"
      className="border-t border-border-subtle bg-background py-12 sm:py-16"
    >
      <ContentContainer className="flex flex-col gap-6 sm:gap-8">
        <h2 id="how-i-work-title" className="text-3xl leading-title sm:text-4xl">
          How I work
        </h2>

        <ol className="grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-4">
          {profile.process.map((step, index) => (
            <li
              key={step.title}
              className="flex flex-col gap-1 border-t border-border-strong pt-3"
            >
              <span className="text-sm tabular-nums text-accent-strong">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="font-display text-xl leading-snug">{step.title}</h3>
              <p className="text-pretty text-sm leading-relaxed text-text-secondary">
                {step.detail}
              </p>
            </li>
          ))}
        </ol>
      </ContentContainer>
    </section>
  )
}
