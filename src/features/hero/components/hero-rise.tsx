"use client"

import type { ReactNode } from "react"
import { motion, useReducedMotion } from "motion/react"

/** Content enters from just below, already visible: nothing waits on JS. */
export function HeroRise({
  children,
  order,
  className,
}: {
  children: ReactNode
  order: number
  className?: string
}) {
  const reduce = useReducedMotion()

  return (
    <motion.div
      className={className}
      initial={reduce ? false : { y: 14 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.9, delay: order * 0.07, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  )
}
