import type { ReactNode } from "react"
import { cn } from "@/lib/utils"

/**
 * A bordered card with a narrow left rail: a ✱ mark at the top and the
 * section's name set sideways at the bottom. The rail is decorative; the
 * section keeps a real heading inside its content.
 */
export function RailCard({
  label,
  children,
  className,
  ...props
}: {
  label: string
  children: ReactNode
  className?: string
} & Omit<React.ComponentPropsWithoutRef<"section">, "children">) {
  return (
    <section
      className={cn(
        "grid grid-cols-[40px_1fr] overflow-hidden rounded-2xl border border-border-subtle bg-surface-elevated sm:grid-cols-[56px_1fr]",
        className,
      )}
      {...props}
    >
      <div
        aria-hidden
        className="flex flex-col items-center justify-between border-r border-border-subtle py-3"
      >
        <span className="text-2xl leading-none text-text-primary">✱</span>
        <span className="rotate-180 text-xs font-medium uppercase tracking-widest text-text-muted [writing-mode:vertical-rl]">
          {label}
        </span>
      </div>
      <div className="min-w-0">{children}</div>
    </section>
  )
}

/** Small uppercase line used as a kicker above content: "[+] A bit more about me". */
export function Kicker({
  children,
  className,
}: {
  children: ReactNode
  className?: string
}) {
  return (
    <p
      className={cn(
        "text-xs font-medium uppercase tracking-wider text-text-muted",
        className,
      )}
    >
      {children}
    </p>
  )
}
