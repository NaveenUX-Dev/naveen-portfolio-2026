import { ScrollMarquee } from "@/components/motion/scroll-marquee"
import { siteConfig } from "@/config/site"
import { HeroScreens } from "@/features/home/components/hero-screens"

/**
 * Three small uppercase lines, then one card: the name as an oversized line
 * that bleeds off both edges, over a tilted wall of real product screens.
 */
export function HomeHero() {
  return (
    <section aria-labelledby="home-title" className="container-page flex flex-col gap-3 pt-4 sm:pt-6">
      <div className="flex flex-col text-xs font-medium uppercase leading-relaxed tracking-wider text-text-secondary sm:text-sm">
        <p>Product Strategy · UX Architecture · Conversational AI · React &amp; Next.js</p>
        <p>
          I&apos;m <span className="text-text-primary">{siteConfig.name}</span>, {siteConfig.role}
        </p>
        <p>Chennai, India · Scroll for the work ↓</p>
      </div>

      <div className="overflow-hidden rounded-2xl border border-border-subtle bg-surface-elevated">
        <h1 id="home-title" className="m-0">
          <span className="sr-only">
            {siteConfig.name}, {siteConfig.role}
          </span>
          {/* Slides from the first scroll until the line reaches the top of the screen,
              ending with "Designer" in view. */}
          <ScrollMarquee start={0} end="top top" fit className="pt-2 sm:pt-3">
            <span
              aria-hidden
              className="-ml-[0.06em] block text-[clamp(4.5rem,15vw,12rem)] font-bold uppercase leading-[0.84] tracking-[-0.045em]"
            >
              Naveen <span className="font-normal">✱</span>{" "}
              <span className="text-text-muted">AI Product Designer</span>
            </span>
          </ScrollMarquee>
        </h1>
        <HeroScreens />
      </div>
    </section>
  )
}
