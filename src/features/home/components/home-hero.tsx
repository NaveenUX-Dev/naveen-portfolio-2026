import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"

/**
 * A quiet opening screen: one sentence about who I am, one about where I
 * work, the 3D studio, and the site's ✱ mark as the way down to the work.
 */
export function HomeHero() {
  return (
    <section
      aria-labelledby="home-title"
      className="container-page flex min-h-[min(calc(100svh-80px),820px)] flex-col items-center justify-center gap-3 py-8 text-center"
    >
      <h1
        id="home-title"
        className="max-w-[24ch] text-[clamp(2.25rem,5vw,4.25rem)] font-medium leading-[1.1] tracking-[-0.025em]"
      >
        I&apos;m Naveen, a product designer who builds what he designs.
      </h1>
      <p className="max-w-[60ch] text-balance text-base leading-relaxed text-text-secondary sm:text-xl sm:leading-relaxed">
        4+ years designing enterprise, healthcare and AI products, from conversational interfaces to design
        systems, with hands-on React and Next.js work. At Shenll Technology in Chennai, I lead product design for{" "}
        <Link
          href="/work/shenll-hrms"
          className="whitespace-nowrap text-text-primary underline decoration-border-strong underline-offset-4 transition-standard hover:decoration-current focus-ring"
        >
          an HR platform
        </Link>
        .
      </p>
      <StudioEntry />
      <Link
        href="/#work"
        className="group mt-3 flex flex-col items-center gap-1.5 text-sm font-medium text-text-secondary transition-standard hover:text-text-primary focus-ring"
      >
        <Mark />
        See the work
      </Link>
    </section>
  )
}

/** The personal signature: the 3D studio, where the monitor opens the work. */
function StudioEntry() {
  return (
    <a
      href="/studio/"
      className="mt-1 inline-flex h-5 items-center gap-1 rounded-full border border-border-subtle bg-surface pl-0.5 pr-2 text-sm font-medium text-text-primary transition-standard hover:border-border-strong focus-ring"
    >
      <span className="relative block h-4 w-6 overflow-hidden rounded-full bg-surface-sunken">
        <Image src="/studio/assets/room.webp" alt="" fill sizes="48px" className="object-cover" />
      </span>
      Step into my 3D studio
      <ArrowUpRight aria-hidden className="size-2 text-text-secondary" strokeWidth={1.75} />
    </a>
  )
}

/** The site's ✱, drawn as three rounded bars. Turns once on load, and on hover. */
function Mark() {
  return (
    <svg
      viewBox="0 0 64 64"
      aria-hidden
      fill="currentColor"
      className="size-7 text-text-primary transition-transform duration-500 group-hover:rotate-60 motion-safe:animate-[mark-turn_1.2s_var(--ease-emphasized)]"
    >
      {[0, 60, 120].map((angle) => (
        <rect key={angle} x="24" y="2" width="16" height="60" rx="8" transform={`rotate(${angle} 32 32)`} />
      ))}
    </svg>
  )
}
