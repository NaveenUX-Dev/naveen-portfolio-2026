import { ArrowRight, Link2 } from "lucide-react"
import { ContentContainer } from "@/components/common/content-container"
import { ButtonLink } from "@/components/ui/button"
import { siteConfig } from "@/config/site"
import { HeroRise } from "@/features/hero/components/hero-rise"
import { heroContent } from "@/features/hero/hero-content"

/**
 * The home hero: who, what kind of work, where to see it. Kept short so the
 * first case study starts inside the first viewport and the work leads.
 */
export function HeroSection() {
  const { label, primaryAction, secondaryAction } = heroContent

  return (
    <section aria-labelledby="hero-title" className="bg-background">
      <ContentContainer className="flex flex-col items-start gap-3 pb-8 pt-8 sm:pb-10 sm:pt-10 lg:pt-12">
        <HeroRise order={0}>
          <p className="inline-flex items-center gap-1 text-sm text-text-secondary">
            <span aria-hidden className="size-1 rounded-full bg-accent-strong" />
            {label}
          </p>
        </HeroRise>

        <HeroRise order={1}>
          <h1
            id="hero-title"
            className="text-4xl leading-display xs:text-5xl sm:text-6xl lg:text-7xl"
          >
            {siteConfig.greeting}
          </h1>
        </HeroRise>

        <HeroRise order={2}>
          <p className="max-w-[42ch] text-balance font-serif text-xl leading-snug text-text-primary sm:text-2xl lg:text-3xl">
            {siteConfig.headline}
          </p>
        </HeroRise>

        <HeroRise order={3}>
          <p className="max-w-[56ch] text-pretty text-base leading-relaxed text-text-secondary sm:text-lg">
            {siteConfig.intro}
          </p>
        </HeroRise>

        <HeroRise order={4} className="mt-2 flex flex-wrap gap-2">
          <ButtonLink href={primaryAction.href} className="group">
            {primaryAction.label}
            <ArrowRight
              aria-hidden
              className="size-2 transition-standard group-hover:translate-x-0.5"
              strokeWidth={1.75}
            />
          </ButtonLink>
          <ButtonLink href={secondaryAction.href} variant="secondary">
            {secondaryAction.label}
            <Link2 aria-hidden className="size-2" strokeWidth={1.75} />
          </ButtonLink>
        </HeroRise>
      </ContentContainer>
    </section>
  )
}
