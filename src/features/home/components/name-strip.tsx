import { featuredProjects } from "@/config/projects"

/**
 * A slow, endless band of the products in the work below. Names only: no
 * client logos are cleared for use. The list is doubled so the loop is
 * seamless; the copy is hidden from assistive tech.
 */
export function NameStrip() {
  // Twice per copy, so one copy is always wider than the widest viewport.
  const titles = featuredProjects.map((project) => project.title)
  const names = [...titles, ...titles]

  return (
    <div className="overflow-hidden border-y border-border-subtle bg-text-primary text-text-inverse">
      <div className="flex w-max animate-[name-strip_40s_linear_infinite] motion-reduce:animate-none">
        {[0, 1].map((copy) => (
          <ul
            key={copy}
            aria-hidden={copy === 1 ? true : undefined}
            aria-label={copy === 0 ? "Products in this portfolio" : undefined}
            className="flex shrink-0 items-center"
          >
            {names.map((name, index) => (
              <li
                key={`${name}-${index}`}
                aria-hidden={index >= titles.length ? true : undefined}
                className="flex items-center gap-3 px-3 py-1.5 text-xs font-medium uppercase tracking-widest sm:text-sm"
              >
                <span aria-hidden>✱</span>
                {name}
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  )
}
