import Image from "next/image"
import Link from "next/link"
import { ArrowRight, ArrowUpRight } from "lucide-react"
import { Kicker, RailCard } from "@/components/common/rail-card"
import { siteConfig } from "@/config/site"

export function AboutCard() {
  return (
    <div className="container-page">
      <RailCard label="About" aria-labelledby="about-title">
        <div className="grid grid-cols-1 gap-4 p-3 sm:p-5 lg:grid-cols-[4fr_8fr] lg:gap-8 lg:p-8">
          <div className="flex flex-col gap-3">
            <Kicker>[+] A bit more about me</Kicker>
            <h2 id="about-title" className="sr-only">
              About
            </h2>
          </div>

          <div className="flex flex-col gap-4">
            <p className="max-w-[40ch] text-pretty font-display text-2xl leading-snug sm:text-3xl">
              Hey, I&apos;m <strong className="font-semibold">{siteConfig.name}</strong>, an AI Product
              Designer &amp; Design Engineer in Chennai, India.{" "}
              <span className="text-text-secondary">
                I design and build AI-powered SaaS, conversational interfaces, and design systems.
              </span>
            </p>
            <p className="max-w-[60ch] text-base leading-relaxed text-text-secondary">
              {siteConfig.intro}
            </p>

            <div className="flex flex-wrap items-center gap-2">
              <Link
                href="/about"
                className="group inline-flex items-center gap-1 rounded-full bg-text-primary px-2.5 py-1 text-xs font-medium uppercase tracking-wider text-text-inverse transition-standard hover:bg-accent-strong focus-ring"
              >
                More about me
                <ArrowRight aria-hidden className="size-2 transition-standard group-hover:translate-x-0.5" strokeWidth={1.75} />
              </Link>
              <StudioEntry />
            </div>
          </div>
        </div>
      </RailCard>
    </div>
  )
}

/** The personal signature: the 3D studio, where the monitor opens the work. */
function StudioEntry() {
  return (
    <a
      href="/studio/"
      className="group inline-flex items-center gap-1.5 rounded-full border border-border-subtle bg-surface py-0.5 pl-0.5 pr-2 transition-standard hover:border-border-strong focus-ring"
    >
      <span className="relative block h-4 w-6 overflow-hidden rounded-full bg-surface-sunken">
        <Image src="/studio/assets/room.webp" alt="" fill sizes="48px" className="object-cover" />
      </span>
      <span className="text-xs font-medium uppercase tracking-wider text-text-primary">
        Step into my 3D studio
      </span>
      <ArrowUpRight
        aria-hidden
        className="size-2 text-text-secondary transition-standard group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
        strokeWidth={1.75}
      />
    </a>
  )
}
