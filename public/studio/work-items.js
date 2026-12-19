/**
 * Screens in the fly-through. Every image is cleared: either already public in
 * the case studies (public/images/projects) or a Figma frame Naveen approved on
 * 2026-12-05. Titles follow the case-study captions. Shenll CRM screens
 * (Figma file CRM 26-09-2024, Final Design page) were picked by Naveen on
 * 2026-12-19; Settings is left out because it shows real company logos.
 * HRMS invoice line items and board stages, and the Megathil admin MCQ
 * editor, were picked by Naveen on 2026-12-19 from the HRMS and Megathil
 * LMS Figma files.
 */
const SITE = "https://naveenkumar-designs.vercel.app"

export const PROJECTS = [
  {
    id: "crm",
    name: "Shenll CRM",
    href: "https://dribbble.com/shots/27606364-AI-Powered-CRM-Dashboard-Enterprise-SaaS-Lead-Management",
    linkText: "See the Shenll CRM shot on Dribbble",
  },
  { id: "hrms", name: "Shenll HRMS", href: `${SITE}/work/hrms/` },
  { id: "mg", name: "MG Living Solutions", href: `${SITE}/work/mgliving/` },
  { id: "dopamint", name: "Dopamint", href: `${SITE}/work/dopamint/` },
  { id: "megathil", name: "Megathil", href: `${SITE}/work/megathil/` },
]

export const WORK = [
  { src: "crm-dashboard", project: "crm", title: "Sales dashboard with AI insights" },
  { src: "crm-lead-preview", project: "crm", title: "Lead preview beside the leads list" },
  { src: "crm-lead-detail", project: "crm", title: "Lead detail and activity timeline" },
  { src: "crm-lead-info", project: "crm", title: "Editing a lead's details" },
  { src: "crm-my-tasks", project: "crm", title: "My tasks" },
  { src: "crm-team-tasks", project: "crm", title: "Team tasks with progress" },
  { src: "crm-email-templates", project: "crm", title: "Follow-up email templates" },
  { src: "hrms-dashboard", project: "hrms", title: "Workforce dashboard" },
  { src: "hrms-payroll", project: "hrms", title: "Payroll run" },
  { src: "hrms-dependencies", project: "hrms", title: "How the modules depend on each other" },
  { src: "hrms-employee-list", project: "hrms", title: "Employee list" },
  { src: "hrms-task-board", project: "hrms", title: "Task board" },
  { src: "hrms-onboarding", project: "hrms", title: "From one long form to progressive onboarding" },
  { src: "hrms-add-employee", project: "hrms", title: "Adding an employee, step 3 of 4" },
  { src: "hrms-payslip-template", project: "hrms", title: "Payslip template" },
  { src: "hrms-reports", project: "hrms", title: "Workforce reports" },
  { src: "hrms-status-badges", project: "hrms", title: "Status badges by workflow" },
  { src: "hrms-asset-registry", project: "hrms", title: "Asset registry" },
  { src: "hrms-asset-report", project: "hrms", title: "Asset lifecycle report" },
  { src: "hrms-tickets", project: "hrms", title: "Support tickets" },
  { src: "hrms-invoice-line-items", project: "hrms", title: "Invoice line items with GST split" },
  { src: "hrms-board-stages", project: "hrms", title: "Workflow stages and who can move work" },
  { src: "mg-cover", project: "mg", title: "Home, alerts and notifications" },
  { src: "mg-claim", project: "mg", title: "Claiming an alert: On My Way" },
  { src: "mg-triage", project: "mg", title: "Emergency first, then everything else" },
  { src: "mg-notifications", project: "mg", title: "Notifications" },
  { src: "mg-notification-info", project: "mg", title: "Closing out an alert" },
  { src: "mg-residents", project: "mg", title: "Residents" },
  { src: "mg-platforms", project: "mg", title: "The Android app" },
  { src: "dopamint-swap-review", project: "dopamint", title: "Reviewing an AI-prepared swap" },
  { src: "megathil-platform", project: "megathil", title: "Learning path on web and mobile" },
  { src: "megathil-mcq-editor", project: "megathil", title: "Admin question editor with code blocks" },
]
