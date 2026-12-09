"use client"

import { useEffect, useRef, useState } from "react"
import { useReducedMotion } from "motion/react"
import { stages } from "@/features/home/components/stages"
import { moments } from "@/features/home/moments"
import { cn } from "@/lib/utils"

const STEP_MS = 1800
const HOLD_MS = 3200

/**
 * One product's key moment, playing through its states while it is on
 * screen. The state rail is also the control: picking a state stops the loop.
 * With reduced motion it shows the final state and never auto-plays.
 */
export function LiveMoment({ slug }: { slug: string }) {
  const { states, caption } = moments[slug]
  const Stage = stages[slug]
  const last = states.length - 1
  const reduceMotion = useReducedMotion()

  const [step, setStep] = useState(0)
  const [inView, setInView] = useState(false)
  const [paused, setPaused] = useState(false)
  const [manual, setManual] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.5 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const playing = inView && !paused && !manual && !reduceMotion
  // Reduced motion: show the outcome, unless the visitor picks a state.
  const shown = reduceMotion && !manual ? last : step

  useEffect(() => {
    if (!playing) return
    const timer = window.setTimeout(
      () => setStep((s) => (s >= last ? 0 : s + 1)),
      step >= last ? HOLD_MS : STEP_MS,
    )
    return () => window.clearTimeout(timer)
  }, [playing, step, last])

  return (
    <div
      ref={ref}
      className="flex flex-col gap-2"
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <figure className="flex flex-col gap-2">
        <div
          aria-hidden
          className="relative flex items-center justify-center overflow-hidden rounded-xl border border-border-subtle bg-surface-sunken px-2 pb-5 pt-3 sm:aspect-[16/10] sm:p-5"
        >
          <Stage step={shown} />
          <span className="absolute bottom-1.5 right-2 text-xs text-text-muted">
            Sample data
          </span>
        </div>
        <figcaption className="text-sm text-text-secondary">{caption}</figcaption>
      </figure>

      <div
        role="group"
        aria-label="States"
        className="flex flex-wrap items-center gap-x-1 gap-y-1"
      >
        {states.map((state, index) => {
          const current = index === shown
          const done = index < shown
          return (
            <button
              key={state}
              type="button"
              aria-pressed={current}
              onClick={() => {
                setManual(true)
                setStep(index)
              }}
              className={cn(
                "inline-flex h-4 items-center gap-1 rounded-full border px-1.5 text-xs transition-standard focus-ring",
                current
                  ? "border-accent-strong bg-accent-strong text-text-inverse dark:text-background"
                  : done
                    ? "border-border-strong text-text-primary"
                    : "border-border-subtle text-text-muted hover:text-text-secondary",
              )}
            >
              <span
                aria-hidden
                className={cn(
                  "size-0.5 rounded-full",
                  current ? "bg-current" : done ? "bg-text-primary" : "bg-border-strong",
                )}
              />
              {state}
            </button>
          )
        })}
        {manual ? (
          <button
            type="button"
            onClick={() => setManual(false)}
            className="ml-1 rounded-sm text-xs text-text-muted underline-offset-4 hover:underline focus-ring"
          >
            Play
          </button>
        ) : null}
      </div>
      {/* Announce only what the visitor chose, never the auto-play. */}
      <p aria-live="polite" className="sr-only">
        {manual ? `${states[shown]}: ${describeStep(slug, shown)}` : ""}
      </p>
    </div>
  )
}

function describeStep(slug: string, step: number) {
  return stages[slug].describe?.[step] ?? ""
}
