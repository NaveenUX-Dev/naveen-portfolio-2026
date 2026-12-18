"use client"

import { Check, Loader2, MapPin, Search, Sparkles } from "lucide-react"
import type { ReactNode } from "react"
import { cn } from "@/lib/utils"

/*
 * Each product's key moment, drawn as simplified real UI. `step` is the index
 * into that product's states in moments.ts. Everything here is sample data
 * and purely visual: the panel is aria-hidden, so nothing is focusable.
 */

type Stage = ((props: { step: number }) => ReactNode) & { describe?: string[] }

/** Stacks its children in one grid cell, so swapped panels never shift layout. */
function Stack({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("grid [&>*]:[grid-area:1/1]", className)}>{children}</div>
}

function Show({
  when,
  children,
  className,
}: {
  when: boolean
  children: ReactNode
  className?: string
}) {
  // The outgoing state leaves fast; the incoming one waits for it, so two
  // states never sit on top of each other mid-transition.
  return (
    <div
      className={cn(
        "transition-emphasized",
        when ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-1 opacity-0",
        className,
      )}
      style={
        when
          ? { transitionDelay: "var(--motion-fast)" }
          : { transitionDuration: "var(--motion-fast)" }
      }
    >
      {children}
    </div>
  )
}

function Card({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={cn(
        "w-full rounded-lg border border-border-subtle bg-surface-elevated p-2 text-sm shadow-md",
        className,
      )}
    >
      {children}
    </div>
  )
}

type Tone = "neutral" | "warning" | "success" | "danger" | "live"

const toneClass: Record<Tone, string> = {
  neutral: "border-border-subtle text-text-secondary",
  warning: "border-warning/30 bg-warning/10 text-warning",
  success: "border-success/30 bg-success/10 text-success",
  danger: "border-danger/30 bg-danger/10 text-danger",
  live: "border-accent-strong/30 bg-accent-strong/10 text-accent-strong",
}

function Pill({ tone, children }: { tone: Tone; children: ReactNode }) {
  return (
    <span
      className={cn(
        "inline-flex h-3 items-center gap-0.5 whitespace-nowrap rounded-full border px-1 text-xs transition-standard",
        toneClass[tone],
      )}
    >
      {children}
    </span>
  )
}

/** A button drawn as UI. A span, because the whole stage is aria-hidden. */
function FakeButton({
  live,
  muted,
  children,
}: {
  live?: boolean
  muted?: boolean
  children: ReactNode
}) {
  return (
    <span
      className={cn(
        "inline-flex h-4 flex-1 items-center justify-center gap-1 rounded-full border px-2 text-xs font-medium transition-standard",
        live
          ? "border-accent-strong bg-accent-strong text-text-inverse dark:text-background"
          : muted
            ? "border-border-subtle text-text-muted"
            : "border-border-subtle text-text-primary",
      )}
    >
      {children}
    </span>
  )
}

/* ---------------------------------------------------------------- HRMS */

const team = [
  ["A. Rao", "Design"],
  ["M. Iyer", "Sales"],
  ["S. Khan", "Support"],
  ["P. Das", "Operations"],
] as const

const Hrms: Stage = ({ step }) => (
  <Card className="max-w-[26rem]">
    <div className="flex items-center justify-between gap-2 border-b border-border-subtle pb-1.5">
      <span className="font-medium text-text-primary">Payroll · December run</span>
      <Stack>
        <Show when={step === 0}><Pill tone="warning">3 waiting on attendance</Pill></Show>
        <Show when={step === 1}><Pill tone="success">Attendance verified</Pill></Show>
        <Show when={step === 2}><Pill tone="live">Ready to run</Pill></Show>
        <Show when={step === 3}><Pill tone="success">Payslips sent</Pill></Show>
      </Stack>
    </div>
    <ul className="flex flex-col">
      {team.map(([name, dept], i) => {
        const verified = step >= 1 || i === 0
        return (
          <li
            key={name}
            className="flex items-center justify-between gap-2 border-b border-border-subtle py-1 last:border-0"
          >
            <span className="flex flex-col">
              <span className="text-text-primary">{name}</span>
              <span className="text-xs text-text-muted">{dept}</span>
            </span>
            <Pill tone={verified ? "success" : "warning"}>
              {verified ? "Attendance verified" : "Attendance pending"}
            </Pill>
          </li>
        )
      })}
    </ul>
    <div className="flex pt-1.5">
      <Stack className="w-full">
        <Show when={step < 3} className="flex">
          <FakeButton live={step === 2} muted={step < 2}>
            Run payroll
          </FakeButton>
        </Show>
        <Show when={step === 3} className="flex items-center justify-center gap-1 text-xs text-success">
          <Check className="size-2" strokeWidth={2} /> Run complete · 4 payslips sent
        </Show>
      </Stack>
    </div>
  </Card>
)
Hrms.describe = [
  "Payroll is blocked: three people still have attendance pending.",
  "All attendance is verified.",
  "Payroll is ready to run.",
  "Payroll has run and four payslips were sent.",
]

/* ----------------------------------------------------------- MG Living */

const MgLiving: Stage = ({ step }) => (
  <div className="w-[15rem] rounded-[2rem] border-[6px] border-text-primary bg-surface-elevated p-1.5 shadow-lg">
    <div className="mx-auto mb-1.5 h-1 w-6 rounded-full bg-text-primary" />
    <div
      className={cn(
        "rounded-md border p-1.5 transition-standard",
        step === 3 ? "border-border-subtle" : "border-danger/30 bg-danger/10",
      )}
    >
      <Stack>
        <Show when={step < 3}><Pill tone="danger">Emergency · Button press</Pill></Show>
        <Show when={step === 3}><Pill tone="success">Resolved in 2 min</Pill></Show>
      </Stack>
      <p className="mt-1 font-medium text-text-primary">Room 214 · Bed B</p>
      <p className="flex items-center gap-0.5 text-xs text-text-secondary">
        <MapPin className="size-1.5" strokeWidth={2} /> Floor 2 · North wing
      </p>
    </div>

    <Show when={step >= 1} className="mt-1.5">
      <p className="text-xs text-text-muted">Nearest staff</p>
      <ul className="mt-0.5 flex flex-col gap-0.5">
        <li
          className={cn(
            "flex items-center justify-between rounded-sm border px-1 py-0.5 text-xs transition-standard",
            step === 1 ? "border-accent-strong/40 bg-accent-strong/10" : "border-border-subtle",
          )}
        >
          <span className="text-text-primary">Priya · 20 m</span>
          <span className={step === 1 ? "text-accent-strong" : "text-text-muted"}>
            {step === 1 ? "Alerted" : step === 2 ? "Going" : "Done"}
          </span>
        </li>
        <li className="flex items-center justify-between rounded-sm border border-border-subtle px-1 py-0.5 text-xs">
          <span className="text-text-secondary">Arun · 60 m</span>
          <span className="text-text-muted">Standby</span>
        </li>
      </ul>
    </Show>

    <div className="mt-1.5 flex">
      <Stack className="w-full">
        <Show when={step <= 1} className="flex">
          <FakeButton live={step === 1} muted={step === 0}>On my way</FakeButton>
        </Show>
        <Show when={step === 2} className="flex items-center justify-center gap-1 text-xs text-accent-strong">
          <Loader2 className="size-1.5 animate-spin" strokeWidth={2} /> Priya is on the way
        </Show>
        <Show when={step === 3} className="flex items-center justify-center gap-1 text-xs text-success">
          <Check className="size-1.5" strokeWidth={2} /> Resident helped
        </Show>
      </Stack>
    </div>
  </div>
)
MgLiving.describe = [
  "A resident in room 214, bed B pressed the call button.",
  "The nearest caregiver, 20 metres away, is alerted first.",
  "She tapped On my way and is heading there.",
  "The alert is resolved in two minutes.",
]

/* ------------------------------------------------------------ Dopamint */

const Dopamint: Stage = ({ step }) => (
  <div className="flex w-full max-w-[26rem] flex-col gap-1.5">
    <span className="self-end rounded-lg bg-surface-elevated px-2 py-1 text-sm text-text-primary shadow-sm">
      Swap 100 USDC to ETH
    </span>
    <Stack>
      <Show when={step === 0} className="flex items-center gap-0.5 self-start px-1">
        <span className="size-1 animate-pulse rounded-full bg-text-muted" />
        <span className="size-1 animate-pulse rounded-full bg-text-muted [animation-delay:150ms]" />
        <span className="size-1 animate-pulse rounded-full bg-text-muted [animation-delay:300ms]" />
      </Show>
      <Show when={step >= 1}>
        <Card>
          <div className="flex items-center justify-between">
            <span className="font-medium text-text-primary">Swap review</span>
            <Pill tone="neutral">Base</Pill>
          </div>
          <div className="mt-1.5 grid grid-cols-[1fr_auto] gap-y-0.5 rounded-md bg-surface-sunken p-1.5 text-xs">
            <span className="text-text-muted">From</span>
            <span className="text-right font-medium text-text-primary">100 USDC</span>
            <span className="text-text-muted">To (estimated)</span>
            <span className="text-right font-medium text-text-primary">≈ 0.02865 ETH</span>
            <span className="text-text-muted">Est. value</span>
            <span className="text-right text-text-secondary">$99.70</span>
          </div>
          <div className="mt-1.5 flex">
            <Stack className="w-full">
              <Show when={step === 1} className="flex gap-1">
                <FakeButton>Cancel</FakeButton>
                <FakeButton live>Confirm swap</FakeButton>
              </Show>
              <Show when={step === 2} className="flex items-center justify-center gap-1 text-xs text-accent-strong">
                <Loader2 className="size-1.5 animate-spin" strokeWidth={2} /> Waiting for your signature
              </Show>
              <Show when={step === 3} className="flex items-center justify-center gap-1 text-xs text-success">
                <Check className="size-1.5" strokeWidth={2} /> Swapped · 0.02865 ETH received
              </Show>
            </Stack>
          </div>
        </Card>
      </Show>
    </Stack>
  </div>
)
Dopamint.describe = [
  "The user asks the AI to swap 100 USDC to ETH.",
  "A review card shows exactly what moves: 100 USDC for about 0.02865 ETH on Base.",
  "The wallet waits for the user's signature.",
  "The swap settled and the balance updated.",
]

/* ------------------------------------------------------------ Megathil */

const path = ["Skill assessment", "Personalised course", "Practice with AI coach", "Interview booked"]

const Megathil: Stage = ({ step }) => (
  <Card className="max-w-[24rem]">
    <div className="flex items-center justify-between">
      <span className="font-medium text-text-primary">Path · Frontend developer</span>
      <span className="text-xs tabular-nums text-text-muted">{step + 1} of 4</span>
    </div>
    <div className="mt-1 h-1 overflow-hidden rounded-full bg-surface-sunken">
      <div
        className="h-full rounded-full bg-accent-strong transition-emphasized"
        style={{ width: `${((step + 1) / 4) * 100}%` }}
      />
    </div>
    <ol className="mt-1.5 flex flex-col">
      {path.map((label, i) => (
        <li
          key={label}
          className="flex items-center gap-1 border-b border-border-subtle py-1 last:border-0"
        >
          <span
            className={cn(
              "flex size-2.5 items-center justify-center rounded-full border text-xs transition-standard",
              i < step
                ? "border-success bg-success text-text-inverse dark:text-background"
                : i === step
                  ? "border-accent-strong text-accent-strong"
                  : "border-border-strong text-text-muted",
            )}
          >
            {i < step ? <Check className="size-1.5" strokeWidth={2.5} /> : i + 1}
          </span>
          <span className={i <= step ? "text-text-primary" : "text-text-muted"}>{label}</span>
          {i === step ? (
            <span className="ml-auto text-xs text-accent-strong">In progress</span>
          ) : null}
        </li>
      ))}
    </ol>
  </Card>
)
Megathil.describe = [
  "The learner starts with a skill assessment.",
  "The assessment shapes a personalised course.",
  "They practise interviews with the AI coach.",
  "They book a real interview.",
]

/* --------------------------------------------------------- Care Search */

const CareSearch: Stage = ({ step }) => (
  <div className="flex w-full max-w-[26rem] flex-col gap-1.5">
    <div className="flex h-5 items-center gap-1 rounded-full border border-border-strong bg-surface-elevated px-2 text-sm text-text-primary shadow-sm">
      <Search className="size-2 text-text-muted" strokeWidth={1.75} />
      Knee pain specialist near me
    </div>
    <Stack>
      <Show when={step === 0}>
        <Card className="flex flex-col gap-1">
          {["Orthopaedic clinics near you", "Knee pain: causes and care", "Book a sports physio"].map(
            (title) => (
              <div key={title} className="flex flex-col">
                <span className="text-text-primary underline underline-offset-2">{title}</span>
                <span className="text-xs text-text-muted">example-health.org</span>
              </div>
            ),
          )}
        </Card>
      </Show>
      <Show when={step === 1}>
        <Card>
          <span className="flex items-center gap-0.5 text-xs text-text-muted">
            <Sparkles className="size-1.5" strokeWidth={2} /> Answer · 2 sources
          </span>
          <p className="mt-1 text-text-primary">
            Persistent knee pain is usually seen by an orthopaedist. Two are open near you this week.
          </p>
          <div className="mt-1 flex gap-0.5">
            <Pill tone="neutral">clinic-directory</Pill>
            <Pill tone="neutral">health-guide</Pill>
          </div>
        </Card>
      </Show>
      <Show when={step >= 2}>
        <Card>
          <span className="text-xs text-text-muted">Agent plan</span>
          <ol className="mt-1 flex flex-col gap-0.5 text-xs">
            <li className="flex items-center gap-0.5 text-text-primary">
              <Check className="size-1.5 text-success" strokeWidth={2.5} /> Find an orthopaedist nearby
            </li>
            <li className="flex items-center gap-0.5 text-text-primary">
              <Check className="size-1.5 text-success" strokeWidth={2.5} /> Hold Tue 10:30 with Dr. Mehta
            </li>
            <li className={cn("flex items-center gap-0.5", step === 3 ? "text-accent-strong" : "text-text-muted")}>
              <span className="size-1.5 rounded-full border border-current" /> Book the appointment
            </li>
          </ol>
          <Show when={step === 3} className="mt-1.5 rounded-md border border-accent-strong/30 bg-accent-strong/10 p-1.5">
            <p className="text-xs text-text-primary">Book Dr. Mehta, Tue 10:30? Nothing is booked without your OK.</p>
            <div className="mt-1 flex gap-1">
              <FakeButton>Not now</FakeButton>
              <FakeButton live>Allow</FakeButton>
            </div>
          </Show>
        </Card>
      </Show>
    </Stack>
  </div>
)
CareSearch.describe = [
  "A plain search returns a list of links.",
  "The AI answers in one paragraph and names its two sources.",
  "An agent plans the booking, step by step.",
  "It stops and asks for consent before booking.",
]

/* ---------------------------------------------- Affirmative Assurance */

const fields = [
  ["Control effectiveness", "Not effective"],
  ["Classification of risk", "High"],
  ["Samples covered", "15 of 15"],
] as const

const Assurance: Stage = ({ step }) => (
  <Card className="max-w-[26rem]">
    <div className="flex items-center justify-between gap-2 border-b border-border-subtle pb-1.5">
      <span className="flex flex-col">
        <span className="font-medium text-text-primary">Risk 1.2.1.4 · Registration</span>
        <span className="text-xs text-text-muted">Duplicate registration numbers</span>
      </span>
      <Stack>
        <Show when={step === 0}><Pill tone="neutral">Tested</Pill></Show>
        <Show when={step === 1}><Pill tone="warning">Exception</Pill></Show>
        <Show when={step === 2}><Pill tone="live">Response in</Pill></Show>
        <Show when={step === 3}><Pill tone="success">Closed</Pill></Show>
      </Stack>
    </div>
    <ul className="flex flex-col">
      {fields.map(([label, value]) => (
        <li
          key={label}
          className="flex items-center justify-between gap-2 border-b border-border-subtle py-1 last:border-0"
        >
          <span className="text-text-secondary">{label}</span>
          <span className="text-text-primary">{value}</span>
        </li>
      ))}
    </ul>
    <Stack className="pt-1">
      <Show when={step < 2} className="text-xs text-text-muted">
        Management response: awaiting process owner
      </Show>
      <Show when={step >= 2} className="text-xs text-text-primary">
        Management response: numbering rule fixed in the system
      </Show>
    </Stack>
    <div className="flex gap-1 pt-1.5">
      <FakeButton muted={step !== 1} live={step === 1}>Submit for response</FakeButton>
      <FakeButton muted={step !== 2} live={step === 2}>
        {step === 3 ? <><Check className="size-1.5" strokeWidth={2.5} /> Submitted</> : "Final submission"}
      </FakeButton>
    </div>
  </Card>
)
Assurance.describe = [
  "The auditor has tested the control.",
  "The test failed, so the auditor raises an exception for the process owner.",
  "The process owner's management response is in.",
  "The auditor makes the final submission and the control is closed.",
]

/* ------------------------------------------------ Healthcare Referral */

const bids = [
  ["Dr. A. Sharma", "Diabetes clinic · 4 days"],
  ["Dr. S. Patel", "City endocrinology · 6 days"],
] as const

const Referral: Stage = ({ step }) => (
  <Card className="max-w-[26rem]">
    <div className="flex items-center justify-between gap-2 border-b border-border-subtle pb-1.5">
      <span className="flex flex-col">
        <span className="font-medium text-text-primary">#RF00120 · Endocrinology</span>
        <span className="text-xs text-text-muted">Open referral · within 5 miles</span>
      </span>
      <Stack>
        <Show when={step === 0}><Pill tone="neutral">Received</Pill></Show>
        <Show when={step === 1}><Pill tone="warning">Queried</Pill></Show>
        <Show when={step === 2}><Pill tone="live">2 bids</Pill></Show>
        <Show when={step === 3}><Pill tone="success">Allocated</Pill></Show>
      </Stack>
    </div>
    <Stack className="pt-1.5">
      <Show when={step === 0} className="text-xs text-text-muted">
        Visible to endocrinologists nearby. No questions yet.
      </Show>
      <Show when={step === 1} className="flex flex-col gap-0.5 text-xs">
        <span className="text-text-secondary">Query · Request for insurance status</span>
        <span className="text-text-primary">Referrer: private cover, no Workcover claim.</span>
      </Show>
      <Show when={step >= 2}>
        <ul className="flex flex-col">
          {bids.map(([name, detail], i) => (
            <li
              key={name}
              className="flex items-center justify-between gap-2 border-b border-border-subtle py-1 last:border-0"
            >
              <span className="flex flex-col">
                <span className="text-text-primary">{name}</span>
                <span className="text-xs text-text-muted">{detail}</span>
              </span>
              <Show when={step === 3 && i === 0}>
                <Check className="size-1.5 text-success" strokeWidth={2.5} />
              </Show>
            </li>
          ))}
        </ul>
      </Show>
    </Stack>
    <div className="flex gap-1 pt-1.5">
      <FakeButton muted={step !== 2} live={step === 2}>
        {step === 3 ? <><Check className="size-1.5" strokeWidth={2.5} /> Specialist chosen</> : "Choose a bid"}
      </FakeButton>
    </div>
  </Card>
)
Referral.describe = [
  "The GP sends an open referral to specialists nearby.",
  "A specialist asks a question, answered on the referral.",
  "Two specialists bid for the referral.",
  "The GP chooses one, and the referral is allocated.",
]

export const stages: Record<string, Stage> = {
  "shenll-hrms": Hrms,
  "mg-living-solutions": MgLiving,
  dopamint: Dopamint,
  megathil: Megathil,
  "care-search": CareSearch,
  "affirmative-assurance": Assurance,
  "healthcare-referral": Referral,
}
