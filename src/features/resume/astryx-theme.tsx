"use client"

import { useSyncExternalStore } from "react"
import { useTheme } from "next-themes"
import { Theme } from "@astryxdesign/core/theme"
import { neutralTheme } from "@astryxdesign/theme-neutral/built"

/** Astryx theme for the Resume page, following the site's light/dark choice. */
export function AstryxTheme({ children }: { children: React.ReactNode }) {
  const { resolvedTheme } = useTheme()
  // False on the server and during hydration, true after: avoids a theme mismatch.
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  )

  return (
    <Theme theme={neutralTheme} mode={mounted && resolvedTheme === "dark" ? "dark" : "light"}>
      {children}
    </Theme>
  )
}
