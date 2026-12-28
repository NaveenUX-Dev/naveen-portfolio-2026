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
 * - Journey, state-model, UX-process and stepper-wireframe images are redrawn in FigJam
 *   ("Shenll HRMS · Case Study Flows & State Models", key 4mNMW0LaiXCvSsoKfU5mQa)
 *   with the same steps and wording the page used as coded blocks.
 * - Design system images come from the "Design System" page of the HRMS design file
 *   (key t4oceSIW4MplzZiHjDJAvv). Audit counts were measured on 2026-12-22 over 158
 *   full-size frames. Existing screens are not migrated; no adoption is claimed.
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
      {
        text: "Six status tones shared by every module, chosen by meaning.",
        target: "design-system",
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
          id: "journey-overview",
          label: "UX journey",
          heading: "One employee, from joining to getting paid",
          blocks: [
            {
              type: "prose",
              paragraphs: [
                "This is the whole journey on one board. The four flows after it look closely at leave, tasks, devices and support.",
              ],
            },
            {
              type: "figure",
              src: "/images/projects/hrms-ux-journey.webp",
              width: 1600,
              height: 848,
              alt: "Employee journey map for Shenll HRMS with six stages, each showing the need, what the HRMS does and who else is involved. Join: give details once in clear steps; the HRMS sends a profile link and passes it to HR for review. Take leave: know the balance and where the request is; it records the request, tells the approver and updates the balance. Do the work: see tasks and deadlines; it keeps status, comments and files on each task, with the manager and team leader. Get a device: know who acts next; it creates a request ID and moves it to HR and IT. Get support: report a problem and follow it; it creates a ticket and keeps a record of the fix. Get paid: find the payslip without asking; it keeps payslips inside My profile.",
              label: "Drawn in FigJam",
              caption: "Six stages of an employee's time in the product. The needs are design assumptions, because no employee survey was run.",
              annotations: [],
            },
          ],
        },
        {
          id: "journey-leave",
          label: "Journey 1",
          heading: "Employee leave request",
          blocks: [
            {
              type: "figure",
              src: "/images/projects/hrms-journey-leave.webp",
              width: 1600,
              height: 1640,
              alt: "Leave request swimlane with lanes Employee, System and Approver. 1 Employee opens Leave Management. 2 Selects leave type, dates and reason. 3 System records the request and its status. 4 Notifies the designated approver. 5 Approver reviews dates, leave balance, team availability and applicable policies. 6 Approves or rejects, and may add comments; if rejected, the employee is notified with the decision. 7 System: the employee gets the decision, and approved leave updates the leave balance and attendance records.",
              label: "Redrawn in FigJam from the design document",
              caption: "Illustrative: the approval hierarchy and leave-policy rules vary by company.",
              annotations: [],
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
              type: "figure",
              src: "/images/projects/hrms-journey-task.webp",
              width: 1600,
              height: 2124,
              alt: "Task lifecycle swimlane with lanes Manager / TL, Employee, Team Leader and System. 1 Manager creates a task with title, description, priority, project, owner and deadline. 2 Assigns the responsible team member. 3 Employee receives the task in their assigned-task list. 4 Starts work and sets the status to In Progress. 5 Adds comments, attachments and progress. 6 Team Leader reviews the work and gives feedback; if changes are requested, the task returns to In Progress. 7 Marks the task Completed after review. 8 System counts completed work toward project progress.",
              label: "Redrawn in FigJam from the design document",
              caption: "From assignment to completed work counting toward project progress.",
              annotations: [],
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
              type: "figure",
              src: "/images/projects/hrms-journey-asset.webp",
              width: 1600,
              height: 2060,
              alt: "Asset request swimlane with lanes Employee, System, Manager / HR and IT / Admin. 1 Employee opens Asset Requests. 2 Picks a device category: laptop, monitor, keyboard or mouse. 3 Gives the reason, required specifications and urgency. 4 System creates a unique request ID and initial status. 5 Manager or HR reviews the business need and authorization, if required. 6 IT checks inventory availability; if unavailable, the request moves to procurement or waiting. 7 IT allocates the device and records the assignment. 8 Employee receives the equipment and acknowledges receipt.",
              label: "Redrawn in FigJam from the design document",
              caption: "Illustrative: who approves and who allocates can differ by company.",
              annotations: [],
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
              type: "figure",
              src: "/images/projects/hrms-journey-ticket.webp",
              width: 1600,
              height: 2124,
              alt: "Support ticket swimlane with lanes Employee, System, IT / Admin and Support. 1 Employee opens Support and selects Raise a Ticket. 2 Picks a category: hardware, software, network, account access or other. 3 Enters issue details, device name or asset ID, impact and attachments. 4 System creates a unique ticket ID and initial status. 5 IT assigns the ticket to a support person. 6 Support investigates and updates progress, comments and resolution. 7 Employee verifies whether the issue is resolved; if not, the ticket goes back to support. 8 System closes the ticket with a resolution record.",
              label: "Redrawn in FigJam from the design document",
              caption: "From raising an issue to a closed ticket with a resolution record.",
              annotations: [],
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
              type: "figure",
              src: "/images/projects/hrms-information-architecture.webp",
              width: 1600,
              height: 1018,
              alt: "Information architecture of Shenll HRMS, Admin and HR view, as a tree with five groups. Dashboard: dashboards for Admin, Staff and Team Lead, and Finance; project progress; notifications. Employee management: candidates, employees, attendance and leave, payroll, and performance, which is still in design. Work management: clients and vendors, projects, tasks, invoices, reports. Asset and support: assets, tickets. Administration: organization with roles, departments and designations; policies with leave types, holidays and employee status; configuration. A note says employees see a smaller menu built from the same groups.",
              label: "Drawn in FigJam · modules taken from the final design file",
              caption: "The five navigation groups and the modules each one holds.",
              annotations: [],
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
          ],
        },
        {
          id: "product-flow",
          label: "Product flow",
          heading: "Five flows, each ending with a clear result",
          blocks: [
            {
              type: "prose",
              paragraphs: [
                "Every request has an owner at each step and a set path when the answer is no.",
              ],
            },
            {
              type: "figure",
              src: "/images/projects/hrms-product-flow.webp",
              width: 1600,
              height: 1040,
              alt: "Product flow of Shenll HRMS in five rows. Onboarding: HR creates the record, self-service invite or HR enters the full profile, employee completes the profile, HR approves or sends it back to edit, employee activated. Leave: choose type, dates and reason, request recorded, approver notified, approver reviews, approved or the employee is told the decision, leave balance updated. Tasks: manager creates a task, assigned to a team member, work in progress, team leader reviews, accepted or changes requested, counts in project progress. Assets: pick a device and give a reason, request ID created, manager or HR reviews, in stock or procurement and waiting, IT allocates the device, employee confirms receipt. Tickets: raise a ticket, ticket ID created, IT assigns support, support investigates, resolved or back to support, ticket closed with a record.",
              label: "Drawn in FigJam",
              caption: "Yellow starts a flow, purple is a decision, green is the result. Dashed lines show what happens when the answer is no.",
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
              type: "figure",
              src: "/images/projects/hrms-ux-process.webp",
              width: 1600,
              height: 716,
              alt: "UX process board in four phases. 01 Discover: interviewed the HR team and the Managing Director; identified dependencies between attendance, leave and pay; listed blockers where records waited without an owner. 02 Define States and IA (highlighted): grouped navigation by weekly jobs, not database tables; defined employee lifecycle states; separated HR Admin, Manager and Employee permissions. 03 User Flows and Wireframes: mapped onboarding branches; drafted leave, task, asset and ticket flows; drafted lo-fi stepper and payroll review wireframes. 04 Prototype and Hand Off: standardized status badges across modules; shared interactive prototypes with engineering.",
              label: "Redrawn in FigJam from the design document",
              caption: "How discovery, lifecycle states, information architecture and user flows were mapped in FigJam before high-fidelity UI.",
              annotations: [],
            },
            {
              type: "figure",
              src: "/images/projects/hrms-onboarding-flow.webp",
              width: 1600,
              height: 486,
              alt: "Employee onboarding flow: HR creates record, then the decision Self-service invite? If no, HR enters the full profile. Then Employee completes profile, then the decision HR reviews. If rejected, the profile returns to the employee for edit. Finally, Employee activated.",
              label: "Redrawn in FigJam from the design document",
              caption: "Employee onboarding user flow: HR-filled and self-service branches, with a review loop before activation.",
              annotations: [],
            },
            {
              type: "figure",
              src: "/images/projects/hrms-wireframe-stepper.webp",
              width: 1600,
              height: 1152,
              alt: "Low-fidelity wireframe of the Employee Lifecycle Stepper, for HR Admin and Employee. Top Stepper across the full width: lifecycle stages Basic, Onboarding, Salary & Bank, Offboarding, with Basic active. Below, two halves. Left Rail: record status badge, current owner, and a blocker alert. Main Form: single-concern fields per step and a self-service toggle. Footer Bar across the full width: Previous and Save & Continue buttons, plus a validation summary.",
              label: "Redrawn in FigJam from the design document",
              caption: "Low-fidelity layout used to check step progression and status visibility before visual styling.",
              annotations: [],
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
          id: "design-system",
          label: "Design system",
          heading: "One system, built from the screens we already had",
          blocks: [
            {
              type: "prose",
              paragraphs: [
                "The product grew module by module, and the design file grew with it. There were badges, alerts, dialogs and an icon set, but no shared colour or text styles, so each new screen copied values from an older one.",
                "I did not start the system from a blank page. I counted what the finished screens were using, kept the values that worked, and merged the near-duplicates.",
              ],
            },
            {
              type: "figure",
              src: "/images/projects/hrms-ds-audit.webp",
              width: 1920,
              height: 1336,
              alt: "Audit table comparing 158 full-size screens with the new system. Colours: 310 found, 26 in the system. Type settings: 123 found, 8 in the system. Corner radii: 49 found, 4 in the system. Shadows: 50 found, 2 in the system. Badge labels: 49 found, 6 tones in the system. Below, the On-Hold badge is shown in two yellows and a grey, replaced by one amber badge.",
              label: "Design system page in the HRMS Figma file",
              caption: "Step 1, audit. The same On-Hold label had been drawn in three colours.",
              annotations: [],
            },
            {
              type: "figure",
              src: "/images/projects/hrms-ds-colour.webp",
              width: 1920,
              height: 1840,
              alt: "Colour sheet. Blue, gray, green, amber, red and purple swatches with their hex values. Below, six roles with measured contrast: primary text 15.4 to 1, secondary text 6.5, muted text 5.1, primary action 6.4, danger action 4.8, selected item 5.8.",
              label: "Design system page in the HRMS Figma file",
              caption: "Step 2, foundations. The brand blue stayed. Components use a role such as primary action, never a raw value.",
              annotations: [],
            },
            {
              type: "figure",
              src: "/images/projects/hrms-ds-type.webp",
              width: 1920,
              height: 1628,
              alt: "Type and layout sheet. Eight Inter text styles from Heading/Page at 20 px to Caption/Default at 12 px, each with its use. Spacing steps of 4, 8, 12, 16, 20, 24, 32 and 40. Corner radii of 4, 8, 12 and full. Two shadows, Card and Overlay.",
              label: "Design system page in the HRMS Figma file",
              caption: "Eight text styles with a 12 px minimum. Many table labels had been smaller than that.",
              annotations: [],
            },
            {
              type: "figure",
              src: "/images/projects/hrms-ds-components.webp",
              width: 1920,
              height: 2148,
              alt: "Component sheet. Primary, secondary and danger buttons in default, hover, keyboard focus and disabled states. Checkboxes, tabs with counts, form steps and priority badges. Text fields in default, focus and error states. Info, success, warning and danger alerts. A confirm dialog for approving leave and a destructive dialog for deleting a record.",
              label: "Design system page in the HRMS Figma file",
              caption: "Step 3, components. Eleven component sets, including keyboard focus and error states.",
              annotations: [],
            },
            { type: "subheading", text: "The decision that mattered most: one status language" },
            {
              type: "prose",
              paragraphs: [
                "Almost every HRMS screen shows a status. The old badges chose a colour per list, so people had to relearn colours between modules. I sorted every status by what it means for the person reading it, which left six tones.",
                "The old badge text was also too pale. The four main colours measured between 2.1 and 3.4 to 1 against their backgrounds, where WCAG 2.2 AA asks for 4.5. The new ones measure 5.8 or higher.",
              ],
            },
            {
              type: "figure",
              src: "/images/projects/hrms-ds-status.webp",
              width: 1920,
              height: 1664,
              alt: "Status mapping. Info means moving along, for example New, Open and In progress. Success means finished with a good result, for example Approved and Completed. Warning means someone needs to act, for example Pending and On hold. Review means waiting for a judgement, for example Client review. Danger means stopped or failed, for example Rejected. Neutral means no longer active, for example Closed. Badge text contrast before and after: blue 2.9 to 5.8, green 2.6 to 6.3, amber 2.1 to 6.1, red 3.4 to 6.2.",
              label: "Design system page in the HRMS Figma file",
              caption: "38 status labels mapped to six tones. Priority has its own badge, with bars as well as colour.",
              annotations: [],
            },
            {
              type: "figure",
              src: "/images/projects/hrms-ds-in-use.webp",
              width: 1920,
              height: 1480,
              alt: "Example leave requests page with a side menu, an Add request button, a warning alert saying two requests are waiting, tabs for All, Pending and Approved, and a table of four sample employees with Pending, Approved and Declined badges.",
              label: "Example composition · sample data",
              caption: "Step 4, a test: one leave approval page built only from the components.",
              annotations: [],
            },
            {
              type: "callout",
              label: "Where it stands",
              text: "The system lives in the HRMS Figma file. Existing screens have not been moved to it yet, so I am not claiming time saved or adoption. The next step is to move one module, leave, and fix whatever the components cannot handle.",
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
              type: "figure",
              src: "/images/projects/hrms-states-leave.webp",
              width: 1600,
              height: 394,
              alt: "Leave approval states in order: Draft, Submitted, Pending Approval, Approved, Leave Balance Updated. From Pending Approval the alternative outcome is Rejected, with the employee notified, or Cancelled.",
              label: "Redrawn in FigJam from the design document",
              caption: "Leave request states, with the alternative outcomes.",
              annotations: [],
            },
            {
              type: "figure",
              src: "/images/projects/hrms-states-asset.webp",
              width: 1600,
              height: 394,
              alt: "Asset request states in order: Submitted, Pending Review, Approved, Availability Check, Allocation, Acknowledged. Pending Review can end in Rejected. Availability Check, if unavailable, goes to Procurement Pending.",
              label: "Redrawn in FigJam from the design document",
              caption: "Asset request states, with the alternative outcomes.",
              annotations: [],
            },
            {
              type: "figure",
              src: "/images/projects/hrms-states-task.webp",
              width: 1600,
              height: 394,
              alt: "Task states in order: Created, Assigned, To Do, In Progress, In Review, Completed. From In Review, Changes Requested sends the task back to In Progress.",
              label: "Redrawn in FigJam from the design document",
              caption: "Task states, with the review loop.",
              annotations: [],
            },
            {
              type: "callout",
              label: "Image to add",
              text: "Developer handoff, annotated design specifications, or implementation screenshots.",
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

  published: "2026-09-08",
  updated: "2026-12-24",
  metadata: {
    title: "Shenll HRMS — Product Design Case Study",
    description:
      "Case study: designing Shenll HRMS, an integrated HR and workforce management platform connecting employee services, team execution, and management visibility through role-aware workflows.",
  },
}
