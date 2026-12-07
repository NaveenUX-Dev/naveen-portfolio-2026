"use client"

import { motion, useReducedMotion } from "motion/react"
import type { ReactNode } from "react"

interface StaggerProps {
  children: ReactNode
  /** Seconds between each direct child's entrance. */
  step?: number
  className?: string
}

/** Wrap a list; each direct child should be a <StaggerItem>. */
export function Stagger({ children, step = 0.08, className }: StaggerProps) {
  const reduceMotion = useReducedMotion()

  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-64px" }}
      variants={{
        hidden: {},
        visible: {
          transition: { staggerChildren: reduceMotion ? 0 : step },
        },
      }}
    >
      {children}
    </motion.div>
  )
}

export function StaggerItem({
  children,
  className,
}: {
  children: ReactNode
  className?: string
}) {
  const reduceMotion = useReducedMotion()

  return (
    <motion.div
      className={className}
      variants={{
        // Movement only, never opacity: the work stays visible in the server
        // HTML even if JavaScript is slow or blocked.
        hidden: { y: reduceMotion ? 0 : 16 },
        visible: {
          y: 0,
          transition: {
            duration: reduceMotion ? 0 : 0.6,
            ease: [0.16, 1, 0.3, 1],
          },
        },
      }}
    >
      {children}
    </motion.div>
  )
}
