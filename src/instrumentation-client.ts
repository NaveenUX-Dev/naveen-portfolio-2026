import posthog from "posthog-js"

/**
 * PostHog, initialised once before hydration (Next.js 15.3+ convention).
 * Skips silently when the env vars are missing, so local and preview builds
 * never break. Pageviews on App Router navigation are captured by PostHog's
 * history-change tracking, so no second pageview mechanism is added.
 */
const token = process.env.NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN
const host = process.env.NEXT_PUBLIC_POSTHOG_HOST

if (typeof window !== "undefined" && token && host && !posthog.__loaded) {
  try {
    posthog.init(token, {
      api_host: host,
      capture_pageview: "history_change",
      capture_pageleave: true,
      autocapture: true,
      // Visitors are anonymous: no person profile is created unless identify() is called.
      person_profiles: "identified_only",
      respect_dnt: true,
      // Microsoft Clarity records sessions; avoid two recorders on one page.
      disable_session_recording: true,
    })
  } catch {
    // Analytics must never break the site.
  }
}
