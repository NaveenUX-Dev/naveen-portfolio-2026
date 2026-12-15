import type { StoryCaseStudy } from "@/types/story-case-study"

/**
 * Source of truth: Naveen's HRMS case-study rewrite draft (December 2026),
 * applied on 2026-12-04. Placeholders the draft left unfilled (interview and
 * customer counts, competitor names, a user quote, and per-section result
 * metrics) are deliberately left out, not estimated.
 *
 * Metrics: 100+ customers, plus −35% admin steps, +22% HR task completion and
 * ~25% shorter design cycles, confirmed by Naveen for publication on
 * 2026-12-04. Methods confirmed by Naveen on 2026-12-07: admin steps and task
 * completion from product analytics (before vs after release), design cycles
 * from ticket cycle time. Timeline (2 years), team (12 people, Naveen guiding
 * 5 on design and frontend) and lead-designer role confirmed the same day.
 *
 * Product screens are exported from the Shenll HRMS Figma file and show
 * placeholder data. Captions describe what each screen shows; where the
 * narrative describes behaviour a screen does not show, the screen is not
 * presented as evidence of it. The Employee Details screen is not published
 * because it carries contact details that look real.
 */
export const hrmsCaseStudy: StoryCaseStudy = {
  slug: "shenll-hrms",
  eyebrow: "Shenll HRMS",
  title: "Designing an HR platform around workflows, not screens",
  subtitle: "An HR and payroll platform for HR admins, managers and employees.",
  intro: [
    "Shenll HRMS links seven HR modules that depend on each other. I redesigned it around one idea: every employee record should show its status, its owner and the next step. The platform is in production with 100+ customers.",
  ],

  facts: [
    { label: "Role", value: "Lead designer, owned the product end to end" },
    { label: "Timeline", value: "2 years" },
    { label: "Team", value: "12 people; I guided 5 on design and frontend" },
    { label: "Company", value: "Shenll Technology Solutions" },
    { label: "Platform", value: "Web (responsive) + employee self-service" },
    { label: "Tools", value: "Figma; Figma Make and Claude Code after HRMS 2.0" },
    { label: "Status", value: "Live · 100+ customers" },
  ],

  keyDecisions: {
    heading: "Three decisions that shaped the product",
    items: [
      { text: "Design around states, not pages.", target: "states-not-pages" },
      {
        text: "Build navigation around jobs, not database tables.",
        target: "jobs-not-database",
      },
      {
        text: "Show the outcome, not the calculation engine.",
        target: "outcomes-not-engine",
      },
    ],
  },

  groups: [
    {
      id: "impact",
      index: "01",
      label: "Impact",
      sections: [
        {
          id: "at-a-glance",
          label: "At a glance",
          heading: "Impact",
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
            { type: "subheading", text: "My role" },
            {
              type: "list",
              items: [
                "I was the lead designer and owned the product end to end, guiding a team of 5 on design and frontend.",
                "I owned research, information architecture, interaction design and the design system across all 7 modules.",
                "I proposed the state-based employee lifecycle and took it through review with the founders and engineering.",
                "I defined permissions, validation rules, and the loading, empty and failure states for each module.",
                "After HRMS 2.0, I moved our handoff from static files to live prototypes and frontend UI modules (Figma Make, Claude Code), which engineering connected to the APIs.",
              ],
            },
          ],
        },
      ],
    },
    {
      id: "problem",
      index: "02",
      label: "Problem",
      sections: [
        {
          id: "context",
          label: "Context and problem",
          heading: "Every screen looked simple. The work between the screens wasn't.",
          blocks: [
            {
              type: "prose",
              paragraphs: [
                "Shenll HRMS is used by three groups with different jobs. **HR admins** run onboarding and payroll. **Managers** approve leave and attendance for their teams. **Employees** handle their own profiles, leave and payslips.",
              ],
            },
            {
              type: "clusters",
              caption: "Three roles, three different jobs.",
              groups: [
                { name: "HR admin", items: ["Onboard new hires", "Run payroll", "Approve requests"] },
                { name: "Manager", items: ["Approve leave", "Approve attendance"] },
                { name: "Employee", items: ["Own profile", "Leave", "Payslips"] },
              ],
            },
            {
              type: "prose",
              paragraphs: [
                "The modules depend on each other. Attendance feeds leave, leave feeds payroll, and onboarding decides when a new hire becomes payroll-eligible. Each screen worked well enough on its own. The friction came from the dependencies between them, which nobody could see: where a record was stuck, who had to act, and what would happen next.",
              ],
            },
            {
              type: "callout",
              label: "Reframe",
              text: "What looked like a UI problem was a system problem. The job was to make the dependencies visible and to give every stuck record an owner.",
            },
            {
              type: "figure",
              src: "/images/projects/hrms-system-dependencies.webp",
              width: 1376,
              height: 768,
              alt: "System dependency diagram showing how Attendance, Leave, and Overtime modules feed into Payroll Processing, which produces Employee Payslips and HR Reports. Employee Status gates all modules.",
              label: "System diagram",
              caption:
                "Attendance, leave and overtime all resolve in payroll, and employee status gates everything.",
              annotations: [],
            },
          ],
        },
      ],
    },
    {
      id: "research",
      index: "03",
      label: "Research",
      sections: [
        {
          id: "what-hr-told-us",
          label: "Research",
          heading: "What HR teams told us",
          blocks: [
            {
              type: "prose",
              paragraphs: [
                "I ran interviews with HR users at customer companies. I also did prototype walkthroughs with HR and engineering, usability tests, journey mapping, and a heuristic review of the existing product, and I compared how competing products handle onboarding and payroll.",
              ],
            },
            {
              type: "clusters",
              caption: "Three insights, and the design response each one led to.",
              groups: [
                {
                  name: "HR re-typed what employees already knew",
                  items: [
                    "Personal and bank details were collected by email or chat, then typed in by HR.",
                    "Response: hand data entry to employees, keep HR review.",
                  ],
                },
                {
                  name: "Status lived in people's heads",
                  items: [
                    "“Is this person ready for payroll?” meant checking spreadsheets or asking around.",
                    "Response: make lifecycle states explicit.",
                  ],
                },
                {
                  name: "Numbers were trusted only when explained",
                  items: [
                    "Employees questioned payslips that showed deductions with no reason.",
                    "Response: show outcomes and reasons, not the formula.",
                  ],
                },
              ],
            },
          ],
        },
      ],
    },
    {
      id: "process",
      index: "04",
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
                "The next version moved bank, identity and documents into their own step, so each step asks for one kind of information. It also added a choice at the top: send the employee a profile form to complete their own details. Ticked, HR enters only the basics; unticked, HR fills in the full profile. This is the research finding that HR was re-typing details employees already knew, turned into a control.",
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
      id: "structure",
      index: "05",
      label: "Structure",
      sections: [
        {
          id: "states-not-pages",
          label: "Decision 1",
          heading: "Design around states, not pages",
          variant: "decision",
          blocks: [
            {
              type: "prose",
              paragraphs: [
                "The old product treated an employee as a record you open and edit. I proposed modelling each employee as a **lifecycle**. Every state defines who owns the next action, what is locked, and what unlocks next.",
              ],
            },
            {
              type: "states",
              label: "Employee lifecycle, with the exception each state can raise",
              states: [
                { name: "Invited", exception: "Expired invitation" },
                { name: "Profile pending", exception: "Incomplete information" },
                { name: "In HR review", exception: "Sent back with comments" },
                { name: "Verified" },
                { name: "Active" },
              ],
              outcome:
                "Active includes the employee in attendance, leave and payroll.",
              caption: "Each state has an owner and a next action.",
            },
            {
              type: "table",
              caption: "Who owns each state, and what happens next",
              columns: ["State", "Owner: next action"],
              rows: [
                ["Invited", "Employee: accept the invite and start the profile"],
                ["Profile pending", "Employee: complete personal, bank and document details"],
                ["In HR review", "HR admin: approve or send back with comments"],
                ["Verified", "HR admin: activate and assign payroll"],
                ["Active", "No owner: included in attendance, leave and payroll"],
              ],
            },
            {
              type: "prose",
              paragraphs: [
                "The status chips also changed the directory. Instead of a flat list of names, HR now sees a queue of people who need action.",
              ],
            },
            {
              type: "figure",
              src: "/images/projects/hrms-employee-list.webp",
              width: 1440,
              height: 1080,
              alt: "Shenll HRMS employee list: totals for total, active, inactive and contract employees, location tabs for Chennai and Madurai, search, export, filters and an Add Employee button, and a table of employees with ID, department, email, phone, joining date and a status badge (Active, Inactive or On Leave). Placeholder names and data.",
              label: "Product screen · sample data",
              caption:
                "The employee list: workforce totals, location tabs, filters and a status on every row.",
              annotations: [],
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
                "The old navigation followed the database: Employee Master, Attendance Logs, Leave Types, Salary Components. I reorganised the top level around what each role is trying to get done, and moved configuration into Settings.",
              ],
            },
            {
              type: "compare",
              caption: "Top-level navigation, before and after.",
              sides: [
                {
                  label: "Follows the database",
                  steps: [
                    "Employee Master",
                    "Attendance Logs",
                    "Leave Types",
                    "Salary Components",
                  ],
                },
                {
                  label: "Follows the job",
                  steps: [
                    "People",
                    "Time & Attendance",
                    "Leave",
                    "Payroll",
                    "Settings",
                  ],
                },
              ],
            },
          ],
        },
      ],
    },
    {
      id: "onboarding",
      index: "06",
      label: "Onboarding",
      sections: [
        {
          id: "employee-onboarding",
          label: "Deep dive",
          heading: "Onboarding: delegation without losing control",
          blocks: [
            {
              type: "prose",
              paragraphs: [
                "**Before:** HR filled in one long form for every new hire and chased the missing details over email and chat. **After:** a four-stage flow. HR creates a basic record, the employee completes their own profile, HR reviews it, and the account is verified and activated.",
              ],
            },
            {
              type: "figure",
              src: "/images/projects/hrms-onboarding-comparison.webp",
              width: 1376,
              height: 768,
              alt: "Before vs After comparison. Left: Everything up front — a long scrolling form where HR had to enter all employee information. Right: Progressive onboarding — Step 1 HR creates basic record, Step 2 System sends onboarding link, Step 3 Employee completes profile, Step 4 HR reviews and activates.",
              label: "Before vs After",
              caption:
                "From one HR form to four stages, each with an owner.",
              annotations: [],
            },
            {
              type: "prose",
              paragraphs: [
                "Data entry moved to the person who actually has the information. HR kept control: nothing reaches payroll until HR approves it, and any field can be sent back to the employee with a comment.",
              ],
            },
            {
              type: "figure",
              src: "/images/projects/hrms-add-employee.webp",
              width: 1440,
              height: 1208,
              alt: "Shenll HRMS Add New Employee screen at step 3 of 4 (Basic Details, On Boarding, Salary & Bank Info, Off Boarding): salary and payment fields for financial year and current CTC, bank information fields including account number, IFSC, PF, UAN, PAN and Aadhaar, contributions, and Previous and Save & Continue buttons.",
              label: "Product screen · sample data",
              caption:
                "Add New Employee, step 3 of 4: salary, bank and statutory details, with a stepper showing what's done and what's left.",
              annotations: [],
            },
          ],
        },
      ],
    },
    {
      id: "rules",
      index: "07",
      label: "Payroll & rules",
      sections: [
        {
          id: "outcomes-not-engine",
          label: "Decision 3",
          heading: "Show the outcome, not the calculation engine",
          variant: "decision",
          blocks: [
            {
              type: "prose",
              paragraphs: [
                "Payroll depends on attendance, leave, overtime and salary rules. Employees don't need the formula. They need to know what they were paid and why it changed. Every number is labelled with its state (**Provisional** or **Finalised**) so nobody acts on a figure that may still change.",
              ],
            },
            {
              type: "readings",
              label: "Illustrative value",
              metric: "Net pay",
              value: "₹44,850",
              states: ["Provisional", "Finalised"],
              caption:
                "The same number means something different in each state, so the state belongs in the label.",
            },
            {
              type: "figure",
              src: "/images/projects/hrms-payslip-template.webp",
              width: 1489,
              height: 1147,
              alt: "Shenll payslip template shown twice, blank and filled with sample data: employee name, designation, code and joining date; earnings such as basic pay, DA, HRA and allowances; month days, present days, overtime and loss of pay; PF, UAN and ESI numbers; and deductions including PF, ESI, income tax and professional tax, with net pay paid.",
              label: "Payslip template · sample data",
              caption:
                "The payslip template, blank and filled: earnings, pay days, loss of pay and statutory deductions on one page.",
              annotations: [],
            },
            {
              type: "table",
              caption: "What each audience needs first",
              columns: ["Audience", "What they need first"],
              rows: [
                [
                  "Employee",
                  "Net pay, and a plain-language reason for any change (e.g. “2 days loss of pay”)",
                ],
                ["HR admin", "Exceptions blocking the payroll run, and who must resolve them"],
                ["Finance / founder", "Totals, variance from last month, sign-off status"],
              ],
            },
          ],
        },
        {
          id: "exceptions",
          label: "Edge cases",
          heading: "Enterprise UX is judged by its exceptions",
          blocks: [
            {
              type: "prose",
              paragraphs: [
                "The normal payroll path is easy to design. Most of my time went into the roughly 12 exception cases. Each one needed a clear signal, an owner, and a way to recover.",
              ],
            },
            {
              type: "table",
              caption: "Three of the exception cases",
              columns: ["Exception", "How the product handles it"],
              rows: [
                [
                  "Attendance corrected after the payroll lock",
                  "Flags payroll as needing recalculation, shows the affected employees, and asks HR to confirm",
                ],
                [
                  "Leave approved after the payroll run",
                  "Carried to next month as an adjustment, visible on the payslip",
                ],
                [
                  "Employee joins mid-month",
                  "Pro-rated automatically, with the reason shown on the payslip",
                ],
              ],
            },
            {
              type: "compare",
              caption:
                "The same payroll run, with and without an attendance discrepancy.",
              sides: [
                {
                  label: "Normal",
                  steps: ["Attendance locked", "Payroll calculated", "Review", "Finalised"],
                },
                {
                  label: "Exception",
                  steps: [
                    "Attendance changed",
                    "Affected employees flagged",
                    "HR confirms recalculation",
                    "Finalised",
                  ],
                },
              ],
            },
          ],
        },
        {
          id: "authority",
          label: "Permissions",
          heading: "Not everyone should be able to do everything",
          blocks: [
            {
              type: "prose",
              paragraphs: [
                "I defined three levels of authority. Users only see the actions they're allowed to take, and when something is blocked the product says who can take that action, so users aren't left at a dead end.",
              ],
            },
            {
              type: "matrix",
              caption: "Permissions for four representative actions.",
              columns: ["Employee", "HR", "Admin"],
              rows: [
                { action: "View own attendance", values: ["yes", "yes", "yes"] },
                { action: "Edit employee record", values: ["no", "yes", "yes"] },
                { action: "Approve leave", values: ["no", "yes", "yes"] },
                { action: "Configure payroll", values: ["no", "Limited", "yes"] },
              ],
            },
          ],
        },
      ],
    },
    {
      id: "system",
      index: "08",
      label: "Design system",
      sections: [
        {
          id: "consistency",
          label: "Design system and accessibility",
          heading: "A design system that defines behaviour, not just looks",
          blocks: [
            {
              type: "prose",
              paragraphs: [
                "I built a shared component library that is now used across multiple Shenll products. The components define behaviour, not just appearance: status badges, confirmations for actions that can't be undone, validation, and loading, empty and error states. Engineers stopped guessing how edge cases should look.",
              ],
            },
            {
              type: "figure",
              src: "/images/projects/hrms-status-badges.webp",
              width: 1072,
              height: 1077,
              alt: "Shenll HRMS status badge sets grouped by workflow: interview statuses (Selected, Scheduled, Re-schedule, Not-Happen, On-Hold, Rejected, Offer Send), lead stages (New to Won and Lost), open and closed, priority levels, approval states (Approved, Confirmed, Declined, Cancelled, Requested), task states, payment methods, export job states and project stages. Each badge pairs a coloured dot with a text label.",
              label: "Design system · status badges",
              caption:
                "Status badges defined per workflow, each pairing a colour with a text label so a status reads the same wherever it appears.",
              annotations: [],
            },
            {
              type: "specimen",
              label:
                "Illustrative specimen, rebuilt with this portfolio's tokens rather than the product's",
              caption:
                "Every state is shown at once: behaviour is part of the component, not an afterthought.",
              rows: [
                {
                  kind: "button",
                  name: "Button",
                  rule: "Variants for primary, secondary and destructive actions.",
                  sample: "Approve leave",
                  states: ["Primary", "Secondary", "Destructive", "Disabled"],
                },
                {
                  kind: "input",
                  name: "Input",
                  rule: "A form should communicate validation consistently.",
                  field: "Employee ID",
                  value: "EMP-2481",
                  error: "No employee matches that ID.",
                  states: ["Default", "Focus", "Error", "Disabled"],
                },
                {
                  kind: "status",
                  name: "Status",
                  rule: "A status should have predictable visual treatment.",
                  states: ["Pending", "Approved", "Rejected", "Processing"],
                },
                {
                  kind: "confirm",
                  name: "Confirmation",
                  rule: "A destructive action should behave consistently everywhere.",
                  title: "Deactivate this employee?",
                  cancel: "Cancel",
                  action: "Deactivate",
                },
              ],
            },
            {
              type: "prose",
              paragraphs: [
                "HR teams use the product all day, so accessibility also makes them faster. We targeted WCAG 2.1 AA. Every status uses colour, an icon and a label. High-volume HR tasks work with the keyboard. Contrast was checked for long sessions.",
              ],
            },
            {
              type: "legibility",
              before: "Colour alone",
              after: "Colour, icon and label",
              states: ["Approved", "Pending", "Rejected"],
              caption:
                "Status differences don't rely on green, orange and red alone.",
            },
          ],
        },
      ],
    },
    {
      id: "delivery",
      index: "09",
      label: "How I worked",
      sections: [
        {
          id: "design-to-code",
          label: "How I worked",
          heading: "From static handoff to working prototypes",
          blocks: [
            {
              type: "prose",
              paragraphs: [
                "Every module went through the same loop: understand the task, define the problem, explore options, review with HR and engineering, then deliver. After HRMS 2.0, I changed how the “deliver” step worked. I built interactive prototypes and frontend UI modules with Figma Make and Claude Code, and engineering refined them and connected them to the APIs.",
              ],
            },
            {
              type: "compare",
              caption: "How work reached engineering, before and after AI tools.",
              sides: [
                {
                  label: "Before AI, through HRMS 2.0",
                  steps: [
                    "Prototype",
                    "Feedback and refinement",
                    "Finalised design handed off",
                    "Engineering builds and integrates",
                  ],
                },
                {
                  label: "With AI, after HRMS 2.0",
                  steps: [
                    "Live, interactive prototype",
                    "Feedback and refinement",
                    "Frontend UI modules delivered",
                    "Engineering refines the code and integrates the APIs",
                  ],
                },
              ],
            },
          ],
        },
        {
          id: "more-of-the-product",
          label: "More of the product",
          heading: "More of the product",
          blocks: [
            {
              type: "prose",
              paragraphs: [
                "The same patterns (workforce totals, location tabs, filters and a status on every row) carry across the other modules.",
              ],
            },
            {
              type: "figure",
              src: "/images/projects/hrms-payroll.webp",
              width: 1440,
              height: 1080,
              alt: "Shenll HRMS payroll screen: totals for employees, payroll generated, pending payroll and total payout, location tabs, a Generate button, and a table of employees with department, designation, month, net salary, generated date and a status (Generated, Processing or Sent), with a View, Edit and Delete menu open on one row. Placeholder names and data.",
              label: "Product screen · sample data",
              caption:
                "Payroll: the month's totals, then each employee's run status (Generated, Processing, Sent).",
              annotations: [],
            },
            {
              type: "figure",
              src: "/images/projects/hrms-asset-registry.webp",
              width: 1440,
              height: 1063,
              alt: "Shenll HRMS asset registry: totals for total, available, assigned, return pending, maintenance and retired assets, tabs for All, Available, Return Approval and Maintenance, and a table of assets with ID, category, brand and model, serial number, status and assignee. Placeholder data.",
              label: "Product screen · sample data",
              caption:
                "Assets: every device with its status (Assigned, Available, Maintenance, Return pending, Damaged, Retired) and who holds it.",
              annotations: [],
            },
            {
              type: "figure",
              src: "/images/projects/hrms-asset-report.webp",
              width: 1424,
              height: 1093,
              alt: "Shenll HRMS asset assignment and lifecycle report: a filter panel with date range, asset type and saved presets; summary cards for total, assigned, available, under maintenance and due-for-return assets; charts for status distribution, assets by category and book value over time; and a detail table of records. Placeholder data.",
              label: "Product screen · sample data",
              caption:
                "Reports: an asset lifecycle report with filters, saved presets and record-level detail.",
              annotations: [],
            },
          ],
        },
      ],
    },
    {
      id: "outcome",
      index: "10",
      label: "Outcome",
      sections: [
        {
          id: "outcomes",
          label: "Outcomes",
          heading: "What changed",
          blocks: [
            {
              type: "table",
              caption: "Outcomes, by who they changed things for",
              columns: ["For", "Outcome"],
              rows: [
                ["Product", "Every employee record shows its status, owner and next action."],
                [
                  "HR teams",
                  "Less re-typing and chasing during onboarding. 35% fewer admin steps and 22% higher HR task completion.",
                ],
                [
                  "Engineering",
                  "Shared components and live prototypes reduced handoff ambiguity. About 25% shorter design cycles.",
                ],
                ["Business", "In production with 100+ customers across manufacturing and education."],
              ],
            },
          ],
        },
        {
          id: "learned",
          label: "What I learned",
          heading: "What I learned",
          blocks: [
            {
              type: "prose",
              paragraphs: [
                "The visible UI is usually the last expression of decisions made underneath it: states, ownership and permissions. Getting those right made most screens almost obvious.",
              ],
            },
          ],
        },
        {
          id: "next",
          label: "What I'd push next",
          heading: "What I'd push next",
          blocks: [
            {
              type: "prose",
              paragraphs: [
                "Product analytics to measure where records get stuck. Configurable workflows for customers whose approval chains differ. AI-assisted HR operations, such as flagging payroll anomalies, always with human approval and an audit trail. These are proposals, not shipped features.",
              ],
            },
          ],
        },
      ],
    },
  ],

  nextProject: {
    slug: "mg-living-solutions",
    title: "MG Living Solutions",
    line: "Getting the nearest caregiver to a resident's alert",
  },

  metadata: {
    title: "Shenll HRMS: HR platform case study",
    description:
      "How Naveen Kumar redesigned Shenll HRMS, a B2B HR platform with 100+ customers, around employee states, owners and next steps across seven modules.",
  },
}
