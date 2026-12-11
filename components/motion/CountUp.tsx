"use client"

import { useEffect, useRef } from "react"
import { animate, useInView, useReducedMotion } from "motion/react"

type Props = {
  /** Any string with a number in it: "8+", "+3 ans", "99.9%", "7 jours". */
  value: string
  duration?: number
  className?: string
}

const NUMBER = /\d+(?:[.,]\d+)?/

/** Splits "+3 ans" into a formatter around its first number. */
const parse = (value: string) => {
  const match = NUMBER.exec(value)
  if (!match) return null

  const raw = match[0]
  const before = value.slice(0, match.index)
  const after = value.slice(match.index + raw.length)
  const separator = raw.includes(",") ? "," : "."
  const decimals = raw.split(/[.,]/)[1]?.length ?? 0

  return {
    target: parseFloat(raw.replace(",", ".")),
    format: (n: number) =>
      `${before}${n.toFixed(decimals).replace(".", separator)}${after}`,
  }
}

/**
 * Counts the first number of `value` up from 0 when it enters the viewport.
 * The server renders the final value, so the text is correct without JS.
 */
export default function CountUp({ value, duration = 1.6, className }: Props) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.6 })
  const reduce = useReducedMotion()
  const readBeforeJs = useRef(false)

  useEffect(() => {
    const node = ref.current
    const parsed = parse(value)
    if (!node || !parsed || reduce || readBeforeJs.current) return

    if (!inView) {
      const { top, bottom } = node.getBoundingClientRect()
      if (top < window.innerHeight && bottom > 0) {
        // Already on screen when the JS loads: do not take the value back to 0.
        readBeforeJs.current = true
      } else {
        // Not seen yet: show 0 so the count-up does not flash the final value first.
        node.textContent = parsed.format(0)
      }
      return
    }

    const controls = animate(0, parsed.target, {
      duration,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (n) => {
        node.textContent = parsed.format(n)
      },
    })
    return () => controls.stop()
  }, [inView, reduce, value, duration])

  return (
    <span ref={ref} className={className}>
      {value}
    </span>
  )
}
