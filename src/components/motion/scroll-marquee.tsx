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
  /** ScrollTrigger start; a number is a page scroll position (0 = page top). */
  start?: string | number
  /** ScrollTrigger end; "max" finishes at the very end of the page. */
  end?: string
  /**
   * Travel toward the line's resting place instead of away from it, so the
   * scroll ends with the first words flush left (for the page's last line).
   */
  settle?: boolean
  /**
   * Ignore `distance` and travel exactly far enough that the line's last
   * word ends flush right, so the whole line is read by the end of the scroll.
   */
  fit?: boolean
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
  fit = false,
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
      // Measured again on every resize, since the line's width follows the viewport.
      const fitX = () => Math.min(0, (root.current?.clientWidth ?? 0) - (line.current?.scrollWidth ?? 0))
      gsap.fromTo(
        line.current,
        fit ? { x: 0 } : { xPercent: from },
        {
          ...(fit ? { x: fitX } : { xPercent: to }),
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            start,
            end,
            scrub: 0.6,
            invalidateOnRefresh: fit,
          },
        },
      )
    })
    return () => mm.revert()
  }, [direction, distance, start, end, settle, fit])

  return (
    <div ref={root} className={cn("overflow-hidden", className)}>
      <div ref={line} className="w-max whitespace-nowrap will-change-transform">
        {children}
      </div>
    </div>
  )
}
