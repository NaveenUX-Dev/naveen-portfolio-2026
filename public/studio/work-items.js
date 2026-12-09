/**
 * Screens in the fly-through. Every image is cleared: either already public in
 * the case studies (public/images/projects) or a Figma frame Naveen approved on
 * 2026-12-05. Titles follow the case-study captions.
 */
const SITE = "https://naveenkumar-designs.vercel.app"

export const PROJECTS = [
  { id: "hrms", name: "Shenll HRMS", href: `${SITE}/work/hrms/` },
  { id: "mg", name: "MG Living Solutions", href: `${SITE}/work/mgliving/` },
  { id: "dopamint", name: "Dopamint", href: `${SITE}/work/dopamint/` },
  { id: "megathil", name: "Megathil", href: `${SITE}/work/megathil/` },
]

export const WORK = [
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
  { src: "mg-cover", project: "mg", title: "Home, alerts and notifications" },
  { src: "mg-claim", project: "mg", title: "Claiming an alert: On My Way" },
  { src: "mg-triage", project: "mg", title: "Emergency first, then everything else" },
  { src: "mg-notifications", project: "mg", title: "Notifications" },
  { src: "mg-notification-info", project: "mg", title: "Closing out an alert" },
  { src: "mg-residents", project: "mg", title: "Residents" },
  { src: "mg-platforms", project: "mg", title: "The Android app" },
  { src: "dopamint-swap-review", project: "dopamint", title: "Reviewing an AI-prepared swap" },
  { src: "megathil-platform", project: "megathil", title: "Learning path on web and mobile" },
]
