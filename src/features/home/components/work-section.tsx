import { MoreWork } from "@/features/home/components/more-work"
import { WorkPanel } from "@/features/home/components/work-panel"
import { workPanels } from "@/features/home/home-content"

/** Three large projects, then the rest as a list. */
export function WorkSection() {
  const [first, ...rest] = workPanels

  return (
    <section id="work" aria-labelledby="work-title" className="container-page scroll-mt-4">
      <h2 id="work-title" className="sr-only">
        Selected work
      </h2>
      <div className="flex flex-col gap-3">
        <WorkPanel project={first} wide />
        <div className="grid gap-3 lg:grid-cols-2">
          {rest.map((project) => (
            <WorkPanel key={project.slug} project={project} />
          ))}
        </div>
      </div>
      <div className="pt-8 sm:pt-12">
        <MoreWork />
      </div>
    </section>
  )
}
