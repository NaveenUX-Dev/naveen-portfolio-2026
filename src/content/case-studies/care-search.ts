import type { StoryCaseStudy } from "@/types/story-case-study"

/**
 * Source of truth (2026-12-14): a Shenll client project (Jan 2025 to Mar 2026).
 * The client is confidential and is not named. No user research, testing or
 * usage figures are claimed. Doctor
 * names, clinics, prices and times are sample data. The delegation model
 * (Goal → Plan → Permission → Act → Verify, and progressive autonomy) is
 * from Naveen's own published writing; the trust-boundary rule carries over
 * from the Dopamint case study. The page names no real company.
 */
export const careSearchCaseStudy: StoryCaseStudy = {
  slug: "care-search",
  eyebrow: "Client project at Shenll · Search and agentic AI",
  title: "Healthcare search that can find, answer and act",
  subtitle:
    "Finding and booking a doctor through one search box that moves from keyword search to conversation to an AI agent, and stops for your consent before it acts.",
  intro: [
    "Health-plan apps are starting to give members an AI assistant that can do more than answer: it can search the provider directory, explain what a visit will cost and even book the appointment. That turns search into three jobs at once. The same box might need to return a list, write an answer or take an action.",
    "I designed this for a Shenll client whose name stays confidential. Every name, clinic, price and time on this page is sample data, and the page shares no outcome figures. The decisions draw on patterns from my work on AI actions (Dopamint), complex data and accessibility (Shenll HRMS) and healthcare (MG Living).",
  ],

  question: {
    label: "Design question",
    text: "How should search behave when the same box can return a list, write an answer, or act on your behalf?",
  },

  facts: [
    { label: "Type", value: "Client project at Shenll (client confidential)" },
    { label: "Scenario", value: "Find and book an in-network dermatologist" },
    { label: "Search modes", value: "Keyword, conversational and agentic" },
    { label: "Prototype", value: "Interactive walkthrough on this page, built in React" },
    {
      label: "Status and limits",
      value: "Jan 2025 to Mar 2026. No outcome figures shared. Sample data throughout.",
      wide: true,
    },
  ],

  keyDecisions: {
    heading: "Four decisions that shape the design",
    items: [
      {
        text: "Treat keyword, conversational and agentic search as one search that escalates, not three products.",
        target: "one-search",
      },
      {
        text: "Never end at zero results: say which filter caused it and offer the way out.",
        target: "zero-results",
      },
      {
        text: "AI answers cite their source, and facts come from systems, not the model.",
        target: "sources",
      },
      {
        text: "The agent shows its plan and stops for consent before it acts for you.",
        target: "consent",
      },
    ],
  },

  groups: [
    {
      id: "problem",
      index: "01",
      label: "Problem",
      sections: [
        {
          id: "one-search",
          label: "Decision 1",
          heading: "One search box, three behaviours",
          variant: "decision",
          blocks: [
            {
              type: "prose",
              paragraphs: [
                "A member looking for a dermatologist doesn't think in search modes. They type a word, then ask a question, then want it done. If keyword search, a chat assistant and an agent are separate surfaces, the member has to restate their need each time they switch.",
                "So I treated them as **one search that escalates**. Each step keeps what came before: the filters set in keyword search become context for the question, and the doctor chosen in the answer becomes the goal the agent works toward.",
              ],
            },
            {
              type: "compare",
              caption: "Separate tools make the member start again; one search carries context forward.",
              sides: [
                {
                  label: "Three separate surfaces",
                  steps: [
                    "Search the directory",
                    "Open the chat and re-describe the need",
                    "Call the clinic to book",
                  ],
                  note: "Context is lost at every switch.",
                },
                {
                  label: "One search that escalates",
                  steps: [
                    "Type: results with filters",
                    "Ask: an answer built on those results",
                    "Delegate: the agent books, after consent",
                  ],
                  note: "Each mode starts from what the last one knew.",
                },
              ],
            },
            {
              type: "table",
              caption: "What each search mode returns and what it must not do",
              columns: ["Mode", "Returns, and its limit"],
              rows: [
                [
                  "Keyword search",
                  "A ranked, filterable list. It must not hide why a result is missing.",
                ],
                [
                  "Conversational search",
                  "An answer with sources. It must not state a fact the systems didn't supply.",
                ],
                [
                  "Agentic search",
                  "A completed task. It must not act without the member's informed consent.",
                ],
              ],
            },
            {
              type: "figjam",
              title: "Care Search UX Process & Escalating Search Flow",
              caption:
                "FigJam process mapping how one search input transitions seamlessly from keyword filtering to sourced AI answers and consented agentic booking.",
              phases: [
                {
                  phase: "Frame Three Jobs",
                  notes: [
                    "Analyzed member journeys: browse, ask, delegate",
                    "Identified friction of restarting context across 3 tools",
                    "Set rule: preserve filters & intent across mode shifts",
                  ],
                },
                {
                  phase: "Information Architecture",
                  notes: [
                    "Single Search Entry → 3 Escalating Modes",
                    "Keyword Directory + Filter Recovery",
                    "Sourced Answer + Agent Plan + Consent Gate",
                  ],
                  accent: "cobalt",
                },
                {
                  phase: "User Flows & Wireframes",
                  notes: [
                    "Mapped zero-result recovery (name the blocking filter)",
                    "Designed citation markers [1][2] tied to verified systems",
                    "Added explicit human-in-the-loop consent before booking",
                  ],
                },
                {
                  phase: "Interactive Prototype",
                  notes: [
                    "Built stepped React walkthrough in the case study",
                    "Tested mode transitions & disabled consent preview",
                    "Prepared for moderated member sessions",
                  ],
                },
              ],
              flowTitle: "One Search Box Escalation Flow",
              flowNodes: [
                { label: "Enter query", kind: "start" },
                { label: "Keyword results", kind: "step", branch: "0 matches? Explain filter" },
                { label: "Ask follow-up", kind: "decision", branch: "Cite verified sources" },
                { label: "Agent plans booking", kind: "step" },
                { label: "Stop for user consent", kind: "end" },
              ],
            },
            {
              type: "tree",
              root: "Care Search Information Architecture",
              items: [
                "Unified Search Bar · Persistent query, active filters, mode indicator",
                "Mode 1: Keyword Directory · Ranked provider cards, distance/network filters, zero-result recovery",
                "Mode 2: Conversational Answer · Synthesized cost/coverage answer with inline source citations",
                "Mode 3: Agentic Delegation · Step-by-step booking plan, slot hold, explicit consent gate",
              ],
              caption:
                "Information architecture unifying keyword search, sourced Q&A, and agentic booking under one persistent context.",
            },
            {
              type: "wireframe",
              title: "Structural Wireframes — Escalating Search & Consent Gate",
              caption:
                "Low-fidelity wireframe structure showing how the same search container adapts across keyword, conversational, and agentic states.",
              frames: [
                {
                  name: "Keyword + Filter Recovery",
                  role: "Health-Plan Member",
                  zones: [
                    { label: "Search & Filter Bar", detail: "Specialty query + in-network, distance, and availability chips", span: "full" },
                    { label: "Result / Recovery Zone", detail: "Provider cards OR zero-result explanation naming the blocking filter", span: "full" },
                  ],
                },
                {
                  name: "Agent Plan + Consent Gate",
                  role: "Health-Plan Member",
                  zones: [
                    { label: "Progress Checklist", detail: "Step 1: Verify network · Step 2: Hold slot · Step 3: Book", span: "full" },
                    { label: "Consent Card", detail: "Doctor, clinic, time, estimated copay + Allow / Not now", span: "full" },
                  ],
                },
              ],
            },
          ],
        },
      ],
    },
    {
      id: "walkthrough",
      index: "02",
      label: "Walkthrough",
      sections: [
        {
          id: "try-it",
          label: "Interactive walkthrough",
          heading: "From typing a word to a booked appointment",
          blocks: [
            {
              type: "search-demo",
              demo: {
                label: "Interactive walkthrough · sample data · nothing is booked",
                controlLabel: "Step through the search",
                states: [
                  {
                    id: "type",
                    tab: "Type",
                    mode: "Keyword search",
                    query: "derm",
                    suggestions: [
                      { text: "Dermatologist", kind: "Specialty" },
                      { text: "Pediatric dermatologist", kind: "Specialty" },
                      { text: "Dermatitis", kind: "Condition" },
                    ],
                    caption:
                      "Autocomplete labels what each suggestion finds, so a member can tell a specialty from a condition before they search.",
                  },
                  {
                    id: "results",
                    tab: "Results",
                    mode: "Keyword search",
                    query: "Dermatologist",
                    filters: [
                      { label: "In-network", on: true },
                      { label: "Within 5 mi", on: true },
                      { label: "New patients", on: true },
                      { label: "Weekend hours", on: false },
                    ],
                    resultCount: "3 in-network dermatologists within 5 mi",
                    results: [
                      {
                        name: "Dr. Maya Chen",
                        detail: "Bayview Skin Clinic · 1.3 mi",
                        meta: "In-network · Next opening Tue 10:30 AM",
                      },
                      {
                        name: "Dr. Daniel Ortiz",
                        detail: "Riverside Dermatology · 2.8 mi",
                        meta: "In-network · Next opening Thu 4:00 PM",
                      },
                      {
                        name: "Dr. Priya Raman",
                        detail: "Northgate Medical Group · 4.6 mi",
                        meta: "In-network · Next opening in 3 weeks",
                      },
                    ],
                    caption:
                      "Network status and the next opening sit on every result: the two things a member checks before anything else.",
                  },
                  {
                    id: "no-results",
                    tab: "No results",
                    mode: "Keyword search",
                    query: "Dermatologist",
                    filters: [
                      { label: "In-network", on: true },
                      { label: "Within 5 mi", on: true },
                      { label: "New patients", on: true },
                      { label: "Sunday hours", on: true },
                    ],
                    notice: {
                      tone: "warning",
                      title: "No in-network dermatologists match all 4 filters",
                      text: "Turning off Sunday hours shows 3 results. One out-of-network clinic is open on Sundays.",
                      actions: ["Show out-of-network", "Turn off Sunday hours"],
                    },
                    caption:
                      "Zero results is never a dead end. The page names the filter that caused it and offers the way out.",
                  },
                  {
                    id: "ask",
                    tab: "Ask",
                    mode: "Conversational search",
                    query: "Which of these can see me this week for a rash, and will it be covered?",
                    answer: {
                      text: "Two in-network dermatologists have openings this week: Dr. Maya Chen on Tuesday at 10:30 AM and Dr. Daniel Ortiz on Thursday at 4:00 PM [1]. A specialist visit costs you a $40 copay, and your plan doesn't need a referral for dermatology [2].",
                      sources: [
                        "Provider directory · availability updated today",
                        "Your plan benefits · Specialist visits",
                      ],
                    },
                    caption:
                      "The answer is built on the results the member already saw, and every fact points to the system it came from.",
                  },
                  {
                    id: "unsure",
                    tab: "Unsure",
                    mode: "Conversational search",
                    query: "Is the laser treatment covered?",
                    notice: {
                      tone: "info",
                      title: "Which laser treatment do you mean?",
                      text: "Coverage depends on the procedure, so I don't want to guess. Choose one, or talk to a care advocate.",
                      actions: [
                        "Acne-scar laser",
                        "Lesion removal",
                        "Talk to an advocate",
                      ],
                    },
                    caption:
                      "When confidence is low, the assistant asks instead of guessing, and the human option is always on the screen.",
                  },
                  {
                    id: "plan",
                    tab: "Plan",
                    mode: "Agentic search",
                    query: "Book the earliest one",
                    steps: [
                      { text: "Found Dr. Maya Chen, Tue 10:30 AM, in-network", status: "done" },
                      { text: "Checked your plan: no referral needed", status: "done" },
                      { text: "Waiting for your OK before contacting the clinic", status: "active" },
                      { text: "Book and add to your calendar", status: "waiting" },
                    ],
                    caption:
                      "The agent shows its plan as real steps, and pauses at the first step that acts on the member's behalf.",
                  },
                  {
                    id: "confirm",
                    tab: "Confirm",
                    mode: "Agentic search",
                    query: "Book the earliest one",
                    confirm: {
                      title: "Book this appointment?",
                      rows: [
                        { label: "Doctor", value: "Dr. Maya Chen, Dermatology" },
                        { label: "When", value: "Tue, 10:30 AM" },
                        { label: "Where", value: "Bayview Skin Clinic, 1.3 mi" },
                        { label: "Your cost", value: "$40 copay (from your plan)" },
                        { label: "Shared with clinic", value: "Name, date of birth, plan ID" },
                      ],
                      actions: ["Change", "Book appointment"],
                      note: "Demo only: nothing is booked or shared.",
                    },
                    caption:
                      "Consent is specific: what the agent will do, what it will share, and what it will cost, before anything happens.",
                  },
                  {
                    id: "handoff",
                    tab: "Handoff",
                    mode: "Agentic search",
                    query: "Book the earliest one",
                    steps: [
                      { text: "You approved the booking", status: "done" },
                      { text: "Contacted Bayview Skin Clinic twice, no answer", status: "done" },
                      { text: "Passed to a care advocate with a summary", status: "active" },
                    ],
                    notice: {
                      tone: "info",
                      title: "A care advocate is taking over",
                      text: "They have your request and the steps so far, so you won't need to repeat anything. Expect a call by 5 PM today.",
                      actions: ["Cancel request", "Read the summary"],
                    },
                    caption:
                      "When the agent can't finish, it says so plainly and hands over to a person with the full context.",
                  },
                ],
              },
            },
          ],
        },
      ],
    },
    {
      id: "decisions",
      index: "03",
      label: "Decisions",
      sections: [
        {
          id: "zero-results",
          label: "Decision 2",
          heading: "Never end at zero results",
          variant: "decision",
          blocks: [
            {
              type: "prose",
              paragraphs: [
                "In a provider search, an empty page usually means the filters were too strict, not that no care exists. A member seeing \"No results\" can't tell which.",
                "So the empty state does three things: it says how many filters are on, names the one that removed the results, and offers the next-best options, including out-of-network care, clearly labelled as such.",
              ],
            },
            {
              type: "list",
              items: [
                "Name the filter that caused the empty result",
                "Show how many results come back without it",
                "Offer out-of-network options, labelled",
                "Keep the member's query and other filters as they were",
              ],
            },
          ],
        },
        {
          id: "sources",
          label: "Decision 3",
          heading: "AI explains; systems supply the facts",
          variant: "decision",
          blocks: [
            {
              type: "prose",
              paragraphs: [
                "In Dopamint I set a rule: the AI could suggest an action, but it could never invent the balance or the price. Healthcare raises the stakes on the same rule. Whether a doctor is in-network, what a visit costs and whether a slot is free all have to come from the systems that own those facts, with the source shown.",
                "The model's job is to understand the question, pick the right sources and explain the answer in plain words. When it can't do that confidently, it asks a clarifying question or offers a care advocate instead of guessing.",
              ],
            },
            {
              type: "table",
              caption: "Which layer answers each question",
              columns: ["Question", "Source of the answer"],
              rows: [
                ["What does the member need?", "AI interpretation of the request"],
                ["Is this doctor in-network?", "Provider directory"],
                ["What will the visit cost?", "The member's plan benefits"],
                ["Is the slot still free?", "The clinic's scheduling system, checked at booking"],
                ["Should the agent book it?", "The member's explicit confirmation"],
              ],
            },
            {
              type: "clusters",
              caption: "What the assistant does when it is not confident.",
              groups: [
                {
                  name: "Ask",
                  items: ["Offer the likely meanings as choices", "Keep the member's words visible"],
                },
                {
                  name: "Narrow",
                  items: ["Answer the part it can source", "Say plainly which part it can't"],
                },
                {
                  name: "Hand off",
                  items: ["Offer a care advocate on the same screen", "Pass along a summary"],
                },
              ],
            },
          ],
        },
        {
          id: "consent",
          label: "Decision 4",
          heading: "The agent stops before it acts for you",
          variant: "decision",
          blocks: [
            {
              type: "prose",
              paragraphs: [
                "Booking an appointment means contacting a clinic and sharing personal details. That is a consequential action, so the agent works through visible steps and pauses at permission. The confirmation names exactly what will happen, what will be shared and what it will cost.",
                "Autonomy can grow over time, but it shouldn't start at the top. I think of it as a ladder: **suggest, prepare, ask, act, then act within limits** the member has set. Booking a first appointment sits at **ask**.",
              ],
            },
            {
              type: "states",
              label: "The agent's task, with the exception each step can raise",
              caption: "Every step is visible, and every failure has a next step.",
              states: [
                { name: "Goal", exception: "Request is unclear: ask the member" },
                { name: "Plan", exception: "No in-network match: show options" },
                { name: "Permission", exception: "Member changes details: re-plan" },
                { name: "Act", exception: "Clinic doesn't answer: hand to an advocate" },
                { name: "Verify", exception: "Slot was taken: offer the next one" },
              ],
              outcome: "A confirmed booking the member can see, change or cancel.",
            },
          ],
        },
      ],
    },
    {
      id: "quality",
      index: "04",
      label: "Measuring and access",
      sections: [
        {
          id: "measuring",
          label: "Measuring",
          heading: "How I would measure success",
          blocks: [
            {
              type: "prose",
              paragraphs: [
                "This page shares no results from the client project. These are the measures I would agree with product and analytics teams, because each one maps to a decision above.",
              ],
            },
            {
              type: "table",
              caption: "Search success measures and what each one checks",
              columns: ["Measure", "What it tells you"],
              rows: [
                ["Zero-result rate", "Whether filters and the directory leave members stranded"],
                ["Refinement rate", "How often members have to rephrase to find care"],
                ["Booking completion", "Whether searches with booking intent end in an appointment"],
                ["Answers with a source", "Whether AI answers stay grounded in plan and directory data"],
                ["Advocate handoff rate", "Where the assistant can't finish, and why"],
                ["Time to booking", "Whether delegation actually saves the member time"],
              ],
            },
          ],
        },
        {
          id: "accessibility",
          label: "Accessibility",
          heading: "Accessible by default, including AI states",
          blocks: [
            {
              type: "prose",
              paragraphs: [
                "The walkthrough on this page works with the keyboard: arrow keys move between steps, and a screen reader announces each step as it changes. Step status, filter state and sources are written in text as well as shown with icons, never by colour alone.",
                "In a real product, two more rules matter for AI search: a streamed answer should be announced once it is complete, not word by word, and focus should move to the confirmation when the agent asks for consent.",
              ],
            },
          ],
        },
      ],
    },
    {
      id: "next",
      index: "05",
      label: "Next",
      sections: [
        {
          id: "test-next",
          label: "What I'd test first",
          heading: "What I would test first",
          blocks: [
            {
              type: "list",
              items: [
                "Do members trust an answer more when it shows its source?",
                "Does the zero-results state get people to care faster than an empty page?",
                "Is the consent screen clear about what gets shared?",
                "When do members prefer a person over the agent?",
              ],
            },
            {
              type: "prose",
              paragraphs: [
                "I would start with moderated sessions with health-plan members, using this walkthrough as the prototype, before designing anything further.",
              ],
            },
          ],
        },
      ],
    },
  ],

  previousProject: {
    slug: "dopamint",
    title: "Dopamint",
    line: "Making AI-led crypto actions reviewable before anything moves",
  },

  nextProject: {
    slug: "megathil",
    title: "Megathil",
    line: "Connecting learning, practice and feedback into career readiness",
  },

  metadata: {
    title: "Care search: healthcare search and agentic AI case study",
    description:
      "A Shenll client project by Naveen Kumar: one healthcare search box that moves from keywords to sourced AI answers to an agent that books, with consent.",
  },
}
