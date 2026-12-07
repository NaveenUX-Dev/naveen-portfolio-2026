import Image from "next/image";
import { ArrowRight, Mail } from "lucide-react";
import { ContentContainer } from "@/components/common/content-container";
import { ButtonLink } from "@/components/ui/button";
import { siteConfig } from "@/config/site";
import { about } from "@/content/about";
import { HeroRise } from "@/features/hero/components/hero-rise";
import { heroContent } from "@/features/hero/hero-content";

/**
 * The home hero: who, what kind of work, where to see it. Kept short so the
 * first case study starts inside the first viewport and the work leads.
 */
export function HeroSection() {
  const { label, primaryAction, secondaryAction } = heroContent;

  return (
    <section aria-labelledby="hero-title" className="bg-background">
      <ContentContainer className="grid grid-cols-1 items-center gap-8 pb-8 pt-8 sm:pb-10 sm:pt-10 lg:grid-cols-[7fr_4fr] lg:gap-12 lg:pt-12">
        <div className="flex flex-col items-start gap-3">
          <HeroRise order={0}>
            <h1
              id="hero-title"
              className="max-w-[18ch] text-balance text-4xl leading-display xs:text-5xl sm:text-6xl lg:text-7xl"
            >
              {siteConfig.headline}
            </h1>
          </HeroRise>

          <HeroRise order={1}>
            <p className="text-base font-medium text-text-primary sm:text-lg">
              {label}
            </p>
          </HeroRise>

          <HeroRise order={2}>
            <p className="max-w-[60ch] text-pretty text-base leading-relaxed text-text-secondary sm:text-lg">
              {siteConfig.intro}
            </p>
          </HeroRise>

          <HeroRise order={3} className="mt-2 flex flex-wrap gap-2">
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
              <Mail aria-hidden className="size-2" strokeWidth={1.75} />
            </ButtonLink>
          </HeroRise>
        </div>

        {/* Desktop only: on phones the photo would push the work below the fold. */}
        <HeroRise order={2} className="hidden lg:block">
          <div className="relative aspect-[3/4] w-full overflow-hidden rounded-lg border border-border-subtle bg-surface-sunken">
            <Image
              src={about.portrait.src}
              alt={about.portrait.alt}
              fill
              priority
              sizes="(min-width: 1024px) 30vw, 0px"
              className="object-cover"
            />
          </div>
        </HeroRise>
      </ContentContainer>
    </section>
  );
}
