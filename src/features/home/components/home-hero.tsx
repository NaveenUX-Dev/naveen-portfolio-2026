import Link from "next/link"

/**
 * A quiet opening screen: one sentence about who I am, one about where I
 * work, and the site's ✱ mark as the way down to the work.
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
      <p className="max-w-[56ch] text-base leading-relaxed text-text-secondary sm:text-xl sm:leading-relaxed">
        4+ years designing enterprise, healthcare and AI products, with hands-on React and Next.js work.
        At Shenll Technology in Chennai, I lead product design for{" "}
        <Link
          href="/work/shenll-hrms"
          className="text-text-primary underline decoration-border-strong underline-offset-4 transition-standard hover:decoration-current focus-ring"
        >
          an HR platform
        </Link>
        .
      </p>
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
