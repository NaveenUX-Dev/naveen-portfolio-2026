import type { StoryCaseStudy } from "@/types/story-case-study"

/**
 * Source of truth (2026-12-15): Figma file "Box File - 11-07-2024", design
 * rounds dated 11 Jul to 30 Sep 2024. A Shenll project for Box File, the
 * software vendor; the end client is a hospital network that is NOT named
 * (not yet asked). Naveen was the sole product designer; the product was
 * built and used; auditors worked in Excel workpapers before. No outcome
 * figures. Every person, firm, hospital and location on the screens is sample
 * data, the logo is a neutral mark, and client control text is greyed out.
 * Provenance: VERIFIED = seen in the Figma file; RECONSTRUCTED = derived
 * afterwards from the screens; PROPOSED = recommended, not done.
 */
export const assuranceCaseStudy: StoryCaseStudy = {
  slug: "affirmative-assurance",
  eyebrow: "Client project at Shenll for Box File · Enterprise audit software",
  title: "Hospital Affirmative Assurance System",
  subtitle:
    "An internal audit system for a hospital network: planning an audit, testing every control the same way, collecting evidence and management responses, and turning it all into scored reports.",
  intro: [
    "Internal auditors at a hospital network ran each audit out of Excel workpapers, with a row for every risk. Box File, a software vendor, set out to replace them with a product, and I designed it end to end at Shenll, from the first frames in July 2024 to the final round in September.",
    "The hard part was not any single screen. It was keeping one chain intact: a plan sets which hospital and period is audited, the plan opens business cycles, each cycle holds risks, each risk is tested against its control, failures become exceptions, and exceptions roll up into reports and scores. I designed every screen around that chain.",
    "The hospital network isn't named. Every person, firm, hospital and location on these screens is sample data, the logo is a neutral mark, and the client's own control text is shown as grey lines. The product was built and used; this page shares no outcome figures.",
  ],

  question: {
    label: "Design question",
    text: "How do you move auditors off a spreadsheet they know by heart without losing the rigour, the density or the trail that the spreadsheet gave them?",
  },

  facts: [
    { label: "Type", value: "Client project at Shenll for Box File, a software vendor" },
    { label: "My role", value: "Sole product designer, end to end" },
    { label: "Platform", value: "Desktop web application, designed at 1440 px" },
    { label: "Tools", value: "Figma" },
    { label: "Timeline", value: "July to September 2024, from the dated rounds in the file" },
    { label: "Status", value: "Built and used" },
    {
      label: "Evidence and limits",
      value:
        "Screens are the real final designs with sample names. Research artefacts marked Reconstructed were made afterwards from the product; items marked Proposed were not done. No outcome figures are shared.",
      wide: true,
    },
  ],

  cover: {
    src: "/images/projects/aas-plan-list.webp",
    alt: "Audit Planning screen: a table of audit plans with hospital, location, financial year, reporting period, an Active or Inactive status chip, completion percentage and an Auditing details link, with filters above and a Create Audit Planning button.",
    label: "Verified · final design, Sep 2024 · sample names",
  },

  keyDecisions: {
    heading: "Six decisions that shape the product",
    items: [
      {
        text: "One workpaper form for every control, so every risk is tested the same way.",
        target: "one-workpaper",
      },
      {
        text: "Keep the spreadsheet's shape where auditors scan, and drop it where they act.",
        target: "spreadsheet-shape",
      },
      {
        text: "Show how the control score is worked out next to the answers that drive it.",
        target: "visible-score",
      },
      {
        text: "Turn audit planning from a one-off form into a list of plans with status.",
        target: "planning-list",
      },
      {
        text: "Every score carries its number, not only a colour.",
        target: "score-colour",
      },
      {
        text: "Put the audit framework in settings, not in code: library, entities and permissions.",
        target: "configurable",
      },
    ],
  },

  groups: [
    /* ---------------------------------------------------------------- 01 */
    {
      id: "context",
      index: "01",
      label: "Context",
      sections: [
        {
          id: "provenance",
          label: "How to read this page",
          heading: "What is evidence and what is reconstruction",
          blocks: [
            {
              type: "prose",
              paragraphs: [
                "This project ran fast and inside a client's process, so the Figma file holds the product, not a research archive. To be honest about that, every artefact on this page carries one of three labels.",
              ],
            },
            {
              type: "table",
              caption: "Provenance labels used on this page",
              columns: ["Label", "What it means"],
              rows: [
                [
                  "Verified",
                  "Seen directly in the Figma file: screens, labels, navigation, fields, dates of design rounds.",
                ],
                [
                  "Reconstructed",
                  "Made afterwards from the verified screens and audit domain knowledge: personas, journeys, the lifecycle, the token list. Not historical work.",
                ],
                [
                  "Proposed",
                  "A recommendation that was not done: usability tests, responsive layouts, accessibility fixes, future features.",
                ],
              ],
            },
            {
              type: "table",
              caption: "Source register: where the verified facts come from",
              columns: ["Source in the Figma file", "What it establishes"],
              rows: [
                ["Cover page", "Product name, start date 11 Jul 2024, client Box File, my role"],
                [
                  "UI and UX Research page",
                  "Three dated UI rounds, 23 to 25 Jul 2024, and the Entity Setup screen",
                ],
                [
                  "Final design page",
                  "Rounds dated 23, 26, 29 and 30 Jul and 30 Sep 2024: every module on this page",
                ],
                [
                  "Wireframe page",
                  "An earlier version of the product with four navigation items and a standalone audit plan form. Screens from an unrelated project on the same page are excluded.",
                ],
              ],
            },
          ],
        },
        {
          id: "background",
          label: "Background",
          heading: "What affirmative assurance means here",
          blocks: [
            {
              type: "prose",
              paragraphs: [
                "**General context.** An internal audit gives a hospital's management independent assurance that its controls work: that bills are raised correctly, purchases are approved, assets are tracked and patient data is protected. Auditors take a risk, find the control meant to prevent it, test a sample, and report where the control failed. In finance-heavy organisations these controls are also tested for internal financial reporting, which is why the product tags each control as ICOFR or not.",
                "**In this product.** Affirmative assurance is the positive statement that each control was tested and found effective, or an exception was raised. The product organises a hospital's activity into nine business cycles, and every risk in every cycle gets the same test, the same evidence trail and the same score.",
              ],
            },
            {
              type: "clusters",
              caption:
                "Verified: the nine business cycles an auditor chooses from on the Cycles screen.",
              groups: [
                { name: "Money in", items: ["Revenue", "Doctor Fees", "Cash management"] },
                { name: "Money out", items: ["Procure to Pay", "Expenses", "Hire to Retire"] },
                {
                  name: "What the hospital holds",
                  items: ["Inventory management", "Asset management", "IT General controls"],
                },
              ],
            },
          ],
        },
        {
          id: "challenge",
          label: "Business challenge",
          heading: "Why the spreadsheet stopped working",
          blocks: [
            {
              type: "prose",
              paragraphs: [
                "The one confirmed fact is the starting point: auditors worked in Excel workpapers. The problems below are **inferred problem hypotheses** from that fact and from what the product had to solve. They are not client statements.",
              ],
            },
            {
              type: "cascade",
              chains: [
                {
                  title: "Inferred: one workbook per audit",
                  steps: [
                    "Each audit lives in its own file",
                    "Progress across hospitals can't be seen in one place",
                    "Planning and follow-up depend on who has which file",
                  ],
                },
                {
                  title: "Inferred: free-form cells",
                  steps: [
                    "Two auditors fill the same risk differently",
                    "Scores can't be compared between hospitals",
                    "Management reports need manual clean-up",
                  ],
                },
                {
                  title: "Inferred: evidence and replies by email",
                  steps: [
                    "Proof sits apart from the control it supports",
                    "Management responses arrive late or get lost",
                    "The trail an auditor must defend is incomplete",
                  ],
                },
              ],
            },
            {
              type: "table",
              caption:
                "Problem landscape: each inferred problem, who it hurts, and the verified feature that answers it",
              columns: ["Inferred problem and who it affects", "Verified feature in the product"],
              rows: [
                [
                  "Planning scattered across files (audit lead)",
                  "Audit Planning: one list of plans by hospital, location, financial year and quarter, with status and completion",
                ],
                [
                  "Inconsistent testing (auditor)",
                  "One workpaper form per control with fixed fields and dropdowns",
                ],
                [
                  "Evidence detached from controls (auditor, reviewer)",
                  "Annexure upload on every control, listed under the control",
                ],
                [
                  "Late management replies (process owner)",
                  "Submit for Response, then a Management Response field on the same control",
                ],
                [
                  "No view across the audit (management)",
                  "Exceptions Summary, Management Summary and PAM Scoring",
                ],
                [
                  "Hard-coded frameworks (administrator)",
                  "Library, Entity Setup and Roles & Permissions in Settings",
                ],
              ],
            },
          ],
        },
      ],
    },

    /* ---------------------------------------------------------------- 02 */
    {
      id: "discovery",
      index: "02",
      label: "Discovery",
      sections: [
        {
          id: "research",
          label: "Discovery",
          heading: "Understanding the audit before drawing it",
          blocks: [
            {
              type: "prose",
              paragraphs: [
                "I started by understanding the workpaper itself. An audit workpaper is a risk and control matrix: a row per risk, and dozens of columns for the control, its owners, its nature, the test, the sample, the result and the reply. Those columns became the fields of the product, which is why the Exceptions Summary still reads like the matrix.",
                "The Figma file records UI rounds, not interviews, surveys or workshops, so I make no claim to them. The artefacts below are a **retrospective reconstruction based on available product evidence**: the framework I would use to brief this project again.",
              ],
            },
            {
              type: "architecture",
              title: "Reconstructed stakeholder map",
              caption:
                "Reconstructed: who touches an audit, ordered from setting it up to reading its result. Roles come from screen evidence: the Auditor label, the External Auditor role, Firm Users and Employees, functional owners, and the management reports.",
              nodes: [
                { label: "Administrator", detail: "Sets up entities, library, users and permissions", badge: "Settings" },
                { label: "Audit lead", detail: "Plans audits by hospital, period and cycle", badge: "Audit Planning" },
                { label: "Auditor", detail: "Tests each control and raises exceptions", badge: "Cycles" },
                { label: "Process owner", detail: "Functional owner who answers each exception", badge: "Response" },
                { label: "Management", detail: "Reads scores and the audit report", badge: "Reports" },
              ],
            },
            {
              type: "clusters",
              caption:
                "Reconstructed assumption map: what the screens show we knew, and what the design assumed.",
              groups: [
                {
                  name: "Known from the product",
                  items: [
                    "Audits are scoped by hospital, location, region, legal entity, year and quarter",
                    "Risks follow a numbered cycle, sub-cycle and process tree",
                    "Each control has three tiers of functional owner",
                    "Previous-year and current-year findings are tracked separately",
                  ],
                },
                {
                  name: "Assumed by the design",
                  items: [
                    "Auditors work one risk at a time, in order",
                    "Management answers per control, not per report",
                    "Audit firm staff and hospital employees need different access",
                    "Leaders read scores before they read findings",
                  ],
                },
                {
                  name: "To validate",
                  items: [
                    "How many risks an auditor tests in one sitting",
                    "Whether the Exceptions Summary is used to edit or only to review",
                    "Which report management opens first",
                  ],
                },
              ],
            },
            {
              type: "list",
              items: [
                "Key design question 1: what must stay identical for every control so scores can be compared?",
                "Key design question 2: where does an auditor need the whole matrix, and where only one row?",
                "Key design question 3: how does a finding travel to the process owner and back without email?",
                "Key design question 4: what does management need to see before any detail?",
              ],
            },
          ],
        },
        {
          id: "personas",
          label: "Personas",
          heading: "Four role profiles, not four people",
          blocks: [
            {
              type: "prose",
              paragraphs: [
                "These are **reconstructed design personas**: role profiles built from what the screens let each role do. They have no names, quotes or demographics because none were researched.",
              ],
            },
            {
              type: "contributions",
              columns: [
                {
                  category: "Auditor",
                  scope: "Goal: test every assigned control and defend the result",
                  items: [
                    "Tasks: work through risks in a cycle, record the test, attach evidence, raise exceptions",
                    "Needs: the risk and control in view while filling the form",
                    "Pain: re-typing the same structure for every risk",
                    "Permissions: edit own workpapers, submit for response",
                    "Success: every risk tested, nothing left in draft",
                  ],
                },
                {
                  category: "Audit lead",
                  scope: "Goal: run audits across hospitals on schedule",
                  items: [
                    "Tasks: create plans, choose applicable cycles, follow completion",
                    "Needs: status and completion across every plan",
                    "Pain: chasing progress file by file",
                    "Permissions: create and manage plans",
                    "Success: plans complete within the quarter",
                  ],
                },
                {
                  category: "Process owner",
                  scope: "Goal: answer findings about their process",
                  items: [
                    "Tasks: read the exception, write the management response",
                    "Needs: the finding and recommendation in plain words",
                    "Pain: findings arriving out of context by email",
                    "Permissions: respond, not edit the test",
                    "Success: responses given before final submission",
                  ],
                },
                {
                  category: "Administrator",
                  scope: "Goal: keep the framework and access correct",
                  items: [
                    "Tasks: maintain hospitals, cycles, library, users and roles",
                    "Needs: one place for every master list",
                    "Pain: framework changes needing a developer",
                    "Permissions: full settings access",
                    "Success: a new hospital or risk added without code",
                  ],
                },
              ],
            },
          ],
        },
        {
          id: "hmw",
          label: "Problem statement",
          heading: "The problem, and the questions I designed against",
          blocks: [
            {
              type: "quote",
              text: "Auditors need to test hundreds of hospital controls the same way, every quarter, and hand findings to the right owner, because management can only trust a score when every control behind it was tested and answered the same way.",
            },
            {
              type: "clusters",
              caption: "How might we questions, each with the reason it mattered.",
              groups: [
                {
                  name: "Consistency",
                  items: [
                    "How might we help auditors assess risks and controls consistently?",
                    "Why: without it, scores can't be compared between hospitals.",
                  ],
                },
                {
                  name: "Planning",
                  items: [
                    "How might we make audit planning easy to coordinate?",
                    "Why: every later step hangs off the plan's hospital and period.",
                  ],
                },
                {
                  name: "Traceability",
                  items: [
                    "How might we keep evidence attached to the control it proves?",
                    "Why: an auditor has to defend each result months later.",
                  ],
                },
                {
                  name: "Visibility",
                  items: [
                    "How might we make audit progress and results visible to management?",
                    "Why: leaders act on scores, then read findings.",
                  ],
                },
              ],
            },
          ],
        },
      ],
    },

    /* ---------------------------------------------------------------- 03 */
    {
      id: "structure",
      index: "03",
      label: "Structure",
      sections: [
        {
          id: "ia",
          label: "Information architecture",
          heading: "Six areas, ordered by how often they're used",
          blocks: [
            {
              type: "prose",
              paragraphs: [
                "I structured the information architecture around the auditor's day, not the database. Dashboards and Cycles come first because they are opened daily; Audit Planning and Settings sit at the end because they are set up once a quarter or less. I kept navigation modules separate from workflows inside them: Cycles is a module, testing a risk is a workflow inside it.",
              ],
            },
            {
              type: "figure",
              src: "/images/projects/aas-information-architecture.webp",
              width: 1600,
              height: 1408,
              alt: "Information architecture of the Hospital Affirmative Assurance System as a tree with six areas. Dashboards. Cycles: nine business cycles, sub-cycles and processes, risks and workpapers. Exceptions Summary. Reports: Internal Audit Report, Management Summary, PAM Scoring. Audit Planning: list of plans, create plan, auditing details, applicable cycles. Settings: Entity Setup with eight master lists, Roles and Permissions, User Creation for employees and firm users, Library and Templates.",
              label: "Verified · redrawn in FigJam from the final design",
              caption: "The primary navigation of the final design and what sits under each area.",
              annotations: [],
            },
            {
              type: "clusters",
              caption:
                "Verified: what sits under each area. Entity Setup alone holds eight master lists.",
              groups: [
                {
                  name: "Cycles",
                  items: [
                    "Nine business cycles",
                    "Sub-cycles and processes",
                    "Numbered risks, each with a workpaper",
                  ],
                },
                {
                  name: "Reports",
                  items: ["Internal Audit Report (IAR)", "Management Summary", "PAM Scoring"],
                },
                {
                  name: "Audit Planning",
                  items: ["List of plans", "Create plan", "Auditing details", "Applicable cycles"],
                },
                {
                  name: "Settings",
                  items: [
                    "Entity Setup: Hospital, Location, Region, Legal Entity, Audit Cycles, Designation, Department, Roles",
                    "Roles & Permissions",
                    "User Creation: Employees, Firm Users",
                    "Library and Templates",
                  ],
                },
              ],
            },
          ],
        },
        {
          id: "lifecycle",
          label: "Audit lifecycle",
          heading: "One audit, four roles, one trail",
          blocks: [
            {
              type: "prose",
              paragraphs: [
                "I mapped the audit workflow as one lifecycle that passes between roles. The buttons on the workpaper, Save, Submit for Response and Final Submission, are the hand-offs; the lanes below are reconstructed from those buttons and the fields around them.",
              ],
            },
            {
              type: "swimlane",
              caption:
                "Reconstructed: the audit lifecycle across roles, built from the verified buttons and fields. The administrator's setup comes before any audit, so it sits outside the lanes.",
              lanes: ["Audit lead", "Auditor", "Process owner", "Management"],
              steps: [
                { lane: "Audit lead", text: "Create a plan: hospital, period, applicable cycles" },
                { lane: "Auditor", text: "Test each risk on its workpaper and Save" },
                { lane: "Auditor", text: "Raise an exception with evidence, then Submit for Response" },
                { lane: "Process owner", text: "Write the management response" },
                { lane: "Auditor", text: "Review the reply, then Final Submission" },
                { lane: "Management", text: "Read the IAR, Management Summary and PAM score" },
              ],
            },
          ],
        },
        {
          id: "journeys",
          label: "User journeys",
          heading: "The three journeys that carry the product",
          blocks: [
            {
              type: "flow",
              label: "Journey 1 · Audit planning",
              caption:
                "Reconstructed from the verified planning screens. Entry: Audit Planning. Completion: a plan with its cycles, listed as Active.",
              steps: [
                { text: "Open Audit Planning and choose Create Audit Planning", actor: "Audit lead" },
                {
                  text: "Pick hospital, location, region, legal entity, financial year and reporting period",
                  actor: "Audit lead",
                  inputs: ["Entity Setup lists"],
                },
                {
                  text: "Choose the applicable cycles",
                  actor: "Audit lead",
                  branch: { when: "A cycle doesn't apply to this hospital", path: ["Leave it out", "It won't appear in this audit's scores"] },
                },
                { text: "Plan appears in the list with status and completion", actor: "System" },
              ],
            },
            {
              type: "flow",
              label: "Journey 2 · Audit execution",
              caption:
                "Reconstructed from the verified workpaper. Entry: Cycles. Completion: every risk in the cycle at Final Submission.",
              steps: [
                { text: "Choose a cycle, then a process and the first risk", actor: "Auditor" },
                { text: "Read the risk and control at the top of the workpaper", actor: "Auditor" },
                {
                  text: "Record gaps, control attributes, sampling and the result",
                  actor: "Auditor",
                  inputs: ["Dropdowns for fixed values", "Free text for findings"],
                },
                {
                  text: "Mark whether there is an exception, for previous or current year",
                  actor: "Auditor",
                  branch: { when: "Control effective", path: ["No exception", "Save and move to the next risk"] },
                },
                { text: "Write the observation and recommendation, attach evidence", actor: "Auditor" },
                { text: "Submit for Response", actor: "Auditor" },
                { text: "Management response recorded on the same control", actor: "Process owner" },
                { text: "Final Submission locks the control", actor: "Auditor" },
              ],
            },
            {
              type: "flow",
              label: "Journey 3 · Reporting",
              caption:
                "Reconstructed from the verified report screens. Entry: Reports. Completion: a PDF for management.",
              steps: [
                { text: "Open Reports and pick the hospital and period", actor: "Audit lead" },
                { text: "Read the Internal Audit Report: every observation with its control and evidence", actor: "Audit lead" },
                { text: "Check the Management Summary: cycle and process scores against last year", actor: "Management" },
                { text: "Check PAM Scoring: weighted score per cycle and the total", actor: "Management" },
                { text: "Export to PDF", actor: "Audit lead" },
              ],
            },
            {
              type: "table",
              caption: "Reconstructed edge cases each journey has to survive",
              columns: ["Situation", "How the design handles it"],
              rows: [
                ["A cycle has no tested risks yet", "Its rows stay in the score tables, empty, so gaps are visible rather than hidden"],
                ["A finding repeats from last year", "PY and CY checkboxes record both; the IAR lists previous-year observations separately"],
                ["Evidence is a large or odd file", "Upload accepts PDF, Doc and xlsx, up to 10 MB, shown next to the field"],
                ["The process owner hasn't answered", "Final Submission stays unavailable until the control has a response"],
              ],
            },
          ],
        },
      ],
    },

    /* ---------------------------------------------------------------- 04 */
    {
      id: "decisions",
      index: "04",
      label: "Decisions",
      sections: [
        {
          id: "wireframes",
          label: "Early version",
          heading: "From an earlier version to the final structure",
          blocks: [
            {
              type: "prose",
              paragraphs: [
                "The file has no separate grey-box wireframes for this product: the earliest frames are already mid-fidelity. The Wireframe page keeps an earlier version, and comparing it with the final design shows how the structure grew.",
              ],
            },
            {
              type: "figure",
              src: "/images/projects/aas-early-plan.webp",
              width: 1440,
              height: 1099,
              alt: "Earlier version: navigation with only Dashboards, Cycles, Exceptions Summary and Reports, and a centred Audit Plan form with Name of Hospital, Location, Region and Legal Entity dropdowns and two buttons, Auditing Details and Auditing Cycles.",
              label: "Verified · earlier version, Wireframe page · sample names",
              caption:
                "The earlier version: four navigation items and the audit plan as a one-off form with no year or period.",
              annotations: [
                { text: "Only four areas: no Audit Planning, no Settings", x: 30, y: 4 },
                { text: "Plan scoped by place only, not by year or quarter", x: 50, y: 45 },
                { text: "Plan leads straight into cycles", x: 58, y: 71 },
              ],
            },
            {
              type: "architecture",
              title: "Reconstructed layout skeleton of the workpaper",
              caption:
                "Reconstructed low-fidelity view of the final workpaper layout, from left to right and top to bottom.",
              nodes: [
                { label: "Global navigation", detail: "Six areas, user and alerts on the right" },
                { label: "Risk list", detail: "Cycle selector, then numbered risks; current one highlighted" },
                { label: "Risk and control", detail: "Read-only, on a tinted panel" },
                { label: "Assessment form", detail: "Two-column fields, then findings and evidence" },
                { label: "Control information", detail: "Score inputs and result" },
                { label: "Actions", detail: "Save, Submit for Response, Final Submission" },
              ],
            },
          ],
        },
        {
          id: "one-workpaper",
          label: "Decision 1",
          heading: "One workpaper form for every control",
          variant: "decision",
          blocks: [
            {
              type: "prose",
              paragraphs: [
                "**Problem.** In a spreadsheet, every auditor can shape the row a little differently, and comparison breaks. **Alternatives.** Editing in the grid itself keeps context but not consistency; a wizard per risk is consistent but slow across a whole cycle. **Decision.** One form per risk, the same for every control in every cycle, with the risk list on the left so the auditor moves through the cycle without leaving the page. **Trade-off.** The form is long, and an auditor loses the side-by-side view of neighbouring rows. **Benefit.** Every control is answered with the same fields and values, which is what makes the scores comparable.",
                "I kept the risk and control read-only at the top, on a tinted panel, so the auditor always tests against the wording in the library rather than retyping it. Fields with fixed answers, such as key control, ICOFR, effectiveness and risk class, are dropdowns; only findings are free text.",
              ],
            },
            {
              type: "figure",
              src: "/images/projects/aas-workpaper.webp",
              width: 1470,
              height: 2702,
              alt: "The workpaper for risk 1.2.1.1 in Patient Registration: a risk list on the left, read-only risk and control descriptions, two columns of assessment fields, an exception dropdown with PY and CY checkboxes, observation, recommendation and management response fields, an annexure upload, a Control Information panel with score inputs, and Save, Submit For Response and Final Submission buttons.",
              label: "Verified · final design, Sep 2024 · sample names, sample control text",
              caption:
                "The workpaper: the same form for every risk, with the cycle's risk list beside it.",
              annotations: [
                { text: "Risk list for the cycle: move through risks without leaving the page", x: 18, y: 11 },
                { text: "Risk and control are read-only, from the library", x: 60, y: 10 },
                { text: "Fixed answers as dropdowns, so values match across auditors", x: 61, y: 35 },
                { text: "Exception, marked for previous and current year", x: 52, y: 57 },
                { text: "Evidence uploads stay attached to this control", x: 60, y: 72 },
                { text: "Score inputs and result beside the answers", x: 40, y: 84 },
                { text: "Hand-offs: Save, Submit for Response, Final Submission", x: 57, y: 95 },
              ],
            },
          ],
        },
        {
          id: "spreadsheet-shape",
          label: "Decision 2",
          heading: "Keep the spreadsheet's shape where auditors scan",
          variant: "decision",
          blocks: [
            {
              type: "prose",
              paragraphs: [
                "**Problem.** Auditors came from Excel, where an audit is read by scanning across the matrix. A product made only of forms would have taken that view away. **Decision.** I split the two jobs: act on one row in the workpaper, scan every row in the Exceptions Summary, which keeps the matrix's columns, including the assertion checkboxes, and adds filters for sub-process, risk class and control class. **Trade-off.** The summary is very wide and scrolls sideways, which I accepted because it mirrors the sheet auditors already know. **Benefit.** The move from Excel kept the view auditors trusted, while editing moved to a form that keeps answers consistent.",
              ],
            },
            {
              type: "figure",
              src: "/images/projects/aas-exceptions.webp",
              width: 2330,
              height: 1007,
              alt: "Exceptions Summary: a wide table with columns for process, sub-process, risk, risk description, control description, control gaps, compensating controls, frequency, method, execution method, nature and a row of assertion checkboxes, with filter chips and pagination. Long client text is shown as grey lines.",
              label: "Verified · final design, Sep 2024 · client text greyed out",
              caption:
                "The Exceptions Summary keeps the matrix: the left half of a table that runs to dozens of columns.",
              annotations: [
                { text: "Filter by sub-process, risk class and control class", x: 6, y: 11 },
                { text: "Client wording greyed out on this page", x: 34, y: 40 },
                { text: "Assertion checkboxes, exactly as in the workbook", x: 86, y: 30 },
              ],
            },
            {
              type: "compare",
              caption: "Inferred before, verified after: where each job happens.",
              sides: [
                {
                  label: "Excel workpaper (before)",
                  steps: ["Scan and edit in the same grid", "Evidence and replies in email", "Scores worked out by hand"],
                  note: "Inferred from the confirmed Excel starting point.",
                },
                {
                  label: "The product (after)",
                  steps: ["Scan in the Exceptions Summary", "Edit one control in its workpaper", "Evidence, reply and score on the control"],
                  note: "Verified in the final design.",
                },
              ],
            },
          ],
        },
        {
          id: "visible-score",
          label: "Decision 3",
          heading: "Show the score next to the answers that drive it",
          variant: "decision",
          blocks: [
            {
              type: "prose",
              paragraphs: [
                "**Problem.** A score that appears only in a report feels arbitrary to the auditor who produced it. **Decision.** I put a Control Information panel at the foot of every workpaper that lists each weight and threshold and the formula itself, CTS = Efs/2 + Exs. **Trade-off.** It exposes audit maths that some users won't need, so the panel collapses. **Benefit.** An auditor can see how a change in effectiveness moves the score before submitting.",
              ],
            },
            {
              type: "fanin",
              caption:
                "Verified inputs from the Control Information panel; how they combine is shown on the panel as CTS = Efs/2 + Exs.",
              inputs: [
                { source: "RdW, CtW, TW", effect: "Risk, control and total weights" },
                { source: "Efc and Z", effect: "Effectiveness against the threshold" },
                { source: "Exist of controls", effect: "Whether a control exists at all" },
                { source: "Score of exceptions", effect: "What the test found" },
              ],
              target: { name: "Control test score (CTS)", result: "Feeds cycle and PAM scores" },
            },
          ],
        },
        {
          id: "planning-list",
          label: "Decision 4",
          heading: "Audit planning became a list of plans",
          variant: "decision",
          blocks: [
            {
              type: "prose",
              paragraphs: [
                "**Problem.** In the earlier version, planning was a single form that led straight into cycles, with no list of plans to return to. **Exploration.** The file keeps the standalone form in later rounds too, now with financial year, reporting period and an Applicable Cycles step. **Decision.** I made Audit Planning its own area: a list of every plan with hospital, location, year, quarter, status and completion, and creation in a modal over that list. **Trade-off.** One more area in the navigation. **Benefit.** The audit lead sees every audit in one place and can follow completion without opening each one.",
              ],
            },
            {
              type: "figure",
              src: "/images/projects/aas-plan-scope.webp",
              width: 1440,
              height: 1099,
              alt: "The audit plan form with Name of Hospital, Location, Region, Legal Entity, Financial Year and Reporting Period fields, and Auditing Details and Applicable Cycles buttons.",
              label: "Verified · Sep 2024 round · sample names",
              caption: "The plan form gained year and period, and a step to choose which cycles apply.",
              annotations: [
                { text: "Financial year and reporting period added", x: 50, y: 52 },
                { text: "Choose applicable cycles instead of all nine", x: 58, y: 79 },
              ],
            },
            {
              type: "figure",
              src: "/images/projects/aas-plan-create.webp",
              width: 1440,
              height: 1099,
              alt: "Audit Planning list with a Create Audit Planning modal open over it, asking for hospital, location, region, legal entity, financial year and reporting period, with a Click Create button.",
              label: "Verified · final design, Sep 2024 · sample names",
              caption: "Creation moved into a modal, so the list of plans stays the home of planning.",
              annotations: [
                { text: "The list stays visible behind the modal", x: 15, y: 45 },
                { text: "Same scope fields as the form", x: 50, y: 50 },
              ],
            },
          ],
        },
        {
          id: "score-colour",
          label: "Decision 5",
          heading: "Every score carries its number",
          variant: "decision",
          blocks: [
            {
              type: "prose",
              paragraphs: [
                "**Problem.** Management reads scores at a glance, and a colour alone fails anyone who can't tell green from amber, and fails every printed black-and-white PDF. **Decision.** Scores are rings coloured by band, green for 80 to 100, amber for 70 to 80 and red below 70, with the percentage printed inside, and the legend on the report. **Trade-off.** Rings take more space than a coloured cell. **Benefit.** The score reads correctly without colour.",
              ],
            },
            {
              type: "legibility",
              caption:
                "Verified bands from the report legend. Colour marks the band; the number carries the meaning.",
              before: "Colour only",
              after: "Colour and number",
              states: ["80 to 100", "70 to 80", "Below 70"],
            },
          ],
        },
        {
          id: "configurable",
          label: "Decision 6",
          heading: "The audit framework lives in settings, not in code",
          variant: "decision",
          blocks: [
            {
              type: "prose",
              paragraphs: [
                "**Problem.** Hospitals, cycles and the risk library change every year, and a product that hard-codes them needs a developer for each change. **Decision.** I put every master list in Settings: Entity Setup for eight kinds of entity, a Library where each risk is defined by cycle, sub-cycle, process, risk number, description, control framework and function, and Roles & Permissions as a grid. **Trade-off.** More screens to design and to maintain. **Benefit.** An administrator can add a hospital or a risk without a release, which suits a vendor selling to more than one client.",
              ],
            },
            {
              type: "gallery",
              caption: "Verified: the three settings that make the framework configurable.",
              items: [
                {
                  src: "/images/projects/aas-entity.webp",
                  alt: "Entity Setup with tabs for Hospital, Location, Region, Legal Entity, Audit Cycles, Designation, Department and Roles, a hospital table with an Active status dropdown and an Edit and Delete menu.",
                  title: "Entity Setup",
                  label: "Sample names",
                },
                {
                  src: "/images/projects/aas-library.webp",
                  alt: "Library modal with fields for Cycle, Subcycle level 1 and 2, Process number, Process, Sub process number, Sub processes, Risk No, Risk Description, Control Framework and Function.",
                  title: "Library",
                  label: "Verified",
                },
                {
                  src: "/images/projects/aas-roles.webp",
                  alt: "Roles & Permissions for the External Auditor role: rows for Entity Set up, Roles & Permissions, User Creation and Templates, each with Create, Read, Update, Active/Deactive and Activities checkboxes.",
                  title: "Roles & Permissions",
                  label: "Verified",
                },
              ],
            },
          ],
        },
      ],
    },

    /* ---------------------------------------------------------------- 05 */
    {
      id: "interface",
      index: "05",
      label: "Final UI",
      sections: [
        {
          id: "design-system",
          label: "Design system",
          heading: "A small visual language, reconstructed from the screens",
          blocks: [
            {
              type: "prose",
              paragraphs: [
                "There is no documented design system in the file: no shared variables, and the final page uses about 120 component instances across more than 26,000 layers. The tokens below are **reconstructed** by sampling the final screens. They are what a developer would have needed, and their gaps are part of what I learned.",
              ],
            },
            {
              type: "table",
              caption: "Reconstructed tokens, sampled from the final screens",
              columns: ["Token", "Value and use"],
              rows: [
                ["Primary teal", "#007C9D: active navigation, page titles, panel headers"],
                ["Action orange", "#ED803A: primary buttons such as Submit, Create and Export to PDF"],
                ["Canvas", "#F4F5F9 behind white cards"],
                ["Text", "#161616 for content"],
                ["Link blue", "#3284FE: Auditing details and evidence files"],
                ["Status: active", "Chip on #CEF4DC"],
                ["Status: inactive", "Chip on #FFEBEB"],
                ["Score bands", "Green 80 to 100, amber 70 to 80, red below 70"],
                ["Type in use", "Calibri, DM Sans and Urbanist, verified from the text layers"],
              ],
            },
            {
              type: "specimen",
              label: "Core components",
              caption:
                "Reconstructed from the final screens: each component in the states the screens show.",
              rows: [
                { kind: "button", name: "Primary", rule: "One per view, for the step that moves work forward", sample: "Submit", states: ["Default", "Disabled"] },
                { kind: "button", name: "Secondary", rule: "Outlined, for Save and Cancel", sample: "Save", states: ["Default"] },
                {
                  kind: "input",
                  name: "Select",
                  rule: "Every field with a fixed set of answers",
                  field: "Control Effectiveness",
                  value: "Effective",
                  error: "Choose an effectiveness before submitting",
                  states: ["Default", "Filled", "Error"],
                },
                { kind: "status", name: "Status chip", rule: "Plans and entities, always with a word", states: ["Active", "Inactive"] },
              ],
            },
          ],
        },
        {
          id: "screens",
          label: "Final screens",
          heading: "The product, module by module",
          blocks: [
            {
              type: "subheading",
              text: "Dashboard: the first view of the audit year",
            },
            {
              type: "figure",
              src: "/images/projects/aas-dashboard.webp",
              width: 1440,
              height: 1099,
              alt: "Dashboard with Overall Audit Ratings pie chart, Issues by Branch bar chart, tiles for total, completed and pending audits and issues identified, an Issues/Remediation Status bar chart and an Audit Schedule timeline by cycle.",
              label: "Verified · final design, Sep 2024 · sample data",
              caption:
                "Objective: show audit progress and issues across branches. It is also the least resolved screen, which I come back to under Reflection.",
              annotations: [
                { text: "Audit counts as tiles", x: 81, y: 22 },
                { text: "Issues by branch", x: 39, y: 24 },
                { text: "Audit schedule by cycle", x: 74, y: 70 },
              ],
            },
            {
              type: "subheading",
              text: "Cycles: choose where to test",
            },
            {
              type: "figure",
              src: "/images/projects/aas-cycles.webp",
              width: 1440,
              height: 1099,
              alt: "Cycles screen with nine tiles: Revenue, Procure to Pay, Doctor Fees, Hire to Retire, Expenses, Inventory management, Asset management, Cash management and IT General controls, with Cancel and Submit buttons.",
              label: "Verified · final design, Sep 2024",
              caption:
                "Objective: start testing in one cycle. Nine large tiles with icons, because this choice is made often and should be fast.",
              annotations: [
                { text: "Nine cycles, one tile each", x: 50, y: 50 },
                { text: "Submit opens the cycle's first risk", x: 58, y: 88 },
              ],
            },
            {
              type: "subheading",
              text: "Reports: the same audit, three depths",
            },
            {
              type: "figure",
              src: "/images/projects/aas-iar.webp",
              width: 1440,
              height: 1180,
              alt: "Internal Audit Report with a report menu on the left, Export to PDF, the hospital and period, and an Observation Summary table of control numbers, observations, annexure files, cycle and process.",
              label: "Verified · final design, Sep 2024 · sample names",
              caption:
                "Internal Audit Report: every observation with its control number, evidence file, cycle and process. Detailed current-year and previous-year observations follow below it.",
              annotations: [
                { text: "Three reports from one audit", x: 13, y: 26 },
                { text: "Evidence file linked on every observation", x: 41, y: 68 },
                { text: "Export to PDF for the audit committee", x: 88, y: 21 },
              ],
            },
            {
              type: "figure",
              src: "/images/projects/aas-mgmt.webp",
              width: 1440,
              height: 1700,
              alt: "Management Summary with cycle-level scores comparing 2023-2024 and 2024-2025 as coloured rings with percentages, and process-level scores below.",
              label: "Verified · final design, Sep 2024 · sample names, sample scores",
              caption:
                "Management Summary: cycle and process scores against last year, so management sees direction as well as level.",
              annotations: [
                { text: "This year against last year, per cycle", x: 74, y: 33 },
                { text: "Cycles not yet tested stay visible, empty", x: 30, y: 49 },
                { text: "Process-level scores with a reference to the risk", x: 60, y: 80 },
              ],
            },
            {
              type: "figure",
              src: "/images/projects/aas-pam.webp",
              width: 1568,
              height: 1966,
              alt: "PAM Scoring with cycle-level scoring of high, medium and low risks, weightage, cycle significance and score, a Total PAM value, and process-level scoring by sub-process below.",
              label: "Verified · final design, Sep 2024 · sample names, sample scores",
              caption:
                "PAM Scoring: risks counted by high, medium and low, weighted per cycle, rolled into one total.",
              annotations: [
                { text: "Risk counts by severity per cycle", x: 46, y: 24 },
                { text: "Cycle score as a ring with its number", x: 79, y: 26 },
                { text: "Process-level scoring under each cycle", x: 50, y: 75 },
              ],
            },
          ],
        },
      ],
    },

    /* ---------------------------------------------------------------- 06 */
    {
      id: "quality",
      index: "06",
      label: "Quality",
      sections: [
        {
          id: "interaction",
          label: "Interaction model",
          heading: "How a control moves from draft to closed",
          blocks: [
            {
              type: "prose",
              paragraphs: [
                "The file has no prototype flows to cite, so the interaction model below is **reconstructed** from the button states that are drawn: in some frames Submit for Response and Final Submission are greyed out, in others Responses Submitted is shown in place of submit.",
              ],
            },
            {
              type: "states",
              label: "Workpaper states",
              caption: "Reconstructed from the verified button states on the workpaper.",
              states: [
                { name: "Draft" },
                { name: "Saved", exception: "Required fields missing: submit stays unavailable" },
                { name: "Submitted for response" },
                { name: "Response received", exception: "No reply yet: final submission waits" },
                { name: "Final submission" },
              ],
              outcome: "The control counts in the cycle score and the reports.",
            },
            {
              type: "table",
              caption: "Proposed interaction rules a developer would need",
              columns: ["Interaction", "Proposed rule"],
              rows: [
                ["Validation", "Check required fields when Submit is pressed, list what is missing at the top, and move focus to the first one"],
                ["Evidence upload", "Show each file with name, type and a Remove action; reject files over 10 MB with the limit in the message"],
                ["Save", "Save without validation, so an auditor can stop mid-control"],
                ["Final submission", "Confirm before locking, naming the control being closed"],
                ["Permissions", "Hide actions a role can't take, rather than showing them disabled without a reason"],
                ["Export", "Export the report exactly as filtered on screen"],
              ],
            },
          ],
        },
        {
          id: "testing",
          label: "Usability testing",
          heading: "No usability tests were run; this is the plan I'd use",
          blocks: [
            {
              type: "prose",
              paragraphs: [
                "There is no record of usability testing, so I report none. What the file does show is iteration: dated rounds on 23, 26, 29 and 30 July and 30 September 2024, with the earlier version kept on the Wireframe page. Below is a **proposed** test plan and a set of design evaluation hypotheses.",
              ],
            },
            {
              type: "table",
              caption: "Proposed usability test plan",
              columns: ["Task", "Success criterion"],
              rows: [
                ["Create a plan for one hospital this quarter with three cycles", "Plan appears in the list with the right period, unaided"],
                ["Test one risk and raise an exception with evidence", "All required fields filled, file attached, submitted for response"],
                ["Find every high-risk exception in Revenue", "Uses the Exceptions Summary filters, not the workpaper"],
                ["Explain why a cycle scored amber", "Reaches the control score panel or PAM table and names a cause"],
              ],
            },
            {
              type: "clusters",
              caption:
                "Design evaluation hypotheses, not findings: what I would expect a first round to surface.",
              groups: [
                { name: "Likely to work", items: ["Risk list beside the form", "Dropdowns for fixed values", "Rings with numbers"] },
                { name: "Likely to struggle", items: ["Long workpaper scroll", "Sideways scroll in Exceptions Summary", "Score formula abbreviations"] },
              ],
            },
          ],
        },
        {
          id: "access",
          label: "Responsive and accessibility",
          heading: "A desktop tool, reviewed honestly",
          blocks: [
            {
              type: "prose",
              paragraphs: [
                "Every frame in the file is a desktop frame, 1440 px wide or wider, so responsive layouts were not designed. Auditing at a desk with documents open is the realistic setting, and a tablet is the only other device worth planning for. I have not tested accessibility, so this is a review against the screens, not a compliance claim.",
              ],
            },
            {
              type: "table",
              caption: "Accessibility review of the final screens, with proposed fixes",
              columns: ["Finding (verified on the screens)", "Proposed fix"],
              rows: [
                ["White text on the orange buttons measures about 3:1, below the 4.5:1 needed for normal text", "Darken the orange or use dark text on it"],
                ["Exceptions Summary cells use 10 px text", "Raise to 12 px minimum and let columns be hidden"],
                ["Greyed-out buttons don't say why they are unavailable", "Add a short reason next to the action"],
                ["Teal on white for titles measures about 4.8:1", "Keep: passes for normal text"],
                ["Score rings carry their number", "Keep: works without colour"],
              ],
            },
            {
              type: "list",
              items: [
                "Proposed tablet layout: the risk list becomes a drawer, and the workpaper's two-column fields stack into one.",
                "Proposed table behaviour: freeze the risk number column in the Exceptions Summary so rows stay identifiable while scrolling sideways.",
                "Proposed keyboard support: a visible focus ring on every field, and arrow keys to move between risks in the list.",
              ],
            },
          ],
        },
        {
          id: "handoff",
          label: "Developer handoff",
          heading: "What the handoff had, and what it lacked",
          blocks: [
            {
              type: "prose",
              paragraphs: [
                "**Verified.** The file is organised into dated sections, one per design round, so developers could see what changed when; the latest round, 30 September 2024, holds every module. Field labels, dropdown values and button states are drawn in full, which is most of the specification for a form-heavy product.",
                "**What it lacked.** Many frames carry default names such as Group or Frame with a number, components are rarely reused, and three typefaces are in play. A **reconstructed** example of the specification I would now attach to each field:",
              ],
            },
            {
              type: "table",
              caption: "Reconstructed specification example: the Control Effectiveness field",
              columns: ["Property", "Value"],
              rows: [
                ["Type", "Single select"],
                ["Options", "Effective, Not Effective"],
                ["Required", "Before Submit for Response"],
                ["Affects", "Efc in the control score"],
                ["Edit rights", "Auditor until Final Submission; read-only after"],
              ],
            },
          ],
        },
      ],
    },

    /* ---------------------------------------------------------------- 07 */
    {
      id: "outcome",
      index: "07",
      label: "Outcome",
      sections: [
        {
          id: "result",
          label: "Final product",
          heading: "What was delivered",
          blocks: [
            {
              type: "prose",
              paragraphs: [
                "The product was built and used. I don't have outcome figures I can stand behind, so I share none. What I can show is how much of the audit workflow the design covers, all of it verified in the final file.",
              ],
            },
            {
              type: "table",
              caption: "Workflow coverage of the final design",
              columns: ["Part of the audit", "Covered by"],
              rows: [
                ["Set up the framework", "Entity Setup, Library, Templates, Roles & Permissions, User Creation"],
                ["Plan", "Audit Planning list, create modal, applicable cycles"],
                ["Execute", "Cycles and the workpaper for every risk"],
                ["Evidence", "Annexure upload on every control"],
                ["Respond", "Submit for Response and Management Response"],
                ["Review", "Exceptions Summary with filters"],
                ["Report", "Internal Audit Report, Management Summary, PAM Scoring, Export to PDF"],
              ],
            },
          ],
        },
        {
          id: "reflection",
          label: "Reflection",
          heading: "What I'd do differently",
          blocks: [
            {
              type: "challenges",
              items: [
                {
                  title: "The dashboard was the least resolved screen",
                  summary:
                    "Its tiles repeat Total Audits twice, abbreviate labels, and its schedule shows sample dates from 2018 and 2019. I prioritised the workpaper and reports, which were the core of the product, and the dashboard needed one more round.",
                },
                {
                  title: "A design system came too late",
                  summary:
                    "Three typefaces and few reusable components made consistency depend on care, not structure. I would start with tokens and form components before the first module.",
                },
                {
                  title: "Density is a feature, not a flaw",
                  summary:
                    "The matrix was the view auditors already worked in. Designing for them meant keeping it dense and making it filterable, not simplifying it away.",
                },
                {
                  title: "Roles shape every screen",
                  summary:
                    "Audit firm users and hospital employees see the same control with different rights. Planning the permission grid early would have settled many later screen states.",
                },
              ],
            },
            {
              type: "clusters",
              caption:
                "Proposed future enhancements, not delivered features. The product as designed has no AI features.",
              groups: [
                {
                  name: "Workflow",
                  items: ["Reminders when a response is overdue", "Bulk actions in the Exceptions Summary", "Carry forward last year's open findings"],
                },
                {
                  name: "Evidence",
                  items: ["Preview files in place", "Require evidence for specific controls"],
                },
                {
                  name: "Possible AI assistance",
                  items: ["Draft an observation from the test fields, for the auditor to edit", "Flag controls whose answers differ from last year"],
                },
              ],
            },
          ],
        },
      ],
    },
  ],

  closingNote: {
    heading: "The lesson I keep",
    body: "Enterprise users don't want their work simplified. They want it consistent, traceable and fast. The best decision on this project was keeping the auditors' matrix where they read and giving them a form where they act.",
  },

  previousProject: {
    slug: "mg-living-solutions",
    title: "MG Living Solutions",
    line: "Getting the nearest caregiver to a resident's alert",
  },

  nextProject: {
    slug: "healthcare-referral",
    title: "Healthcare Referral Platform",
    line: "Routing a GP's referral to the right specialist, by name or in the open",
  },

  published: "2026-12-15",
  updated: "2026-12-24",
  metadata: {
    title: "Hospital Affirmative Assurance System: enterprise audit software case study",
    description:
      "A Shenll project for Box File by Naveen Kumar: end-to-end design of an internal audit system for a hospital network, from audit planning to control testing and scored reports.",
  },
}
