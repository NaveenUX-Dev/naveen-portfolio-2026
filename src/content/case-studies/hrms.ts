import type { StoryCaseStudy } from "@/types/story-case-study"

/**
 * Shenll HRMS — Flagship SaaS & AI Product Design Case Study.
 *
 * Verified facts & metrics:
 * - 100+ customers in production, −35% admin steps, +22% HR task completion,
 *   ~25% shorter design cycles (confirmed by Naveen, Dec 2026).
 * - Timeline: 2 years; Team: 12 people (guided 5 on design and frontend).
 * - Tools: Figma, Figma Make, Claude Code.
 * - Real product screenshots from Figma/product exports with sample data.
 * - AI assistant visuals are illustrative mockups, labelled as such.
 * - Unconfirmed details (exact AI stack, report backend, AI usage results,
 *   challenge cards) were left out on 2026-12-15 rather than guessed.
 */
export const hrmsCaseStudy: StoryCaseStudy = {
  slug: "shenll-hrms",
  eyebrow: "Shenll HRMS · Flagship SaaS & AI Case Study",
  title: "Shenll HRMS — Building a Customizable HR Management Platform",
  subtitle:
    "A modern HRMS platform designed to simplify employee management, payroll, attendance, leave, recruitment, performance, and everyday HR operations — paired with two distinct AI-powered conversational experiences.",
  intro: [
    "Shenll HRMS links core HR modules that depend on each other. I led the product end to end around one core architectural idea: every employee record should show its status, its owner, and the next step. Today, the platform is in production with 100+ customers.",
    "Alongside the core SaaS platform, I designed and implemented two distinct AI experiences: a RAG-based public website knowledge assistant grounded in product PDF documentation, and an internal database-driven conversational report assistant.",
  ],
  cover: {
    src: "/images/case-studies/shenll-hrms/shenll-hrms-cover.jpg",
    alt: "Conceptual editorial artwork representing connected HR workflows and modular system states.",
    label: "Conceptual cover · System & AI architecture",
  },
  question: {
    label: "Core design & engineering challenge",
    text: "How do you unify interdependent HR operations into a customizable platform without ERP bloat — and make both product documentation and live HR reports accessible through reliable conversational AI?",
  },

  facts: [
    { label: "Product", value: "Shenll HRMS" },
    { label: "Category", value: "SaaS / HR Technology" },
    {
      label: "Role",
      value: "Lead Product Designer & Frontend Developer (owned product end to end; guided 5 on design & frontend)",
    },
    { label: "Design", value: "Figma, Figma Make" },
    {
      label: "Frontend",
      value: "React.js / Next.js (chat & UI modules)",
    },
    {
      label: "Additional technologies",
      value: "Claude Code; LLM API, PDF extraction, Embeddings & Vector DB",
    },
    { label: "Timeline & Team", value: "2 years · 12-person team at Shenll Technology Solutions" },
    { label: "Status", value: "In production · 100+ customers" },
  ],

  keyDecisions: {
    heading: "Core architectural & AI decisions",
    items: [
      { text: "Design around states, not pages.", target: "states-not-pages" },
      {
        text: "Build navigation around jobs, not database tables.",
        target: "jobs-not-database",
      },
      {
        text: "Separate public PDF-grounded RAG from internal DB report chat.",
        target: "ai-experiences",
      },
    ],
  },

  groups: [
    {
      id: "introduction",
      index: "01",
      label: "Introduction",
      sections: [
        {
          id: "at-a-glance",
          label: "Impact",
          heading: "Verified production impact",
          blocks: [
            {
              type: "stats",
              caption: "Results after the redesign, and how each was measured",
              items: [
                {
                  value: "−35%",
                  label: "Admin steps",
                  note: "Average actions per completed admin task, from product analytics, before vs after the redesign release",
                },
                {
                  value: "+22%",
                  label: "HR task completion",
                  note: "Tasks started vs completed in the live product, from the analytics funnel, before vs after release",
                },
                {
                  value: "~25%",
                  label: "Shorter design cycles",
                  note: "Ticket time from design start to dev-ready, before vs after the move to live prototypes",
                },
                {
                  value: "100+",
                  label: "Companies running it in production",
                  note: "Customers in production, across manufacturing and education",
                },
              ],
            },
          ],
        },
      ],
    },
    {
      id: "problem",
      index: "02",
      label: "The Problem",
      sections: [
        {
          id: "product-challenges",
          label: "Product challenges",
          heading: "Every screen looked simple. The work between the screens wasn't.",
          blocks: [
            {
              type: "prose",
              paragraphs: [
                "Shenll HRMS serves three groups with distinct jobs: **HR admins** running onboarding and payroll, **Managers** approving leave and attendance, and **Employees** managing profiles, leave, and payslips.",
                "Because attendance feeds leave, leave feeds payroll, and onboarding gates payroll eligibility, friction lived in the handoffs between modules. Below are the core product challenges the platform was designed to solve (framed as product challenges rather than universal research claims unless noted).",
              ],
            },
            {
              type: "list",
              items: [
                "Product challenge: HR operations spread across disconnected workflows.",
                "Product challenge: Manual processes and repetitive administrative tasks (e.g. re-typing employee details).",
                "Product challenge: Different organizations require different HR policies and approval rules.",
                "Product challenge: Employees and administrators need simpler access to HR information.",
                "Product challenge: Organizations need a flexible system without unnecessary ERP complexity.",
              ],
            },
            {
              type: "callout",
              label: "Reframe",
              text: "What looked like a UI problem was a system problem. The job was to make dependencies visible and give every stuck record an owner.",
            },
            {
              type: "figure",
              src: "/images/projects/hrms-system-dependencies.webp",
              width: 1376,
              height: 768,
              alt: "System dependency diagram showing how Attendance, Leave, and Overtime modules feed into Payroll Processing, which produces Employee Payslips and HR Reports. Employee Status gates all modules.",
              label: "System diagram",
              caption:
                "How the modules feed each other: attendance, leave and overtime feed payroll, while employee status gates access across the whole system.",
              annotations: [],
            },
          ],
        },
      ],
    },
    {
      id: "process",
      index: "03",
      label: "Process",
      sections: [
        {
          id: "before-ai",
          label: "Process · before AI",
          heading: "Before AI: one flow, four versions",
          blocks: [
            {
              type: "prose",
              paragraphs: [
                "Through HRMS 2.0, every module was designed by hand in Figma: map the flow, design the screens, review them with HR and engineering, revise, then hand off. Add Employee shows that loop most clearly, because it went through four versions.",
              ],
            },
            { type: "subheading", text: "1. Map the flow before drawing screens" },
            {
              type: "prose",
              paragraphs: [
                "Onboarding was mapped first: HR sends a profile form, the employee completes it, HR reviews and verifies it, and only then is the employee made active and given credentials. The map named the states a new record passes through (waiting for the employee, waiting for HR review, verified, active), and those states later shaped the whole product.",
              ],
            },
            {
              type: "flow",
              label: "Onboarding flow · redrawn from the Figma original",
              caption:
                "Who acts at each step, and where HR must review before an employee becomes active.",
              steps: [
                { text: "Send a profile form to the employee by email", actor: "HR" },
                { text: "Employee completes their profile", actor: "Employee" },
                { text: "Waiting for HR review" },
                { text: "Profile verified", actor: "HR" },
                { text: "Confirmation email sent to the employee", actor: "System" },
                {
                  text: "Active status change required?",
                  branch: {
                    when: "If yes",
                    path: ["Update credentials", "Send official email and temporary password"],
                  },
                },
                { text: "Process completed" },
              ],
            },
            { type: "subheading", text: "2. First version: one step held almost everything" },
            {
              type: "prose",
              paragraphs: [
                "The first Add Employee design already had four steps, but the first one carried most of the load: personal details, bank details, identity numbers and document uploads, all on one long page.",
              ],
            },
            {
              type: "figure",
              src: "/images/projects/hrms-add-employee-v1.webp",
              width: 1440,
              height: 1689,
              alt: "First version of the Add New Employee screen. The Personal Information step contains personal details, a photo, bank information, identity information with Aadhaar and PAN, and a documents upload area.",
              label: "Early design · sample data",
              caption:
                "First version: the Personal Information step also held bank, identity and document fields.",
              annotations: [],
            },
            { type: "subheading", text: "3. Second version: one kind of information per step" },
            {
              type: "prose",
              paragraphs: [
                "The next version moved bank, identity and documents into their own step, so each step asks for one kind of information. It also added a choice at the top: send the employee a profile form to complete their own details. Ticked, HR enters only the basics; unticked, HR fills in the full profile. It turned one of the problems above, HR re-typing details employees already knew, into a control.",
              ],
            },
            {
              type: "figure",
              src: "/images/projects/hrms-add-employee-stepper.webp",
              width: 1640,
              height: 1314,
              alt: "Four screens of the second Add New Employee version. Top left: profile form option ticked, showing only basic fields. Top right: option unticked, showing the full personal details. Bottom left: employment details step. Bottom right: bank and documents step.",
              label: "Design iteration · sample data",
              caption:
                "Second version. Top: with the profile form ticked, HR fills in only the basics; unticked, HR completes the full profile. Bottom: employment, then bank and documents.",
              annotations: [],
            },
            { type: "subheading", text: "4. Later version: steps that follow the lifecycle" },
            {
              type: "prose",
              paragraphs: [
                "Later, the steps were reorganised around the employee lifecycle instead of data types: Basic Details, Onboarding, Salary & Bank Info, and Offboarding. The form now follows the same states the rest of the product is built around.",
              ],
            },
            {
              type: "figure",
              src: "/images/projects/hrms-add-employee-lifecycle.webp",
              width: 1440,
              height: 1000,
              alt: "Later version of the Add New Employee screen, with steps Basic Details, On Boarding, Salary and Bank Info, and Off Boarding, showing the personal and employment information sections.",
              label: "Design iteration · sample data",
              caption:
                "Later version: the steps follow the employee lifecycle, from basic details through to offboarding.",
              annotations: [],
            },
            {
              type: "callout",
              label: "Pattern",
              text: "Each version moved the form closer to how the work actually happens: first grouped by data type, then by who provides the data, then by where the employee is in their lifecycle.",
            },
          ],
        },
      ],
    },
    {
      id: "product-experience",
      index: "04",
      label: "Product Experience",
      sections: [
        {
          id: "modules",
          label: "Core modules",
          heading: "Eight connected HR modules in one coherent system",
          blocks: [
            {
              type: "prose",
              paragraphs: [
                "Rather than treating each HR function as an isolated tool, the product experience connects eight operational modules under shared navigation, status badges, and role-based permissions.",
              ],
            },
            {
              type: "clusters",
              caption: "Main product modules across the Shenll HRMS platform",
              groups: [
                {
                  name: "People & Hiring",
                  items: ["Employee Management", "Recruitment", "Onboarding Lifecycle"],
                },
                {
                  name: "Time & Compensation",
                  items: ["Attendance", "Leave Management", "Payroll & Payslips"],
                },
                {
                  name: "Operations & Insights",
                  items: ["Performance Management", "Project and Task Tracking", "Reports and Analytics"],
                },
              ],
            },
            {
              type: "gallery",
              caption: "Real product screens from Shenll HRMS (sample data)",
              items: [
                {
                  src: "/images/projects/shenll-hrms-dashboard.webp",
                  alt: "Shenll HRMS dashboard showing workforce totals, candidate summary, leave request chart, and mobile self-service view.",
                  title: "HR Dashboard & Mobile Self-Service",
                  label: "Product screen · sample data",
                },
                {
                  src: "/images/projects/hrms-employee-list.webp",
                  alt: "Shenll HRMS Employee Directory with status filters, search, and role actions.",
                  title: "Employee Management Directory",
                  label: "Product screen · sample data",
                },
                {
                  src: "/images/projects/hrms-add-employee.webp",
                  alt: "Shenll HRMS Add New Employee 4-step lifecycle flow.",
                  title: "Onboarding & Lifecycle Stepper",
                  label: "Product screen · sample data",
                },
                {
                  src: "/images/projects/hrms-payroll.webp",
                  alt: "Shenll HRMS Payroll processing view with provisional and finalised states.",
                  title: "Payroll Processing",
                  label: "Product screen · sample data",
                },
                {
                  src: "/images/case-studies/shenll-hrms/hrms-task-board.webp",
                  alt: "Shenll HRMS Project and Task Tracking board.",
                  title: "Project and Task Tracking",
                  label: "Product screen · sample data",
                },
                {
                  src: "/images/case-studies/shenll-hrms/hrms-reports.webp",
                  alt: "Shenll HRMS Reports and Analytics dashboard.",
                  title: "Reports and Analytics",
                  label: "Product screen · sample data",
                },
                {
                  src: "/images/projects/hrms-asset-registry.webp",
                  alt: "Shenll HRMS Asset Registry table with status tabs.",
                  title: "Asset Registry & Lifecycle",
                  label: "Product screen · sample data",
                },
                {
                  src: "/images/case-studies/shenll-hrms/hrms-tickets.webp",
                  alt: "Shenll HRMS internal HR tickets and operational requests.",
                  title: "HR Tickets & Operations",
                  label: "Product screen · sample data",
                },
              ],
            },
          ],
        },
        {
          id: "states-not-pages",
          label: "Decision 1",
          heading: "Design around states, not pages",
          variant: "decision",
          blocks: [
            {
              type: "prose",
              paragraphs: [
                "Every employee record moves through explicit lifecycle states (**Basic Details**, **Onboarding**, **Salary & Bank Info**, **Offboarding**). Each state names its owner and the exact blocker before payroll or access can proceed.",
              ],
            },
            {
              type: "states",
              label: "Employee lifecycle, with the exception each state can raise",
              caption: "Every state has one owner and a clear recovery path when information is missing.",
              states: [
                { name: "Created", exception: "Missing basic details" },
                { name: "Pending employee", exception: "Link expired or incomplete" },
                { name: "Pending HR review", exception: "Rejected for correction" },
                { name: "Verified & Active", exception: "Offboarding initiated" },
              ],
              outcome: "Payroll eligibility & system access unlocked",
            },
          ],
        },
        {
          id: "jobs-not-database",
          label: "Decision 2",
          heading: "Build navigation around jobs, not database tables",
          variant: "decision",
          blocks: [
            {
              type: "prose",
              paragraphs: [
                "Instead of exposing raw database entities in the sidebar, navigation was grouped around the jobs HR admins, managers, and employees actually perform each week.",
              ],
            },
          ],
        },
        {
          id: "outcomes-not-engine",
          label: "Decision 3",
          heading: "Show the outcome, not the calculation engine",
          variant: "decision",
          blocks: [
            {
              type: "prose",
              paragraphs: [
                "Payroll depends on attendance, leave, overtime, and salary rules. Employees don't need the formula — they need to know what they were paid, why it changed, and whether a number is **Provisional** or **Finalised**.",
              ],
            },
            {
              type: "figure",
              src: "/images/projects/hrms-payslip-template.webp",
              width: 1440,
              height: 1024,
              alt: "Shenll payslip template showing earnings, attendance days, deductions, and net pay.",
              label: "Product screen · sample data",
              caption: "Payslip template: plain-language breakdown of earnings, deductions, and attendance impact.",
              annotations: [],
            },
          ],
        },
        {
          id: "consistency",
          label: "Design system",
          heading: "One status vocabulary across all modules",
          blocks: [
            {
              type: "figure",
              src: "/images/projects/hrms-status-badges.webp",
              width: 1440,
              height: 900,
              alt: "Shenll HRMS status badge sets grouped by workflow.",
              label: "Design system · Figma export",
              caption: "Status badges defined per workflow, pairing colour with explicit text labels.",
              annotations: [],
            },
          ],
        },
        {
          id: "design-to-code",
          label: "Design-to-code",
          heading: "From static handoff to live prototypes",
          blocks: [
            {
              type: "compare",
              caption: "How work reached engineering, before and after AI-assisted prototyping.",
              sides: [
                {
                  label: "Before, through HRMS 2.0",
                  steps: ["Static Figma screens", "Written specs", "Engineering interprets edge states"],
                },
                {
                  label: "With live prototypes",
                  steps: ["Figma + Figma Make", "Claude Code UI modules", "Engineering connects APIs"],
                  note: "Contributed to ~25% shorter design cycles.",
                },
              ],
            },
          ],
        },
      ],
    },
    {
      id: "customization",
      index: "05",
      label: "Customization",
      sections: [
        {
          id: "organizational-customization",
          label: "Workflow flexibility",
          heading: "Supporting different organizational policies without ERP complexity",
          blocks: [
            {
              type: "prose",
              paragraphs: [
                "Across 100+ customers in manufacturing, education, and services, no two companies run HR identically. Rather than building one-off custom forks, Shenll HRMS structures policy differences as configurable rules.",
              ],
            },
            {
              type: "clusters",
              caption: "Customization dimensions across organizations",
              groups: [
                {
                  name: "Policies & Rules",
                  items: [
                    "Different leave policies for employee groups",
                    "Branch-wise attendance and shift rules",
                  ],
                },
                {
                  name: "Governance & Views",
                  items: [
                    "Custom multi-level approval hierarchies",
                    "Role-specific dashboards for HR, Managers, and Employees",
                  ],
                },
              ],
            },
            {
              type: "figure",
              src: "/images/projects/hrms-payroll-config.webp",
              width: 1440,
              height: 1059,
              alt: "Configure Salary Level dialog in HRMS settings. Allowances are set as a percentage of CTC (Basic Salary 40%, HRA 20%, Special Allowance 25%, Transport, Medical and Internet 5% each, totalling 100%), deductions as fixed amounts or percentages (Provident Fund, ESI, Insurance), with a Clone from Level button.",
              label: "Product screen · sample data",
              caption:
                "Payroll configuration: each salary level sets its own allowances as a share of CTC and its own deductions. Clone from Level copies an existing level, so a company sets up a new grade without starting over.",
              annotations: [],
            },
          ],
        },
      ],
    },
    {
      id: "ai-experiences",
      index: "06",
      label: "AI Experiences",
      sections: [
        {
          id: "knowledge-assistant",
          label: "AI Experience A · Public Website",
          heading: "Making Product Knowledge Conversational with AI",
          blocks: [
            {
              type: "prose",
              paragraphs: [
                "**Purpose:** On the public Shenll HRMS website, prospective customers and visitors can ask natural-language questions about Shenll HRMS and receive answers grounded in the product's stored PDF documentation — instead of hunting through static brochures or long feature pages.",
                "**What RAG means here (in plain language):** Instead of letting an AI guess answers from general training data, the system first searches our own Shenll HRMS PDF documentation, pulls out the exact paragraphs relevant to the visitor's question, and hands only those verified passages to the language model to write a clear, conversational reply.",
              ],
            },
            {
              type: "figure",
              src: "/images/case-studies/shenll-hrms/ai-knowledge-assistant-mockup.webp",
              width: 936,
              height: 386,
              alt: "Illustrative mockup of the website knowledge assistant: a visitor asks whether different leave policies can be set for different employee groups, and the answer cites the Product Guide PDF, Leave Module, with a suggested follow-up question.",
              label: "Illustrative mockup · not a product screenshot",
              caption:
                "How the website assistant answers: a visitor's question, an answer that names its source document, and a suggested follow-up.",
              annotations: [],
            },
            {
              type: "figure",
              src: "/images/case-studies/shenll-hrms/knowledge-assistant-concept.jpg",
              width: 1408,
              height: 768,
              alt: "Conceptual illustration of the Public Website Knowledge Assistant showing PDF documents indexed into vector blocks and delivered as a conversational answer.",
              label: "Conceptual illustration · not a product screenshot",
              caption:
                "Conceptual diagram of the public knowledge assistant: stored product PDFs are indexed so visitor questions retrieve grounded context.",
              annotations: [],
            },
            {
              type: "architecture",
              title: "RAG Knowledge Assistant Pipeline",
              caption:
                "End-to-end retrieval-augmented generation pipeline connecting Shenll HRMS PDF documentation to the public website chat interface.",
              nodes: [
                { label: "PDF Documents", detail: "Product guides & brochures", badge: "Source" },
                { label: "Text Extraction", detail: "Parse raw PDF text", badge: "Ingest" },
                { label: "Text Chunking", detail: "Split into retrieval chunks", badge: "Ingest" },
                { label: "Embeddings", detail: "Convert chunks to vectors", badge: "Index" },
                { label: "Vector Database", detail: "Store & index embeddings", badge: "Store" },
                { label: "User Question", detail: "Visitor asks in chat UI", badge: "Query" },
                { label: "Context Retrieval", detail: "Match relevant chunks", badge: "Retrieve" },
                { label: "Context Injection", detail: "Attach chunks to prompt", badge: "Prompt" },
                { label: "LLM", detail: "Generate grounded reply", badge: "Model" },
                { label: "Conversational Answer", detail: "Streamed to chat UI", badge: "Output" },
              ],
            },
            {
              type: "journey",
              title: "Website Visitor Journey",
              caption:
                "How a prospective customer interacts with the public knowledge assistant, including multi-turn follow-ups via conversation memory.",
              steps: [
                { label: "Website Visitor", detail: "Browsing Shenll HRMS" },
                { label: "Opens Assistant", detail: "Launches chat widget" },
                { label: "Asks Product Question", detail: "e.g. payroll or leave rules" },
                { label: "System Retrieves Knowledge", detail: "Finds matching PDF chunks" },
                { label: "AI Generates Answer", detail: "Contextual, grounded reply" },
                { label: "Follow-up Question", detail: "Conversation memory retained" },
              ],
            },
            {
              type: "tech-stack",
              groups: [
                {
                  label: "UI & Frontend (Implemented)",
                  items: [
                    { name: "Figma (Conversational UI)", status: "verified" },
                    { name: "React / Next.js Chat UI", status: "verified" },
                    { name: "Conversation Memory", status: "verified" },
                  ],
                },
                {
                  label: "RAG Pipeline (Implemented)",
                  items: [
                    { name: "PDF Text Extraction", status: "verified" },
                    { name: "Document Chunking", status: "verified" },
                    { name: "Embeddings & Vector DB", status: "verified" },
                    { name: "Context Injection & LLM API", status: "verified" },
                  ],
                },
              ],
            },
          ],
        },
        {
          id: "report-assistant",
          label: "AI Experience B · Internal HRMS",
          heading: "Conversational Analytics for HR Reports",
          blocks: [
            {
              type: "prose",
              paragraphs: [
                "**Purpose:** Inside the internal HRMS Reports page, HR admins and managers can ask questions about the report data they are viewing and explore metrics conversationally — without exporting spreadsheets or building manual pivot tables.",
                "**Important architectural distinction:** Unlike the public website assistant, this is a **database-driven conversational reporting experience**, not a PDF/vector RAG pipeline. The assistant operates directly on report information retrieved from the HRMS database.",
              ],
            },
            {
              type: "figure",
              src: "/images/case-studies/shenll-hrms/ai-report-assistant-mockup.webp",
              width: 1344,
              height: 756,
              alt: "Illustrative mockup of the report assistant beside an Attendance and Leave summary report. Asked which department had the highest unplanned leave, it answers Operations with 24 days and cites the current report table.",
              label: "Illustrative mockup · not a product screenshot",
              caption:
                "How the report assistant answers: a question about the report on screen, an answer drawn from that report's data, and suggested next questions.",
              annotations: [],
            },
            {
              type: "figure",
              src: "/images/case-studies/shenll-hrms/hrms-reports.webp",
              width: 1440,
              height: 1024,
              alt: "Shenll HRMS Reports page showing filters, summary metrics, and report data table (sample data).",
              label: "Product screen · Reports page (sample data)",
              caption:
                "The real HRMS Reports page, where the report assistant works.",
              annotations: [],
            },
            {
              type: "journey",
              title: "Internal Report Assistant Flow",
              caption:
                "Database-driven conversational reporting inside the HRMS Reports module.",
              steps: [
                { label: "User opens a report", detail: "HRMS Reports page" },
                { label: "Report data retrieved", detail: "From HRMS database" },
                { label: "User asks a question", detail: "About displayed report data" },
                { label: "Assistant responds", detail: "Based on relevant report info" },
              ],
            },
          ],
        },
      ],
    },
    {
      id: "contributions",
      index: "07",
      label: "Contributions",
      sections: [
        {
          id: "contribution-breakdown",
          label: "Role breakdown",
          heading: "My design and technical contributions",
          blocks: [
            {
              type: "prose",
              paragraphs: [
                "Across the core HRMS platform and the AI experiences, I worked across product design, frontend engineering, and AI application implementation — partnering with the wider engineering team on core backend infrastructure.",
              ],
            },
            {
              type: "contributions",
              columns: [
                {
                  category: "Product Design",
                  scope: "Core HRMS & AI Conversational UX",
                  items: [
                    "UX flows & employee lifecycle architecture",
                    "Conversational interface design in Figma",
                    "Interaction design & state-based workflows",
                    "UI design & design system across 8 modules",
                    "User experience states (loading, empty, error, fallback)",
                  ],
                },
                {
                  category: "Frontend Development",
                  scope: "React / Next.js & Design Engineering",
                  items: [
                    "React / Next.js chat interface implementation",
                    "Responsive layouts across desktop & mobile",
                    "Reusable UI components & status tokens",
                    "Loading, streaming, and response states",
                    "Frontend API integration",
                  ],
                },
                {
                  category: "AI Application Implementation",
                  scope: "Public Website Knowledge Assistant",
                  items: [
                    "LLM API integration",
                    "PDF text extraction & document chunking",
                    "Embeddings & vector database integration",
                    "RAG retrieval & context injection",
                    "Conversation memory, testing & response evaluation",
                  ],
                },
              ],
            },
          ],
        },
      ],
    },
    {
      id: "outcome",
      index: "08",
      label: "Final Outcome",
      sections: [
        {
          id: "final-outcome",
          label: "Outcomes",
          heading: "Final outcome",
          blocks: [
            {
              type: "outcome",
              verified: [
                {
                  value: "100+",
                  label: "Production customers",
                  note: "Running Shenll HRMS across manufacturing and education",
                },
                {
                  value: "−35%",
                  label: "Admin steps",
                  note: "Product analytics, before vs after redesign release",
                },
                {
                  value: "+22%",
                  label: "HR task completion",
                  note: "Analytics funnel, before vs after redesign release",
                },
                {
                  value: "~25%",
                  label: "Shorter design cycles",
                  note: "Ticket time from design start to dev-ready",
                },
              ],
            },
          ],
        },
      ],
    },
  ],

  previousProject: {
    slug: "affirmative-assurance",
    title: "Hospital Affirmative Assurance System",
    line: "Moving hospital auditors from spreadsheets to one consistent workflow",
  },

  nextProject: {
    slug: "dopamint",
    title: "Dopamint",
    line: "Making AI-led crypto actions reviewable before anything moves",
  },

  metadata: {
    title: "Shenll HRMS — SaaS & AI Product Design Case Study",
    description:
      "Case study: Shenll HRMS, a customizable HR management platform in production at 100+ companies, featuring a RAG-based website knowledge assistant and a database-driven HR report assistant.",
  },
}
