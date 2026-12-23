"use client"

import { useEffect } from "react"
import { projects } from "@/config/projects"
import { socialLinks } from "@/config/site"
import { track } from "@/lib/analytics"

const socialByHost = new Map(
  socialLinks.map((link) => [new URL(link.href).hostname.replace(/^www\./, ""), link.label]),
)
const projectBySlug = new Map(projects.map((project) => [project.slug, project]))

function destinationType(host: string) {
  if (host.endsWith("figma.com")) return "design_file" as const
  if (host.endsWith("github.com")) return "code_repository" as const
  return "external" as const
}

function classify(anchor: HTMLAnchorElement) {
  const url = new URL(anchor.href, window.location.href)

  if (url.protocol === "mailto:" || url.protocol === "tel:") {
    track("portfolio_contact_clicked", {
      contact_method: url.protocol === "mailto:" ? "email" : "phone",
    })
    return
  }

  if (anchor.hasAttribute("download")) {
    track("portfolio_resume_downloaded", { download_source: window.location.pathname })
    return
  }

  if (url.origin === window.location.origin) {
    const slug = url.pathname.match(/^\/work\/([^/]+)\/?$/)?.[1]
    const project = slug ? projectBySlug.get(slug) : undefined
    if (slug && project) {
      track("portfolio_case_study_opened", {
        project_slug: slug,
        project_category: project.industries[0] ?? "uncategorised",
      })
    }
    return
  }

  if (url.protocol !== "http:" && url.protocol !== "https:") return

  const host = url.hostname.replace(/^www\./, "")
  const social = socialByHost.get(host)
  if (social) {
    track("portfolio_contact_clicked", { contact_method: social.toLowerCase() })
    return
  }

  const current = window.location.pathname.match(/^\/work\/([^/]+)\/?$/)?.[1]
  if (current && projectBySlug.has(current)) {
    track("portfolio_project_link_clicked", {
      project_slug: current,
      destination_type: destinationType(host),
    })
    return
  }

  track("portfolio_external_link_clicked", { destination_domain: host })
}

/**
 * One delegated click listener for every link on the site, so each click is
 * counted once and no existing component needs to change.
 */
export function LinkTracker() {
  useEffect(() => {
    function onClick(event: MouseEvent) {
      const anchor = (event.target as Element | null)?.closest?.("a[href]")
      if (anchor instanceof HTMLAnchorElement) classify(anchor)
    }
    document.addEventListener("click", onClick)
    return () => document.removeEventListener("click", onClick)
  }, [])

  return null
}
