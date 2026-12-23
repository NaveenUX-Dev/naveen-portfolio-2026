import posthog from "posthog-js"

/**
 * Portfolio events and the only properties each may carry. Nothing here can
 * hold a name, email address, phone number or message: values are slugs,
 * method names and domains.
 */
export interface AnalyticsEvents {
  portfolio_resume_downloaded: { download_source: string }
  portfolio_contact_clicked: { contact_method: string }
  portfolio_case_study_opened: { project_slug: string; project_category: string }
  portfolio_project_link_clicked: {
    project_slug: string
    destination_type: "design_file" | "code_repository" | "external"
  }
  portfolio_external_link_clicked: { destination_domain: string }
}

export function track<E extends keyof AnalyticsEvents>(
  event: E,
  properties: AnalyticsEvents[E],
) {
  // Do nothing when PostHog was not initialised (missing env vars).
  if (typeof window === "undefined" || !posthog.__loaded) return
  try {
    posthog.capture(event, properties)
  } catch {
    // Analytics must never break a click.
  }
}
