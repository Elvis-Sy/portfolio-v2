"use client"

import * as m from "motion/react-m"
import { useScroll, useSpring } from "motion/react"

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 30,
    restDelta: 0.001,
  })

  return (
    <m.div
      aria-hidden
      style={{ scaleX }}
      className="from-primary fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-linear-to-r via-emerald-400 to-teal-300 shadow-[0_0_12px_rgba(16,185,129,0.7)]"
    />
  )
}
