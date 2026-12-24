import { Newsreader } from "next/font/google"
import { heroTags } from "@/features/home/home-content"
import { cn } from "@/lib/utils"

/** Italic serif for the few words in the hero that carry the meaning. */
const accent = Newsreader({ subsets: ["latin"], style: "italic", display: "swap" })

const tagStyles = [
  "bg-panel-mint -rotate-1",
  "bg-panel-sky rotate-1",
  "bg-panel-lilac -rotate-1",
]

/** A greeting, how I think and what I make; the first project follows on the same screen. */
export function HomeHero() {
  const accentClass = cn(accent.className, "font-normal leading-none")

  return (
    <section aria-labelledby="home-title" className="container-page flex flex-col gap-2 pt-3 sm:pt-4">
      <p className="text-2xl leading-tight">
        Hi, I’m <span className={cn(accentClass, "rounded-sm bg-panel-mint px-1")}>Naveen</span>
      </p>
      <h1
        id="home-title"
        className="max-w-[30ch] text-4xl font-medium leading-[1.1] tracking-[-0.025em] sm:text-5xl lg:text-6xl"
      >
        A product designer who <em className={accentClass}>solves complex problems</em> and builds{" "}
        <em className={accentClass}>AI products</em>.
      </h1>
      <p className="max-w-[64ch] text-base leading-relaxed text-text-secondary">
        I’m naturally curious about emerging technologies, new ideas and innovative ways to make things better. I combine creative thinking, data-driven decisions and human-centred design to turn complex problems into intuitive experiences that make people’s lives easier.
      </p>
      <ul aria-label="How I work" className="flex flex-wrap gap-1.5 pb-1">
        {heroTags.map((tag, index) => (
          <li
            key={tag}
            className={cn("rounded-sm px-1.5 py-0.5 text-sm leading-normal", tagStyles[index % tagStyles.length])}
          >
            {tag}
          </li>
        ))}
      </ul>
    </section>
  )
}
