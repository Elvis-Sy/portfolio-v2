"use client"

import { LazyMotion, MotionConfig, domMax } from "motion/react"

// LazyMotion + `m` components keep the animation bundle small.
// reducedMotion="user" drops transform animations for people who ask the OS for less motion.
export default function MotionProvider({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <LazyMotion features={domMax} strict>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LazyMotion>
  )
}
