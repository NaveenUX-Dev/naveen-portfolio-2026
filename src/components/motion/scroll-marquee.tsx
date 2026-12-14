"use client"

import { useEffect, useRef, type ReactNode } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { cn } from "@/lib/utils"

gsap.registerPlugin(ScrollTrigger)

interface ScrollMarqueeProps {
  children: ReactNode
  /** How far the line travels across the scroll range, in % of its width. */
  distance?: number
  /** "left" moves the line leftward as the page scrolls down. */
  direction?: "left" | "right"
  /** ScrollTrigger start; "top top" keeps a hero still until scrolling begins. */
  start?: string
  /** ScrollTrigger end; "max" finishes at the very end of the page. */
  end?: string
  /**
   * Travel toward the line's resting place instead of away from it, so the
   * scroll ends with the first words flush left (for the page's last line).
   */
  settle?: boolean
  className?: string
}

/**
 * One oversized line of display type that bleeds off both edges and slides
 * sideways, scrubbed to the scroll position. With reduced motion it stays
 * put, so the text is always fully readable from the server HTML.
 */
export function ScrollMarquee({
  children,
  distance = 18,
  direction = "left",
  start = "top bottom",
  end = "bottom top",
  settle = false,
  className,
}: ScrollMarqueeProps) {
  const root = useRef<HTMLDivElement>(null)
  const line = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const mm = gsap.matchMedia()
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const travel = direction === "left" ? -distance : distance
      // Settling moves the other way round: from the far point back to 0.
      const [from, to] = settle ? [-travel, 0] : [0, travel]
      gsap.fromTo(
        line.current,
        { xPercent: from },
        {
          xPercent: to,
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            start,
            end,
            scrub: 0.6,
          },
        },
      )
    })
    return () => mm.revert()
  }, [direction, distance, start, end, settle])

  return (
    <div ref={root} className={cn("overflow-hidden", className)}>
      <div ref={line} className="w-max whitespace-nowrap will-change-transform">
        {children}
      </div>
    </div>
  )
}
