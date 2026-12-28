import type { StoryCaseStudy } from "@/types/story-case-study"

/**
 * Source of truth (2026-12-19): this repository. Every example is a real
 * request, change and commit on main: the CLAUDE.md agent instructions, the
 * hero fix (b75e50e, 2026-12-18), the Resume spelling rule (b28a34e), the
 * Healthcare Referral build (c221e99) and the flagship/stack update
 * (fc2432f). Measurements come from the browser at the time of the fix.
 * The agent is Claude Code. No claims about frequency of use or team size.
 */
export const agentWorkflowCaseStudy: StoryCaseStudy = {
  slug: "ai-agent-workflow",
  eyebrow: "This portfolio · Directing Claude Code",
  title: "Directing an AI agent to build and fix UI",
  subtitle:
    "This site is built with Claude Code. I write the agent's instructions, describe what is wrong or what I want, and review the diff before it ships. Here is one fix from start to finish, and the rules that keep the agent's work on the design.",
  intro: [
    "Every page on this site, including this one, was built by directing Claude Code inside the repository. I don't hand it a screen and hope. I give it standing instructions, a clear report or brief, and a definition of done, and I check what it changed before anything reaches main.",
    "Below is a real example: a bug I noticed on the homepage hero, how the agent found the cause, the fix, and how it was checked at three screen sizes before it was deployed. Everything here can be traced to a commit in the public repository.",
  ],

  question: {
    label: "The question this page answers",
    text: "Can I direct an AI agent to build or fix UI so the result matches the design, works on every screen size, and is safe to ship?",
  },

  facts: [
    { label: "Agent", value: "Claude Code, working in this site's repository" },
    { label: "My role", value: "Design owner: instructions, briefs, review and sign-off" },
    { label: "Stack", value: "Next.js, React, TypeScript, Tailwind CSS, GSAP" },
    { label: "Review", value: "Diff check, typecheck, lint, production build, live check" },
    { label: "Deploy", value: "Push to main, deployed on Vercel" },
    { label: "Example fix", value: "Homepage hero, commit b75e50e, 18 December 2026" },
    {
      label: "Evidence",
      value:
        "The repository is public: github.com/NaveenUX-Dev/naveen-portfolio-2026. Commits named on this page are on main.",
      wide: true,
    },
  ],

  cover: {
    src: "/images/projects/agent-hero-scroll.webp",
    alt: "Three phone screenshots of the homepage hero after the fix, at the top of the page, halfway, and when the name line reaches the top of the screen: the line reads NAVEEN, then AI PRODUC, then DESIGNER.",
    label: "Live site after the fix · 375 px wide",
  },

  keyDecisions: {
    heading: "How I keep an agent's UI work on the design",
    items: [
      { text: "Standing instructions live in the repo, where the agent reads them every time.", target: "instructions" },
      { text: "A bug report names what the user sees, not a guessed fix.", target: "report" },
      { text: "The agent measures before it changes anything.", target: "diagnosis" },
      { text: "The fix reuses the existing component and leaves its other uses alone.", target: "fix" },
      { text: "Done means checked at three widths, built and live, not 'the code looks right'.", target: "verify" },
      { text: "Every correction becomes a rule, so the same mistake isn't made twice.", target: "corrections" },
    ],
  },

  groups: [
    /* ---------------------------------------------------------------- 01 */
    {
      id: "setup",
      index: "01",
      label: "Instructions",
      sections: [
        {
          id: "instructions",
          label: "Agent instructions",
          heading: "The agent starts from written rules, not from memory of the last chat",
          blocks: [
            {
              type: "prose",
              paragraphs: [
                "The repository has a **CLAUDE.md** file that the agent reads at the start of every session. It sets how the agent works with me, and for new UI it points the agent at the design system's components and tokens instead of one-off styles.",
              ],
            },
            {
              type: "table",
              caption: "Rules from CLAUDE.md, quoted as written, and why each one is there.",
              columns: ["Rule", "Why it matters for UI work"],
              rows: [
                ["Plan before build — confirm approach in chat before generating files", "I approve the approach before any file changes, so I review a plan, not a surprise."],
                ["When iterating, make targeted corrections — don't rewrite the whole thing", "Small diffs are reviewable. A rewrite hides what actually changed."],
                ["Define success criteria. Loop until verified.", "The agent has to show the fix working, not just say it is fixed."],
                ["If a task needs more than ~3 file changes, outline the plan first", "Bigger changes get a written plan I can correct."],
                ["Flag when you're uncertain rather than picking silently", "Open questions come back to me instead of being guessed."],
                ["Style with component props first, then Tailwind utilities backed by tokens. No raw hex/px.", "From the design-system block: generated UI uses the system, not lookalike values."],
              ],
            },
            {
              type: "callout",
              label: "Where Figma fits",
              text: "Layout, flows and visual intent start in Figma, as in the Healthcare Referral case study. A behaviour bug like the one below goes straight to code: the design was already right, the scroll animation was not.",
            },
          ],
        },
      ],
    },

    /* ---------------------------------------------------------------- 02 */
    {
      id: "example",
      index: "02",
      label: "Example: the hero fix",
      sections: [
        {
          id: "report",
          label: "The report",
          heading: "What I saw: the name line never showed the job title",
          variant: "decision",
          blocks: [
            {
              type: "prose",
              paragraphs: [
                "The homepage opens with one oversized line, \"Naveen ✱ AI Product Designer\", that slides sideways as you scroll. Scrolling down, I only ever saw \"Naveen\". The words that matter most to a recruiter never came into view.",
                "My report to the agent described what I saw, on which page and in which section. It did not suggest a cause. A guessed cause sends an agent to fix the wrong thing.",
              ],
            },
          ],
        },
        {
          id: "diagnosis",
          label: "Diagnosis",
          heading: "The agent measured the page before touching the code",
          variant: "decision",
          blocks: [
            {
              type: "prose",
              paragraphs: [
                "The agent opened the live site, read the scroll animation's code and measured the line in the browser. In a 618 px wide window the line was 1,367 px long inside a 554 px frame, so it had to travel 813 px, about 59% of its width, for \"Designer\" to show.",
                "It found two problems. The animation only started once the line's top reached the top of the screen, so it moved while the line was already leaving view. And it only travelled 22% of the line's width, less than half of what was needed.",
              ],
            },
            {
              type: "compare",
              caption: "When the line moved, before and after the fix, in a 618 px wide window.",
              sides: [
                {
                  label: "Before",
                  steps: [
                    "Page loads: line still, reading NAVEEN ✱ AI",
                    "First 179 px of scroll: nothing moves",
                    "Line's top reaches the top of the screen: it starts to slide",
                    "94 px later it is gone, having moved 22% of its width",
                  ],
                  note: "\"Product Designer\" is never on screen.",
                },
                {
                  label: "After",
                  steps: [
                    "Page loads: line still, reading NAVEEN ✱",
                    "First scroll: the line starts to slide",
                    "Halfway: AI PRODUC… is in view",
                    "Line's top reaches the top of the screen: DESIGNER ends flush right",
                  ],
                  note: "The whole line is read while it is on screen.",
                },
              ],
            },
          ],
        },
        {
          id: "fix",
          label: "The fix",
          heading: "One option on the existing component, not a new animation",
          variant: "decision",
          blocks: [
            {
              type: "prose",
              paragraphs: [
                "The line is drawn by a shared ScrollMarquee component that the \"Selected work\" heading also uses. The agent added one option to it, **fit**: instead of a fixed percentage, the line travels exactly far enough for its last word to end at the right edge. That distance is measured again whenever the window is resized, because the type scales with the screen.",
                "The hero now starts the slide at the top of the page and finishes when the line reaches the top of the screen. The \"Selected work\" heading doesn't use the new option, so it behaves exactly as before.",
              ],
            },
            {
              type: "list",
              items: [
                "With reduced motion turned on, the line doesn't move at all, as before.",
                "The page heading still carries the full name and title as text for screen readers, so nothing depends on the animation.",
                "Three files changed in the commit: the component, the hero, and the project order (Dopamint moved to first place in the same change).",
              ],
            },
          ],
        },
        {
          id: "verify",
          label: "Verification",
          heading: "Done means seen working at three widths, then live",
          variant: "decision",
          blocks: [
            {
              type: "figure",
              src: "/images/projects/agent-hero-scroll.webp",
              width: 1280,
              height: 476,
              alt: "Three phone screenshots of the hero after the fix. Left: at the top of the page the line reads NAVEEN with an asterisk. Middle: halfway, it reads AI PRODUC. Right: when the line reaches the top of the screen, it reads DESIGNER, ending at the right edge.",
              label: "Live site · 375 px wide · after the fix",
              caption: "The same line at the top of the page, halfway, and when it reaches the top of the screen.",
              annotations: [
                { text: "Page top: the name", x: 16, y: 88 },
                { text: "Halfway: the title slides in", x: 50, y: 88 },
                { text: "Line at the top: Designer, flush right", x: 83, y: 88 },
              ],
            },
            {
              type: "table",
              caption: "What was checked before and after the push.",
              columns: ["Check", "Result"],
              rows: [
                ["Phone, 375 px", "NAVEEN ✱, then AI PRODUC…, then DESIGNER"],
                ["Narrow window, 618 px", "DESIGNER flush right when the line reaches the top"],
                ["Desktop, 1440 px", "…UCT DESIGNER flush right when the line reaches the top"],
                ["Typecheck and lint", "No errors"],
                ["Production build", "Passed"],
                ["Commit b75e50e on main", "Vercel deploy succeeded; checked again on the live site"],
              ],
            },
          ],
        },
      ],
    },

    /* ---------------------------------------------------------------- 03 */
    {
      id: "review",
      index: "03",
      label: "Review",
      sections: [
        {
          id: "corrections",
          label: "Corrections become rules",
          heading: "When the agent gets something wrong, I fix the instruction, not just the output",
          blocks: [
            {
              type: "prose",
              paragraphs: [
                "Reviewing an agent's work is the same job as reviewing a developer's pull request: read the diff, check it against the design, and send back what is wrong. The difference is what happens next. A correction I would otherwise repeat goes into the agent's standing memory as a rule.",
              ],
            },
            {
              type: "table",
              caption: "Real corrections from this repository.",
              columns: ["What happened", "What changed"],
              rows: [
                [
                  "The site spelled Resume with accents. I asked for the plain spelling, \"Resume\", everywhere.",
                  "Fixed across the site (commit b28a34e) and saved as a standing rule the agent reads in every session.",
                ],
                [
                  "A one-off edit script emptied the project list file. The diff check before commit showed 120 deleted lines.",
                  "Restored from the last commit and redone before anything was committed. Diffs are read before every commit for this reason.",
                ],
                [
                  "Another session had unfinished edits in the same files as a change ready to ship.",
                  "Only the intended lines were committed; the other work was left as it was.",
                ],
                [
                  "A client case study used screens showing the client's name and logo.",
                  "The agent worked on a copy of the Figma file and replaced the name and all 104 logo instances before export; the original file was not touched.",
                ],
              ],
            },
          ],
        },
        {
          id: "split",
          label: "What I own",
          heading: "The agent writes code. I own the decisions and the quality bar.",
          blocks: [
            {
              type: "clusters",
              caption: "How the work is split on this site.",
              groups: [
                {
                  name: "The agent does",
                  items: [
                    "Reads the code and measures the page",
                    "Proposes a plan for larger changes",
                    "Writes the change",
                    "Runs typecheck, lint and the build",
                    "Checks the result in the browser at set widths",
                  ],
                },
                {
                  name: "I do",
                  items: [
                    "Write and update the instructions",
                    "Describe the problem or the brief",
                    "Approve the plan",
                    "Review the diff and the screens",
                    "Decide what ships and what is claimed",
                  ],
                },
              ],
            },
          ],
        },
      ],
    },
  ],

  closingNote: {
    heading: "Why this matters",
    body: "An AI agent makes UI work faster, but speed only helps if the result matches the design and is safe to ship. Written rules, clear reports, measured diagnosis and a real definition of done are what make the agent's work trustworthy.",
  },

  previousProject: {
    slug: "healthcare-referral",
    title: "Healthcare Referral Platform",
    line: "Routing a GP's referral to the right specialist, by name or in the open",
  },
  nextProject: {
    slug: "shenll-hrms",
    title: "Shenll HRMS",
    line: "Building a customizable HR platform & AI knowledge experiences",
  },

  published: "2026-12-19",
  metadata: {
    title: "Directing an AI agent to build and fix UI: Claude Code workflow",
    description:
      "A real example of directing Claude Code to fix UI on this portfolio: the agent instructions, the bug report, the measured diagnosis, the fix and how it was checked at three screen sizes before deploy.",
  },
}
