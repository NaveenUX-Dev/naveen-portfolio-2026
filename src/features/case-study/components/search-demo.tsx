"use client"

import { useId, useRef, useState, type KeyboardEvent } from "react"
import {
  Circle,
  CircleAlert,
  CircleCheck,
  CircleDot,
  Info,
  Search,
  type LucideIcon,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import type {
  SearchDemo as SearchDemoData,
  SearchDemoState,
} from "@/types/story-case-study"

/** Step status carries an icon and a text label, never colour alone. */
const stepIcon: Record<
  NonNullable<SearchDemoState["steps"]>[number]["status"],
  { icon: LucideIcon; className: string; label: string }
> = {
  done: { icon: CircleCheck, className: "text-success", label: "Done" },
  active: { icon: CircleDot, className: "text-accent", label: "Now" },
  waiting: { icon: Circle, className: "text-text-muted", label: "Next" },
}

const noticeIcon: Record<
  NonNullable<SearchDemoState["notice"]>["tone"],
  { icon: LucideIcon; className: string }
> = {
  warning: { icon: CircleAlert, className: "text-warning" },
  info: { icon: Info, className: "text-accent" },
}

/**
 * Deterministic walkthrough of one search box moving from keyword to
 * conversational to agentic search. Selecting a step swaps the illustration:
 * no timers, no network, nothing is booked. Tabs follow the WAI-ARIA
 * pattern: one tab stop, arrow keys, Home / End.
 */
export function SearchDemo({ demo }: { demo: SearchDemoData }) {
  const id = useId()
  const [activeIndex, setActiveIndex] = useState(0)
  const [announcement, setAnnouncement] = useState("")
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([])
  const count = demo.states.length
  const active = demo.states[activeIndex]

  function select(index: number, moveFocus: boolean) {
    setActiveIndex(index)
    const state = demo.states[index]
    setAnnouncement(`Step ${index + 1} of ${count}: ${state.mode}, ${state.tab}`)
    if (moveFocus) tabRefs.current[index]?.focus()
  }

  function onTabKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const targets: Record<string, number> = {
      ArrowRight: (index + 1) % count,
      ArrowLeft: (index - 1 + count) % count,
      Home: 0,
      End: count - 1,
    }
    const next = targets[event.key]
    if (next === undefined) return
    event.preventDefault()
    select(next, true)
  }

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-col gap-1">
        <p className="text-sm text-text-muted">{demo.label}</p>
        <p id={`${id}-label`} className="font-display text-lg leading-snug">
          {demo.controlLabel}
        </p>
      </div>

      <div
        role="tablist"
        aria-labelledby={`${id}-label`}
        className="flex flex-wrap gap-1"
      >
        {demo.states.map((state, index) => {
          const selected = index === activeIndex

          return (
            <button
              key={state.id}
              ref={(element) => {
                tabRefs.current[index] = element
              }}
              id={`${id}-tab-${index}`}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-controls={`${id}-panel`}
              tabIndex={selected ? 0 : -1}
              onClick={() => select(index, false)}
              onKeyDown={(event) => onTabKeyDown(event, index)}
              className={cn(
                "flex items-baseline gap-1 rounded-full border px-2 py-1 text-sm transition-standard focus-ring",
                selected
                  ? "border-border-strong bg-surface-elevated text-text-primary"
                  : "border-border-subtle text-text-secondary hover:border-border-strong hover:text-text-primary",
              )}
            >
              <span className="text-xs tabular-nums">{index + 1}</span>
              {state.tab}
            </button>
          )
        })}
      </div>

      <div
        id={`${id}-panel`}
        role="tabpanel"
        aria-labelledby={`${id}-tab-${activeIndex}`}
        tabIndex={0}
        className="grid grid-cols-1 gap-3 rounded-md focus-ring md:grid-cols-2 md:items-start md:gap-6"
      >
        <SearchCard state={active} />
        <p className="font-display text-lg leading-snug text-text-primary sm:text-xl">
          {active.caption}
        </p>
      </div>

      <p role="status" className="sr-only">
        {announcement}
      </p>
    </div>
  )
}

function SearchCard({ state }: { state: SearchDemoState }) {
  return (
    <div className="flex w-full max-w-sm flex-col gap-3 rounded-lg border border-border-subtle bg-surface-elevated p-3 shadow-sm">
      <span className="self-start rounded-full border border-border-subtle px-1 py-0.5 text-xs text-text-secondary">
        {state.mode}
      </span>

      <p className="flex items-start gap-1 rounded-md border border-border-strong bg-surface px-2 py-1.5 text-sm text-text-primary">
        <Search
          aria-hidden
          className="mt-0.5 size-2 shrink-0 text-text-muted"
          strokeWidth={1.75}
        />
        <span className="sr-only">Search query: </span>
        {state.query}
      </p>

      {state.suggestions ? (
        <ul aria-label="Suggestions" className="-mt-2 flex flex-col rounded-md border border-border-subtle bg-surface">
          {state.suggestions.map((suggestion) => (
            <li
              key={suggestion.text}
              className="flex justify-between gap-2 border-b border-border-subtle px-2 py-1 text-sm last:border-b-0"
            >
              <span className="text-text-primary">{suggestion.text}</span>
              <span className="text-xs text-text-muted">{suggestion.kind}</span>
            </li>
          ))}
        </ul>
      ) : null}

      {state.filters ? (
        <ul aria-label="Filters" className="flex flex-wrap gap-1">
          {state.filters.map((filter) => (
            <li
              key={filter.label}
              className={cn(
                "flex items-center gap-0.5 rounded-full border px-1 py-0.5 text-xs",
                filter.on
                  ? "border-border-strong bg-surface text-text-primary"
                  : "border-dashed border-border-subtle text-text-secondary",
              )}
            >
              {filter.on ? (
                <CircleCheck aria-hidden className="size-1.5" strokeWidth={2} />
              ) : null}
              {filter.label}
              <span className="sr-only">{filter.on ? " (on)" : " (off)"}</span>
            </li>
          ))}
        </ul>
      ) : null}

      {state.resultCount ? (
        <p className="text-sm text-text-secondary">{state.resultCount}</p>
      ) : null}

      {state.results ? (
        <ul aria-label="Results" className="-mt-2 flex flex-col gap-1">
          {state.results.map((result) => (
            <li
              key={result.name}
              className="flex flex-col gap-0.5 rounded-md border border-border-subtle bg-surface px-2 py-1.5"
            >
              <span className="text-sm font-medium text-text-primary">
                {result.name}
              </span>
              <span className="text-xs text-text-secondary">{result.detail}</span>
              <span className="text-xs text-text-primary">{result.meta}</span>
            </li>
          ))}
        </ul>
      ) : null}

      {state.answer ? <Answer answer={state.answer} /> : null}

      {state.steps ? (
        <ol aria-label="Agent plan" className="flex flex-col gap-1">
          {state.steps.map((step) => {
            const { icon: Icon, className, label } = stepIcon[step.status]

            return (
              <li
                key={step.text}
                className={cn(
                  "flex items-start gap-1 text-sm",
                  step.status === "waiting"
                    ? "text-text-secondary"
                    : "text-text-primary",
                )}
              >
                <Icon
                  aria-hidden
                  className={cn("mt-0.5 size-2 shrink-0", className)}
                  strokeWidth={1.75}
                />
                <span className="sr-only">{label}: </span>
                {step.text}
              </li>
            )
          })}
        </ol>
      ) : null}

      {state.notice ? <Notice notice={state.notice} /> : null}

      {state.confirm ? (
        <div className="flex flex-col gap-2 rounded-md border border-border-strong bg-surface p-2">
          <p className="font-medium text-text-primary">{state.confirm.title}</p>
          <dl className="flex flex-col gap-1 text-sm">
            {state.confirm.rows.map((row) => (
              <div
                key={row.label}
                className="flex justify-between gap-2 border-b border-border-subtle pb-1 last:border-b-0 last:pb-0"
              >
                <dt className="shrink-0 text-text-secondary">{row.label}</dt>
                <dd className="text-right text-text-primary">{row.value}</dd>
              </div>
            ))}
          </dl>
          <DemoActions actions={state.confirm.actions} />
          <p className="text-xs text-text-secondary">{state.confirm.note}</p>
        </div>
      ) : null}
    </div>
  )
}

/** Renders `[n]` markers as superscript references to the listed sources. */
function Answer({ answer }: { answer: NonNullable<SearchDemoState["answer"]> }) {
  const parts = answer.text.split(/\[(\d+)\]/g)

  return (
    <div className="flex flex-col gap-2 rounded-md border border-border-subtle bg-surface p-2">
      <p className="text-sm leading-relaxed text-text-primary">
        {parts.map((part, index) =>
          index % 2 === 1 ? (
            <sup key={index} className="text-xs text-accent">
              <span className="sr-only">source </span>[{part}]
            </sup>
          ) : (
            part
          ),
        )}
      </p>
      <ol aria-label="Sources" className="flex flex-col gap-0.5 border-t border-border-subtle pt-1">
        {answer.sources.map((source, index) => (
          <li key={source} className="flex gap-1 text-xs text-text-secondary">
            <span className="tabular-nums">[{index + 1}]</span>
            {source}
          </li>
        ))}
      </ol>
    </div>
  )
}

function Notice({ notice }: { notice: NonNullable<SearchDemoState["notice"]> }) {
  const { icon: Icon, className } = noticeIcon[notice.tone]

  return (
    <div className="flex flex-col gap-2 rounded-md border border-border-subtle bg-surface p-2">
      <p className="flex items-start gap-1 text-sm font-medium text-text-primary">
        <Icon
          aria-hidden
          className={cn("mt-0.5 size-2 shrink-0", className)}
          strokeWidth={1.75}
        />
        {notice.title}
      </p>
      <p className="text-sm leading-relaxed text-text-secondary">{notice.text}</p>
      {notice.actions ? <DemoActions actions={notice.actions} /> : null}
    </div>
  )
}

/** Illustrative buttons: disabled, because the demo never acts. */
function DemoActions({ actions }: { actions: string[] }) {
  return (
    <div className="flex flex-wrap gap-1">
      {actions.map((action, index, all) => (
        <Button
          key={action}
          size="sm"
          variant={index === all.length - 1 ? "primary" : "secondary"}
          disabled
        >
          {action}
        </Button>
      ))}
    </div>
  )
}
