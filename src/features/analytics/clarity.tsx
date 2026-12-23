"use client"

import Clarity from "@microsoft/clarity"
import { useEffect } from "react"

const projectId = process.env.NEXT_PUBLIC_CLARITY_PROJECT_ID

let started = false

/** Starts Microsoft Clarity once. Renders nothing; skips when the ID is missing. */
export function ClarityInit() {
  useEffect(() => {
    if (!projectId || started) return
    started = true
    try {
      Clarity.init(projectId)
    } catch {
      // Analytics must never break the site.
    }
  }, [])

  return null
}
