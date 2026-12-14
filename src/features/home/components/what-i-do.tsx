import Link from "next/link"
import { Kicker, RailCard } from "@/components/common/rail-card"
import { profile } from "@/content/profile"

/**
 * What I do and how: the four specialisms, each pointing at the case-study
 * section that evidences it, then the four-step working loop.
 */
export function WhatIDo() {
  return (
    <div className="container-page">
      <RailCard label="What I do" aria-labelledby="what-i-do-title">
        <div className="flex flex-col gap-6 p-3 sm:p-5 lg:p-8">
          <div className="flex flex-col gap-2">
            <Kicker>[+] What I do</Kicker>
            <h2 id="what-i-do-title" className="max-w-[28ch] text-3xl leading-title sm:text-4xl">
              {profile.summary[0]}
            </h2>
          </div>

          <ul className="grid grid-cols-1 gap-x-4 gap-y-4 sm:grid-cols-2 lg:grid-cols-4">
            {profile.specialisms.map((item, index) => (
              <li key={item.name} className="flex flex-col gap-1 border-t border-border-strong pt-2">
                <span aria-hidden className="text-xs tabular-nums text-text-muted">
                  ✱ {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="text-base font-bold uppercase tracking-tight">{item.name}</h3>
                <p className="text-pretty text-sm leading-relaxed text-text-secondary">{item.detail}</p>
                <Link
                  href={item.evidence.href}
                  className="mt-auto w-fit pt-1 text-sm text-accent-strong underline decoration-current/30 underline-offset-4 transition-standard hover:decoration-current focus-ring"
                >
                  See it in {item.evidence.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex flex-col gap-3 border-t border-border-subtle pt-4">
            <h3 className="text-xs font-medium uppercase tracking-wider text-text-muted">
              [+] How I work
            </h3>
            <ol className="grid grid-cols-1 gap-x-4 gap-y-4 sm:grid-cols-2 lg:grid-cols-4">
              {profile.process.map((step, index) => (
                <li key={step.title} className="flex flex-col gap-1">
                  <span className="text-sm font-medium tabular-nums text-accent-strong">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h4 className="font-display text-lg leading-snug">{step.title}</h4>
                  <p className="text-pretty text-sm leading-relaxed text-text-secondary">{step.detail}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </RailCard>
    </div>
  )
}
