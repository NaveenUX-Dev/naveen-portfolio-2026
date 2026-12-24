import Image from "next/image"
import { ArrowUpRight } from "lucide-react"
import { LiveMoment } from "@/features/home/components/live-moment"

/** One Dopamint flow twice: the wireframe, and the same steps in code. */
export function DesignToCode() {
  return (
    <section aria-labelledby="build-title" className="container-page flex flex-col gap-4">
      <div className="flex flex-col gap-1">
        <h2 id="build-title" className="text-2xl font-medium leading-tight sm:text-4xl">
          I design it, then I build it.
        </h2>
        <p className="max-w-[64ch] text-base leading-relaxed text-text-secondary">
          The same Dopamint flow as a wireframe and in React. The second one is running on this page, so try
          the steps.
        </p>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <figure className="flex flex-col gap-2">
          <div className="flex items-center justify-center overflow-hidden rounded-xl border border-border-subtle bg-white p-2 sm:aspect-[16/10]">
            <Image
              src="/images/projects/dopamint-wireframe.webp"
              width={1600}
              height={1200}
              alt="Dopamint wireframe: the user's message, the assistant's reading of it, then an action preview with Reject, Edit and Approve buttons."
              sizes="(min-width: 1024px) 560px, 100vw"
              className="size-full object-contain"
            />
          </div>
          <figcaption className="text-sm text-text-secondary">
            Wireframe: the user sees every detail before approving.
          </figcaption>
        </figure>
        <LiveMoment slug="dopamint" />
      </div>

      <a
        href="/studio/"
        className="inline-flex h-5 w-fit items-center gap-1 rounded-full border border-border-subtle bg-surface pl-0.5 pr-2 text-sm font-medium transition-standard hover:border-border-strong focus-ring"
      >
        <span className="relative block h-4 w-6 overflow-hidden rounded-full bg-surface-sunken">
          <Image src="/studio/assets/room.webp" alt="" fill sizes="48px" className="object-cover" />
        </span>
        Step into my 3D studio
        <ArrowUpRight aria-hidden className="size-2 text-text-secondary" strokeWidth={1.75} />
      </a>
    </section>
  )
}
