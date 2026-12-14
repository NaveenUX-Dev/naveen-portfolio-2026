"use client"

import Image from "next/image"
import { useEffect, useRef } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

/** Real, cleared product screens. Decorative here: the work cards show them properly. */
const screens = [
  "/images/projects/shenll-hrms-dashboard.webp",
  "/images/projects/mgliving-triage.webp",
  "/images/projects/dopamint-swap-review.webp",
  "/images/projects/hrms-employee-list.webp",
  "/images/projects/megathil-platform.webp",
  "/images/projects/dopamint-dashboard.webp",
  "/images/projects/hrms-payroll.webp",
  "/images/projects/mgliving-residents.webp",
  "/images/projects/dopamint-wallet.webp",
]

/** The resting tilt, shared by the server-rendered style and the scrub's start. */
const TILT = { rotateX: 42, rotateZ: -12, scale: 1.08, yPercent: 0 }

/**
 * A tilted wall of product screens that lays flat as the page scrolls.
 * With reduced motion it simply stays tilted.
 */
export function HeroScreens() {
  const stage = useRef<HTMLDivElement>(null)
  const wall = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const mm = gsap.matchMedia()
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(wall.current, TILT, {
        rotateX: 0,
        rotateZ: 0,
        scale: 1,
        yPercent: -8,
        ease: "none",
        scrollTrigger: {
          trigger: stage.current,
          // From the very top of the page, so the wall is fully tilted on load.
          start: 0,
          end: "bottom 20%",
          scrub: 0.8,
        },
      })
    })
    return () => mm.revert()
  }, [])

  return (
    <div
      ref={stage}
      aria-hidden
      className="relative h-[clamp(280px,52vw,560px)] overflow-hidden [perspective:1600px]"
    >
      <div
        ref={wall}
        className="absolute inset-x-[-12%] top-[-6%] grid origin-top grid-cols-3 gap-2 will-change-transform sm:gap-3"
        style={{
          // Same order GSAP writes (rotate, then rotateX), so hydration doesn't jump.
          transform: `rotate(${TILT.rotateZ}deg) rotateX(${TILT.rotateX}deg) scale(${TILT.scale})`,
        }}
      >
        {screens.map((src) => (
          <div
            key={src}
            className="relative aspect-[16/10] overflow-hidden rounded-lg border border-border-subtle bg-surface-sunken shadow-md"
          >
            <Image
              src={src}
              alt=""
              fill
              sizes="(min-width: 1024px) 40vw, 50vw"
              className="object-cover object-top"
            />
          </div>
        ))}
      </div>
      {/* Fade the wall into the card at the bottom edge. */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-surface-elevated to-transparent" />
    </div>
  )
}
