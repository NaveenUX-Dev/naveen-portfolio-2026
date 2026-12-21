import type { StoryCaseStudy } from "@/types/story-case-study"

/**
 * Shenll HRMS: product design case study.
 *
 * Rewritten on 2026-12-21 from Naveen's document
 * "Shenll_HRMS_Product_Design_Case_Study.docx" (appendix left out).
 * Naveen chose to follow the document only: the AI assistants and the
 * production metrics are no longer on this page.
 *
 * Evidence rules kept from the document:
 * - Confirmed: HR team and MD interviews; the problem space; the onboarding
 *   flow (HR creates record, profile link, employee completes, HR review).
 * - Interview questions and findings are reconstructed, not transcripts.
 * - Survey, competitive analysis, usability testing, WCAG audit and KPIs are
 *   shown as proposed or not measured, never as completed work.
 * - "Image to add" callouts mark where Naveen will supply screens.
 */
export const hrmsCaseStudy: StoryCaseStudy = {
  slug: "shenll-hrms",
  eyebrow: "Shenll HRMS · Product Design Case Study",
  title: "Shenll HRMS",
  subtitle: "Designing an integrated HR and workforce management platform",
  intro: [
    "Shenll needed one place to run employee operations. Attendance, leave, payslips, assets, projects and tasks were handled in separate ways, and nothing tied them together.",
    "The same gap affected leadership. The Managing Director wanted to see what was happening across the company each day: which projects were underway, how work was tracking against deadlines, and what the company spent each month.",
    "It started as an internal product for HR operations and grew to cover team execution, project visibility and management reporting.",
  ],
  cover: {
    src: "/images/projects/shenll-hrms-dashboard.webp",
    alt: "Shenll HRMS dashboard showing workforce totals, candidate summary, leave request chart, and mobile self-service view.",
    label: "Product screen · sample data",
  },
  question: {
    label: "The design question",
    text: "How do you connect employee services, team execution and management visibility in one platform, when every role needs different information and different permissions?",
  },

  facts: [
    { label: "Organization", value: "Shenll Technology Solutions" },
    { label: "Product", value: "Human Resource Management System (HRMS)" },
    {
      label: "My role",
      value: "Lead Product Designer & Frontend Developer (owned the product end to end; guided 5 on design & frontend)",
    },
    { label: "Platform", value: "Web application" },
    {
      label: "Primary stakeholders",
      value: "Employees, Team Leaders, Managers, HR, MD / Admin",
    },
    {
      label: "Process",
      value: "Research → Product objectives → UX architecture → Interaction design → Prototyping → Testing → Development handoff",
      wide: true,
    },
  ],

  keyDecisions: {
    heading: "Key decisions",
    items: [
      {
        text: "One platform for the needs HR and the MD raised, not separate tools.",
        target: "synthesis",
      },
      {
        text: "Permissions by role, reporting line and task, not by job title.",
        target: "stakeholders",
      },
      { text: "A dashboard for each role, each with its own priorities.", target: "dashboards" },
      {
        text: "Explicit states for leave, asset requests and tasks.",
        target: "state-models",
      },
    ],
  },

  groups: [
    {
      id: "foundation",
      index: "01",
      label: "Foundation",
      sections: [
        {
          id: "overview",
          label: "Project overview",
          heading: "Setting the foundation",
          blocks: [
            {
              type: "prose",
              paragraphs: [
                "Shenll first needed an internal platform for employee operations. Attendance, leave, payslips, asset management, project tracking and task management all needed a more central approach.",
                "The problem reached management too. The MD wanted to know what was happening across the company, which projects were underway, how work was progressing against deadlines, and what the company was spending each month.",
                "That made the opportunity a **unified HRMS** connecting employee operations, team productivity, project execution and management reporting.",
              ],
            },
          ],
        },
        {
          id: "problem-space",
          label: "Problem space",
          heading: "Four problem areas",
          blocks: [
            {
              type: "table",
              caption: "Where the work started",
              columns: ["Problem area", "Scope to investigate"],
              rows: [
                ["Employee management", "Employee information, attendance, leave, payslips, onboarding."],
                ["Team operations", "Task assignment, task tracking, project progress, deadlines."],
                [
                  "Asset and support management",
                  "Asset allocation, employee device requests, issue reporting, ticket tracking.",
                ],
                [
                  "Management visibility",
                  "Daily company activities, project health, deadlines, monthly expenses, management reporting.",
                ],
              ],
            },
          ],
        },
      ],
    },
    {
      id: "objectives",
      index: "02",
      label: "Objectives",
      sections: [
        {
          id: "objectives-by-level",
          label: "Defining objectives",
          heading: "What each level of the company needed",
          blocks: [
            {
              type: "table",
              caption: "Objectives by user level",
              columns: ["User level", "Objective"],
              rows: [
                ["Employee", "Access HR services and manage personal work activities."],
                [
                  "Team / Department",
                  "Coordinate tasks, review progress, and handle team-level approvals where authorized.",
                ],
                [
                  "Management",
                  "Understand organizational activity, project health, deadlines, resources, and financial performance.",
                ],
              ],
            },
            { type: "subheading", text: "Core product objectives" },
            {
              type: "list",
              items: [
                "Centralize employee information and HR operations.",
                "Simplify attendance and leave management.",
                "Provide transparent leave request and approval workflows.",
                "Connect task assignments with projects and deadlines.",
                "Manage company assets and employee support requests.",
                "Give managers visibility into project execution.",
                "Provide the MD with a consolidated operational dashboard.",
                "Reduce dependence on fragmented communication and manual reporting.",
              ],
            },
          ],
        },
      ],
    },
    {
      id: "stakeholders-group",
      index: "03",
      label: "Stakeholders",
      sections: [
        {
          id: "stakeholders",
          label: "Key stakeholders",
          heading: "Six roles, one system",
          blocks: [
            {
              type: "table",
              caption: "Stakeholders and what they need",
              columns: ["Stakeholder", "Primary responsibilities / needs"],
              rows: [
                [
                  "Employee",
                  "View attendance, apply for leave, access payslips, manage assigned tasks, request assets, raise support tickets.",
                ],
                [
                  "Team Leader",
                  "Assign tasks, review progress, coordinate workload, monitor team activity, handle approvals when authorized.",
                ],
                [
                  "Manager",
                  "Oversee projects, resources, delivery timelines, team workload, and operational approvals.",
                ],
                [
                  "HR Administrator",
                  "Manage employee records, attendance, leave policies, payroll information, onboarding, and HR operations.",
                ],
                [
                  "Managing Director",
                  "View company-wide activity, project progress, deadlines, expenses, and organizational performance.",
                ],
                [
                  "IT / Asset Administrator",
                  "Review device requests, maintain inventory, allocate assets, and resolve technical support tickets.",
                ],
              ],
            },
            {
              type: "callout",
              label: "Permission design",
              text: "One person can hold several responsibilities. Permissions are defined by role, reporting relationship and task responsibility, rather than assuming each job title maps to one fixed permission set.",
            },
          ],
        },
      ],
    },
    {
      id: "research",
      index: "04",
      label: "Research",
      sections: [
        {
          id: "research-approach",
          label: "Research approach",
          heading: "Two interviews: HR and the Managing Director",
          blocks: [
            {
              type: "prose",
              paragraphs: [
                "The research was an interview with the HR team and an interview with the Managing Director. Both explored the operational problems and what management expected to see.",
              ],
            },
            {
              type: "list",
              items: [
                "HR team interview",
                "Managing Director interview",
                "Identification of employee and company-management problems",
                "Translation of findings into HRMS requirements",
              ],
            },
            {
              type: "callout",
              label: "Evidence note",
              text: "The interviews happened. The questions and findings below are reconstructed from the topics they covered. They are not verbatim transcripts or quotes.",
            },
          ],
        },
        {
          id: "hr-interview",
          label: "Interview 1 · HR team",
          heading: "HR team: existing workflows and employee management",
          blocks: [
            {
              type: "prose",
              paragraphs: [
                "**Objective:** understand existing HR workflows, operational challenges, and requirements for employee management.",
              ],
            },
            {
              type: "table",
              caption: "Topics covered, with synthesized findings",
              columns: ["Interview question", "Synthesized finding"],
              rows: [
                [
                  "How do you currently maintain employee information?",
                  "Employee information needs to be kept and accessed centrally instead of through disconnected processes.",
                ],
                [
                  "How do you track employee attendance?",
                  "HR needs a central view of attendance records and daily attendance status.",
                ],
                [
                  "How do employees apply for leave, and how is it approved?",
                  "A structured leave request and approval process is required, with visibility into request status.",
                ],
                [
                  "How do you manage monthly payslips?",
                  "Employees should be able to access their payslips, while HR manages payroll-related documents.",
                ],
                [
                  "How do you manage company assets assigned to employees?",
                  "Asset allocation, ownership and request information need to be tracked.",
                ],
                [
                  "How do employees report hardware or software problems?",
                  "Employees need one place to request equipment and report device issues.",
                ],
                [
                  "How do you manage employee onboarding?",
                  "A structured onboarding workflow is needed: employee details, profile completion and HR verification.",
                ],
              ],
            },
            {
              type: "prose",
              paragraphs: [
                "**Research outputs:** employee lifecycle requirements; attendance and leave requirements; payroll document management; asset and support workflows; employee onboarding requirements.",
              ],
            },
          ],
        },
        {
          id: "md-interview",
          label: "Interview 2 · Managing Director",
          heading: "Managing Director: what leadership needs to see",
          blocks: [
            {
              type: "prose",
              paragraphs: [
                "**Objective:** understand what company leadership needs to monitor and evaluate organizational performance.",
              ],
            },
            {
              type: "table",
              caption: "Topics covered, with synthesized findings",
              columns: ["Interview question", "Synthesized finding"],
              rows: [
                [
                  "How would you like to understand what is happening across the company every day?",
                  "Leadership needs a consolidated view of daily organizational activities.",
                ],
                [
                  "How do you currently track ongoing projects?",
                  "Project visibility should include active projects, ownership, progress, and current status.",
                ],
                [
                  "How do you know whether projects are progressing toward deadlines?",
                  "Progress and deadlines should be visible without relying only on manual updates.",
                ],
                [
                  "How do you monitor monthly company expenses?",
                  "Management needs monthly expense information and a consolidated financial overview.",
                ],
                [
                  "How do you evaluate the overall progress of different projects?",
                  "Leadership needs an overview connecting each project's progress with overall company operations.",
                ],
                [
                  "What information would help you make better operational decisions?",
                  "A central dashboard connecting company activities, project status, deadlines, and expenses.",
                ],
              ],
            },
            {
              type: "prose",
              paragraphs: [
                "**Research outputs:** company activity dashboard requirements; project portfolio visibility; deadline and progress monitoring; monthly expense overview; management-level reporting.",
              ],
            },
          ],
        },
        {
          id: "synthesis",
          label: "Synthesis",
          heading: "Two perspectives, one product opportunity",
          blocks: [
            {
              type: "clusters",
              caption: "What each interview pointed to",
              groups: [
                {
                  name: "HR perspective",
                  items: [
                    "Employee attendance",
                    "Leave management",
                    "Payslip management",
                    "Asset management",
                    "Employee support",
                    "Employee onboarding",
                  ],
                },
                {
                  name: "MD perspective",
                  items: [
                    "Company activity",
                    "Team and project progress",
                    "Deadline monitoring",
                    "Monthly expenses",
                    "Overall business visibility",
                    "Management reporting",
                  ],
                },
              ],
            },
            {
              type: "callout",
              label: "Product opportunity",
              text: "Build one platform that connects the employee lifecycle with project execution and organizational visibility.",
            },
          ],
        },
      ],
    },
    {
      id: "survey",
      index: "05",
      label: "Survey",
      sections: [
        {
          id: "questionnaire",
          label: "Surveys and questionnaires",
          heading: "A questionnaire to validate the findings",
          blocks: [
            {
              type: "callout",
              label: "Proposed, not run",
              text: "No formal survey was run. These questions are the validation questionnaire for employees, with what each one would check.",
            },
            {
              type: "table",
              caption: "Proposed validation questionnaire",
              columns: ["Question", "What it helps validate"],
              rows: [
                ["How do you currently check attendance?", "Attendance accessibility."],
                ["How do you apply for leave?", "Leave request friction."],
                ["How do you check leave approval status?", "Workflow transparency."],
                ["Where do you access payslips?", "Payroll accessibility."],
                ["How do you request company assets?", "Asset request process."],
                ["How do you report device issues?", "Support accessibility."],
                ["How do you receive and track tasks?", "Task management."],
                ["How do you understand project deadlines?", "Project visibility."],
              ],
            },
          ],
        },
      ],
    },
    {
      id: "journeys",
      index: "06",
      label: "Journeys",
      sections: [
        {
          id: "journey-leave",
          label: "Journey 1",
          heading: "Employee leave request",
          blocks: [
            {
              type: "flow",
              label: "Leave request",
              caption: "Illustrative: the approval hierarchy and leave-policy rules vary by company.",
              steps: [
                { actor: "Employee", text: "Opens Leave Management." },
                { actor: "Employee", text: "Selects leave type, dates and reason." },
                { actor: "System", text: "Records the request and its status." },
                { actor: "System", text: "Notifies the designated approver." },
                {
                  actor: "Approver",
                  text: "Reviews dates, leave balance, team availability and applicable policies.",
                },
                {
                  actor: "Approver",
                  text: "Approves or rejects, and may add comments.",
                  branch: { when: "Rejected", path: ["Employee notified with the decision"] },
                },
                {
                  actor: "System",
                  text: "Employee gets the decision. Approved leave updates the leave balance and attendance records.",
                },
              ],
            },
            {
              type: "callout",
              label: "Image to add",
              text: "Leave application screen, leave balance, pending approvals, and the approval decision screen.",
            },
          ],
        },
        {
          id: "journey-task",
          label: "Journey 2",
          heading: "Task assignment and management",
          blocks: [
            {
              type: "flow",
              label: "Task lifecycle",
              caption: "From assignment to completed work counting toward project progress.",
              steps: [
                {
                  actor: "Manager / TL",
                  text: "Creates a task with title, description, priority, project, owner and deadline.",
                },
                { actor: "Manager / TL", text: "Assigns the responsible team member." },
                { actor: "Employee", text: "Receives the task in their assigned-task list." },
                { actor: "Employee", text: "Starts work and sets the status to In Progress." },
                { actor: "Employee", text: "Adds comments, attachments and progress." },
                {
                  actor: "Team Leader",
                  text: "Reviews the work and gives feedback.",
                  branch: { when: "Changes requested", path: ["Task returns to In Progress"] },
                },
                { actor: "Team Leader", text: "Marks the task Completed after review." },
                {
                  actor: "System",
                  text: "Completed work counts toward project progress, by the product's calculation rules.",
                },
              ],
            },
            {
              type: "callout",
              label: "Image to add",
              text: "Task creation, assignment, the employee task view, status update, and project progress screens.",
            },
          ],
        },
        {
          id: "journey-asset",
          label: "Journey 3A",
          heading: "Employee asset request",
          blocks: [
            {
              type: "flow",
              label: "Asset request",
              caption: "Illustrative: who approves and who allocates can differ by company.",
              steps: [
                { actor: "Employee", text: "Opens Asset Requests." },
                {
                  actor: "Employee",
                  text: "Picks a device category: laptop, monitor, keyboard or mouse.",
                },
                { actor: "Employee", text: "Gives the reason, required specifications and urgency." },
                { actor: "System", text: "Creates a unique request ID and initial status." },
                {
                  actor: "Manager / HR",
                  text: "Reviews the business need and authorization, if required.",
                },
                {
                  actor: "IT / Admin",
                  text: "Checks inventory availability.",
                  branch: { when: "Unavailable", path: ["Request moves to procurement or waiting"] },
                },
                { actor: "IT / Admin", text: "Allocates the device and records the assignment." },
                { actor: "Employee", text: "Receives the equipment and acknowledges receipt." },
              ],
            },
            {
              type: "callout",
              label: "Image to add",
              text: "Asset request form, approval state, inventory check, asset assignment, and the employee asset list.",
            },
          ],
        },
        {
          id: "journey-ticket",
          label: "Journey 3B",
          heading: "Employee device support ticket",
          blocks: [
            {
              type: "flow",
              label: "Support ticket",
              caption: "From raising an issue to a closed ticket with a resolution record.",
              steps: [
                { actor: "Employee", text: "Opens Support and selects Raise a Ticket." },
                {
                  actor: "Employee",
                  text: "Picks a category: hardware, software, network, account access or other.",
                },
                {
                  actor: "Employee",
                  text: "Enters issue details, device name or asset ID, impact and attachments.",
                },
                { actor: "System", text: "Creates a unique ticket ID and initial status." },
                { actor: "IT / Admin", text: "Assigns the ticket to a support person." },
                { actor: "Support", text: "Investigates and updates progress, comments and resolution." },
                {
                  actor: "Employee",
                  text: "Verifies whether the issue is resolved.",
                  branch: { when: "Not resolved", path: ["Ticket goes back to support"] },
                },
                { actor: "System", text: "Closes the ticket with a resolution record." },
              ],
            },
            {
              type: "callout",
              label: "Image to add",
              text: "Ticket creation form, ticket detail, assignment, status history, and resolution screen.",
            },
          ],
        },
        {
          id: "edge-cases",
          label: "Edge cases",
          heading: "Edge cases the flows have to handle",
          blocks: [
            {
              type: "list",
              items: [
                "Asset request rejected because inventory is unavailable.",
                "Employee already has an assigned device.",
                "Ticket is reassigned to another support person.",
                "Ticket stays unresolved beyond the expected SLA.",
                "Device needs replacement rather than repair.",
                "Employee leaves the company and must return assigned assets.",
              ],
            },
          ],
        },
      ],
    },
    {
      id: "personas-group",
      index: "07",
      label: "Personas",
      sections: [
        {
          id: "personas",
          label: "User personas",
          heading: "Five role-based personas",
          blocks: [
            {
              type: "table",
              caption: "Goals and needs by role",
              columns: ["Persona", "Goals and needs"],
              rows: [
                [
                  "Employee · individual contributor",
                  "Complete daily work and access HR services. Needs attendance, leave balance, payslips, assigned tasks, asset requests and support tickets.",
                ],
                [
                  "Team Leader",
                  "Coordinate team activities. Needs task assignment, employee progress, task review, team activity and authorized approvals.",
                ],
                [
                  "Manager",
                  "Manage projects, resources and delivery timelines. Needs project progress, deadlines, workload, risks and relevant approvals.",
                ],
                [
                  "HR Administrator",
                  "Manage the employee lifecycle and HR operations. Needs employee records, attendance, leave policies, payslips, onboarding and asset records.",
                ],
                [
                  "Managing Director",
                  "Understand organizational health. Needs daily activity, an overview of ongoing projects, deadline tracking, monthly expenses and performance reporting.",
                ],
              ],
            },
            {
              type: "callout",
              label: "Persona note",
              text: "These are role-based proto-personas built from stakeholder needs. They carry no invented quotes or behaviours.",
            },
          ],
        },
      ],
    },
    {
      id: "competitors",
      index: "08",
      label: "Competitors",
      sections: [
        {
          id: "competitive-analysis",
          label: "Competitive analysis",
          heading: "Established patterns to learn from",
          blocks: [
            {
              type: "callout",
              label: "Reference list, not a completed analysis",
              text: "These products are the references for interaction patterns and the questions to ask of each. No findings from them are claimed here.",
            },
            {
              type: "table",
              caption: "Reference products",
              columns: ["Reference product", "Areas to study"],
              rows: [
                ["Zoho People", "HR workflow architecture, attendance, leave, employee self-service."],
                ["Keka", "Employee management, payroll, attendance."],
                ["BambooHR", "Employee lifecycle, employee records, HR workflows."],
                ["Jira", "Task assignment, project tracking, workflow states."],
              ],
            },
            {
              type: "table",
              caption: "Evaluation criteria",
              columns: ["Criterion", "Question to investigate"],
              rows: [
                ["Navigation", "How are modules organized?"],
                ["Employee self-service", "How easily can employees reach personal services?"],
                ["Leave workflows", "How are requests, approvals and status changes presented?"],
                ["Task management", "How are assignment, ownership and progress communicated?"],
                ["Asset management", "How are requests, inventory and allocation handled?"],
                ["Dashboards", "How is role-specific information prioritized?"],
                ["Accessibility", "Are contrast, keyboard navigation, labels and status cues usable?"],
                ["Scalability", "Can the system support multiple departments and permission levels?"],
              ],
            },
          ],
        },
      ],
    },
    {
      id: "design",
      index: "09",
      label: "Design",
      sections: [
        {
          id: "information-architecture",
          label: "Information architecture",
          heading: "From findings to five navigation groups",
          blocks: [
            {
              type: "prose",
              paragraphs: [
                "Ideation turned the research findings into one information architecture. Modules are grouped by what each role needs to get done, so an employee, a team leader and the MD each find their work in the same structure.",
              ],
            },
            {
              type: "tree",
              root: "Shenll HRMS",
              items: [
                "Dashboard",
                "Employee management",
                "Work management",
                "Asset and support",
                "Administration",
              ],
              caption: "Information architecture: five navigation groups.",
            },
            {
              type: "table",
              caption: "What each navigation group holds",
              columns: ["Navigation group", "Modules"],
              rows: [
                ["Dashboard", "Role-specific dashboard and notifications."],
                [
                  "Employee management",
                  "Employees, onboarding, attendance, leave management, payroll / payslips.",
                ],
                ["Work management", "Projects, tasks, teams, reports."],
                ["Asset and support", "Asset management, asset requests, support tickets."],
                ["Administration", "Departments, roles and permissions, settings."],
              ],
            },
            {
              type: "figure",
              src: "/images/projects/hrms-information-architecture.webp",
              width: 1600,
              height: 947,
              alt: "Information architecture of Shenll HRMS. The root, Shenll HRMS, branches into five navigation groups. Dashboard: dashboards for Admin, Staff and Team Lead, and Finance; project progress; notifications. Employee management: candidates, employees, attendance and leave, payroll, performance. Work management: clients and vendors, projects, tasks, invoices, reports. Asset and support: assets, tickets. Administration: organization, policies, configuration. A note says employees see a reduced set of these.",
              label: "Admin / HR view · modules taken from the final design file",
              caption:
                "The five navigation groups and the modules each one holds. Employees get a smaller menu built from the same groups.",
              annotations: [],
            },
          ],
        },
        {
          id: "dashboards",
          label: "Dashboard strategy",
          heading: "A dashboard for each role",
          blocks: [
            {
              type: "table",
              caption: "Information priorities by dashboard",
              columns: ["Dashboard", "Information priorities"],
              rows: [
                ["Employee", "Attendance, leave balance, tasks, payslips, personal requests."],
                ["Team Leader", "Team workload, assigned tasks, approvals, team progress."],
                ["Manager", "Projects, deadlines, team performance, risks, resources."],
                ["MD / Admin", "Company activities, project health, expenses, organizational overview."],
              ],
            },
          ],
        },
        {
          id: "wireframes",
          label: "Wireframing",
          heading: "Low fidelity first: structure before style",
          blocks: [
            {
              type: "prose",
              paragraphs: [
                "Low-fidelity wireframes set navigation, content hierarchy and the key task flows before any visual styling.",
              ],
            },
            {
              type: "list",
              items: [
                "Dashboard information hierarchy",
                "Leave request and approval flow",
                "Task assignment and task-detail flow",
                "Asset request flow",
                "Support ticket flow",
                "Manager and MD reporting views",
              ],
            },
            {
              type: "figjam",
              title: "HRMS UX process & user flow mapping",
              caption:
                "How discovery, lifecycle states, information architecture and user flows were mapped in FigJam before high-fidelity UI.",
              phases: [
                {
                  phase: "Discover",
                  notes: [
                    "Interviewed the HR team and the Managing Director",
                    "Identified dependencies between attendance, leave & pay",
                    "Listed blockers where records waited without an owner",
                  ],
                },
                {
                  phase: "Define States & IA",
                  notes: [
                    "Grouped navigation by weekly jobs, not DB tables",
                    "Defined employee lifecycle states",
                    "Separated HR Admin, Manager & Employee permissions",
                  ],
                  accent: "cobalt",
                },
                {
                  phase: "User Flows & Wireframes",
                  notes: [
                    "Mapped onboarding branches (HR-filled vs self-service)",
                    "Drafted leave, task, asset and ticket flows",
                    "Drafted lo-fi stepper & payroll review wireframes",
                  ],
                },
                {
                  phase: "Prototype & Hand Off",
                  notes: [
                    "Standardized status badges across modules",
                    "Shared interactive prototypes with engineering",
                  ],
                },
              ],
              flowTitle: "Employee onboarding user flow",
              flowNodes: [
                { label: "HR creates record", kind: "start" },
                {
                  label: "Self-service invite?",
                  kind: "decision",
                  branch: "If no: HR enters full profile",
                },
                { label: "Employee completes profile", kind: "step" },
                {
                  label: "HR reviews",
                  kind: "decision",
                  branch: "If rejected: return for edit",
                },
                { label: "Employee activated", kind: "end" },
              ],
            },
            {
              type: "wireframe",
              title: "Structural wireframe: employee lifecycle stepper",
              caption:
                "Low-fidelity layout used to check step progression and status visibility before visual styling.",
              frames: [
                {
                  name: "Employee Lifecycle Stepper",
                  role: "HR Admin & Employee",
                  zones: [
                    {
                      label: "Top Stepper",
                      detail: "Lifecycle stages: Basic → Onboarding → Salary & Bank → Offboarding",
                      span: "full",
                    },
                    {
                      label: "Left Rail",
                      detail: "Record status badge, current owner, and blocker alert",
                      span: "half",
                    },
                    {
                      label: "Main Form",
                      detail: "Single-concern fields per step + self-service toggle",
                      span: "half",
                    },
                    {
                      label: "Footer Bar",
                      detail: "Previous / Save & Continue + validation summary",
                      span: "full",
                    },
                  ],
                },
              ],
            },
            {
              type: "callout",
              label: "Image to add",
              text: "Low-fidelity HRMS wireframes from Figma.",
            },
          ],
        },
        {
          id: "high-fidelity",
          label: "High fidelity",
          heading: "The final visual system",
          blocks: [
            {
              type: "prose",
              paragraphs: [
                "High-fidelity designs carry the final visual system, component patterns, interaction states and responsive behaviour.",
              ],
            },
            {
              type: "list",
              items: [
                "Final dashboard layouts",
                "Tables, filters, and search",
                "Forms and validation",
                "Approval interfaces",
                "Task details and project views",
                "Asset and ticket management screens",
              ],
            },
            {
              type: "callout",
              label: "Image to add",
              text: "High-fidelity Shenll HRMS screens from Figma.",
            },
          ],
        },
        {
          id: "prototyping",
          label: "Prototyping",
          heading: "Prototypes of whole workflows, not single screens",
          blocks: [
            {
              type: "list",
              items: [
                "Employee applies for leave and checks approval status.",
                "Team Leader reviews and approves or rejects leave.",
                "Manager creates and assigns a task.",
                "Employee updates task progress.",
                "Employee requests a device.",
                "Admin allocates the device.",
                "Employee raises a technical support ticket.",
                "MD views company-wide operational metrics.",
              ],
            },
            {
              type: "callout",
              label: "Image to add",
              text: "Figma interactive prototype screenshots or a short prototype recording.",
            },
          ],
        },
      ],
    },
    {
      id: "testing",
      index: "10",
      label: "Testing",
      sections: [
        {
          id: "usability",
          label: "Usability testing",
          heading: "Scenarios to test each workflow",
          blocks: [
            {
              type: "callout",
              label: "Validation plan",
              text: "These scenarios and success criteria are the plan for testing. No usability test results are claimed here.",
            },
            {
              type: "table",
              caption: "Test scenarios and success criteria",
              columns: ["Test scenario", "Success criteria"],
              rows: [
                ["Apply for leave", "Employee submits a valid request."],
                ["Approve leave", "Authorized approver completes the review."],
                ["Assign a task", "Team Leader assigns the correct employee."],
                ["Update a task", "Employee changes status and adds progress."],
                ["Request an asset", "Employee submits a complete request."],
                ["Raise a ticket", "Support ticket is created and can be tracked."],
                ["Download payslip", "Employee accesses the correct document."],
                ["Review projects", "Manager identifies project status and deadlines."],
              ],
            },
            { type: "subheading", text: "Usability issues to look for" },
            {
              type: "list",
              items: [
                "Users cannot find the leave request action.",
                "Approvers overlook pending requests.",
                "Employees misunderstand task status.",
                "Asset requests lack enough device detail.",
                "Tickets are created without an assigned support owner.",
                "Management dashboards show too much without clear priority.",
              ],
            },
            {
              type: "callout",
              label: "Image to add",
              text: "Usability testing notes, participant feedback, task completion observations, or annotated Figma screens.",
            },
          ],
        },
        {
          id: "accessibility",
          label: "Accessibility",
          heading: "Accessibility against WCAG 2.2 AA",
          blocks: [
            {
              type: "callout",
              label: "Proposed target",
              text: "WCAG 2.2 Level AA is the evaluation target. No audit results are claimed here.",
            },
            {
              type: "table",
              caption: "What the evaluation covers",
              columns: ["Area", "Evaluation"],
              rows: [
                ["Color contrast", "Text and interface contrast."],
                ["Keyboard navigation", "Essential actions are reachable and operable by keyboard."],
                ["Focus visibility", "Keyboard focus indicators are visible."],
                ["Form accessibility", "Labels, instructions, and error messages are clear."],
                ["Screen readers", "Semantic structure and accessible names are provided."],
                ["Status communication", "Status is not communicated through color alone."],
                ["Responsive layout", "Content remains usable at supported viewport sizes."],
              ],
            },
            {
              type: "callout",
              label: "Image to add",
              text: "Accessibility audit, contrast checks, keyboard test evidence, or before/after comparisons.",
            },
          ],
        },
        {
          id: "iterations",
          label: "Iterations",
          heading: "Where the design changed",
          blocks: [
            {
              type: "list",
              items: [
                "Simplified navigation",
                "Better status visibility",
                "Reduced form complexity",
                "Clearer approval actions",
                "Consistent tables and filters",
                "More contextual notifications",
                "Improved dashboard information hierarchy",
              ],
            },
            {
              type: "callout",
              label: "Image to add",
              text: "Before-and-after UI comparison, labelled with the problem, the design change, and the evidence behind it.",
            },
          ],
        },
      ],
    },
    {
      id: "implementation",
      index: "11",
      label: "Implementation",
      sections: [
        {
          id: "handoff",
          label: "Development handoff",
          heading: "Handoff and collaboration with engineering",
          blocks: [
            {
              type: "prose",
              paragraphs: [
                "Design decisions went to engineering as implementable requirements, not just screens:",
              ],
            },
            {
              type: "list",
              items: [
                "Figma design files and organized pages.",
                "Reusable components and design tokens.",
                "Component states and variants.",
                "Form validation and error states.",
                "Interaction specifications.",
                "Role-based access requirements.",
                "Empty, loading, success, and failure states.",
                "Responsive behaviour.",
                "Developer walkthroughs and design reviews.",
              ],
            },
          ],
        },
        {
          id: "state-models",
          label: "State models",
          heading: "Workflow state models",
          blocks: [
            {
              type: "states",
              label: "Leave approval",
              caption: "Leave request states, with the alternative outcomes.",
              states: [
                { name: "Draft" },
                { name: "Submitted" },
                { name: "Pending Approval", exception: "Rejected → employee notified; or Cancelled" },
                { name: "Approved" },
                { name: "Leave Balance Updated" },
              ],
            },
            {
              type: "states",
              label: "Asset request",
              caption: "Asset request states, with the alternative outcomes.",
              states: [
                { name: "Submitted" },
                { name: "Pending Review", exception: "Rejected" },
                { name: "Approved" },
                { name: "Availability Check", exception: "Unavailable → Procurement Pending" },
                { name: "Allocation" },
                { name: "Acknowledged" },
              ],
            },
            {
              type: "states",
              label: "Task lifecycle",
              caption: "Task states, with the review loop.",
              states: [
                { name: "Created" },
                { name: "Assigned" },
                { name: "To Do" },
                { name: "In Progress" },
                { name: "In Review", exception: "Changes Requested → back to In Progress" },
                { name: "Completed" },
              ],
            },
            {
              type: "callout",
              label: "Image to add",
              text: "Developer handoff, component library, annotated design specifications, or implementation screenshots.",
            },
          ],
        },
      ],
    },
    {
      id: "outcome",
      index: "12",
      label: "Outcome",
      sections: [
        {
          id: "capabilities",
          label: "Product outcome",
          heading: "What the product enables",
          blocks: [
            {
              type: "table",
              caption: "Capabilities delivered and their intended outcome",
              columns: ["Outcome area", "Capability / intended outcome"],
              rows: [
                ["Employee experience", "Centralized access to HR services."],
                ["Operational efficiency", "Structured HR, task, asset, and support workflows."],
                ["Management visibility", "Consolidated company and project information."],
              ],
            },
            {
              type: "callout",
              label: "Not measured",
              text: "Impact was not measured quantitatively, so no improvement figures are given. These are the KPIs to track.",
            },
            {
              type: "list",
              items: [
                "Average time to process leave requests.",
                "Share of requests processed within the expected SLA.",
                "Time spent maintaining attendance records.",
                "Average time to resolve support tickets.",
                "Share of tasks completed before deadlines.",
                "Accuracy of project progress reporting.",
                "Time spent preparing monthly management reports.",
              ],
            },
          ],
        },
      ],
    },
    {
      id: "reflection",
      index: "13",
      label: "Reflection",
      sections: [
        {
          id: "final-reflection",
          label: "Final reflection",
          heading: "Thinking beyond individual screens",
          blocks: [
            {
              type: "prose",
              paragraphs: [
                "Shenll HRMS meant connecting several organizational workflows while keeping different information needs and permission levels apart.",
                "It meant weighing what employees need for daily work, what team leaders need to coordinate delivery, what HR needs to run employee operations, and what leadership needs to understand the business.",
                "It also showed how much depends on connected workflows, clear approval states, role-based information architecture, and a design system that scales.",
              ],
            },
            {
              type: "quote",
              text: "I approached Shenll HRMS as an interconnected business platform rather than a set of standalone HR tools, connecting employee services, team execution, and management visibility through role-aware workflows.",
            },
          ],
        },
      ],
    },
  ],

  previousProject: {
    slug: "ai-agent-workflow",
    title: "Directing an AI agent to build and fix UI",
    line: "One real fix on this site, from bug report to live, with Claude Code",
  },

  nextProject: {
    slug: "dopamint",
    title: "Dopamint",
    line: "Making AI-led crypto actions reviewable before anything moves",
  },

  metadata: {
    title: "Shenll HRMS — Product Design Case Study",
    description:
      "Case study: designing Shenll HRMS, an integrated HR and workforce management platform connecting employee services, team execution, and management visibility through role-aware workflows.",
  },
}
