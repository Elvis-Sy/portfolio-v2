"use client"

import * as m from "motion/react-m"
import type { HTMLMotionProps, Variants } from "motion/react"

export const EASE_OUT = [0.22, 1, 0.36, 1] as const

const VIEWPORT = { once: true, amount: 0.2, margin: "0px 0px -8% 0px" } as const

/** Props that start a variant animation either on mount or when scrolled into view. */
export const entranceTrigger = (
  onMount: boolean,
  viewport: object = VIEWPORT
) =>
  onMount
    ? ({ initial: "hidden", animate: "show" } as const)
    : ({ initial: "hidden", whileInView: "show", viewport } as const)

/** Container variants that only orchestrate the timing of their children. */
export const staggerVariants = (stagger: number, delay = 0): Variants => ({
  hidden: {},
  show: { transition: { staggerChildren: stagger, delayChildren: delay } },
})

type RevealOptions = {
  direction?: "up" | "left" | "right"
  distance?: number
  blur?: boolean
  scale?: number
  duration?: number
  delay?: number
}

const revealVariants = ({
  direction = "up",
  distance = 32,
  blur = false,
  scale = 1,
  duration = 0.7,
  delay = 0,
}: RevealOptions): Variants => ({
  hidden: {
    opacity: 0,
    x: direction === "left" ? -distance : direction === "right" ? distance : 0,
    y: direction === "up" ? distance : 0,
    scale,
    ...(blur && { filter: "blur(10px)" }),
  },
  show: {
    opacity: 1,
    x: 0,
    y: 0,
    scale: 1,
    ...(blur && {
      filter: "blur(0px)",
      // A leftover `filter` would disable `backdrop-filter` on every descendant.
      transitionEnd: { filter: "none" },
    }),
    transition: { duration, delay, ease: EASE_OUT },
  },
})

type RevealProps = HTMLMotionProps<"div"> & RevealOptions

const splitOptions = ({
  direction,
  distance,
  blur,
  scale,
  duration,
  delay,
  ...rest
}: RevealProps) => ({
  variants: revealVariants({
    direction,
    distance,
    blur,
    scale,
    duration,
    delay,
  }),
  rest,
})

/** Fades and slides its content in once, when it scrolls into view. */
export function Reveal(props: RevealProps) {
  const { variants, rest } = splitOptions(props)
  return <m.div {...entranceTrigger(false)} variants={variants} {...rest} />
}

/** Animated child of a <RevealGroup>: it inherits the group's trigger and stagger. */
export function RevealItem(props: RevealProps) {
  const { variants, rest } = splitOptions(props)
  return <m.div variants={variants} {...rest} />
}

type GroupProps = HTMLMotionProps<"div"> & {
  stagger?: number
  delay?: number
  /** Animate on mount instead of waiting for the viewport (above-the-fold content). */
  onMount?: boolean
}

/** Staggers the entrance of its <RevealItem> children. */
export function RevealGroup({
  stagger = 0.08,
  delay = 0,
  onMount = false,
  ...props
}: GroupProps) {
  return (
    <m.div
      {...entranceTrigger(onMount)}
      variants={staggerVariants(stagger, delay)}
      {...props}
    />
  )
}
