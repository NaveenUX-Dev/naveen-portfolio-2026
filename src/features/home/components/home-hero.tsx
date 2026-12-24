/** One sentence on what I do; the first project follows on the same screen. */
export function HomeHero() {
  return (
    <section aria-labelledby="home-title" className="container-page flex flex-col gap-2 pt-4 sm:pt-6">
      <h1
        id="home-title"
        className="max-w-[24ch] text-4xl font-medium leading-[1.1] tracking-[-0.025em] sm:text-5xl lg:text-6xl"
      >
        I design AI products people can check, and I build them.
      </h1>
      <p className="max-w-[64ch] text-base leading-relaxed text-text-secondary">
        I&apos;m Naveen, a product designer at Shenll Technology in Chennai, with 4+ years across enterprise,
        healthcare and AI.
      </p>
    </section>
  )
}
