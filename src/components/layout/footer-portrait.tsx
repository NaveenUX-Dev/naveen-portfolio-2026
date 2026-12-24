"use client"

import Image from "next/image"
import { usePathname } from "next/navigation"
import { siteConfig } from "@/config/site"

/** The contact portrait. About opens with the same photo, so it is left out there. */
export function FooterPortrait() {
  if (usePathname().startsWith("/about")) return null

  return (
    <figure className="flex w-full max-w-[240px] flex-col gap-1">
      <div className="relative aspect-[4/5] overflow-hidden rounded-lg bg-surface-sunken">
        <Image
          src="/images/naveen-portrait.webp"
          alt={`Portrait of ${siteConfig.name}`}
          fill
          sizes="240px"
          className="object-cover"
        />
      </div>
      <figcaption className="text-xs text-text-muted">
        {siteConfig.name} · {siteConfig.role}
      </figcaption>
    </figure>
  )
}
