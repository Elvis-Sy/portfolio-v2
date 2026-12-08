"use client"

import type { CSSProperties } from "react"
import * as m from "motion/react-m"
import type { Variants } from "motion/react"
import { EASE_OUT, entranceTrigger, staggerVariants } from "./Reveal"

type Props = {
  text: string
  className?: string
  /** Class / style applied to every word (e.g. a gradient, which must sit on the word itself). */
  wordClassName?: string
  wordStyle?: CSSProperties
  delay?: number
  stagger?: number
  onMount?: boolean
}

const WORD: Variants = {
  hidden: { y: "110%", rotate: 4 },
  show: { y: "0%", rotate: 0, transition: { duration: 0.8, ease: EASE_OUT } },
}

const VIEWPORT = { once: true, amount: 0.5 }

/**
 * Masked word-by-word reveal. Screen readers get the plain sentence,
 * the animated copy is aria-hidden.
 */
export default function SplitWords({
  text,
  className,
  wordClassName = "",
  wordStyle,
  delay = 0,
  stagger = 0.06,
  onMount = false,
}: Props) {
  const words = text.split(" ").filter(Boolean)

  return (
    <m.span
      className={className}
      {...entranceTrigger(onMount, VIEWPORT)}
      variants={staggerVariants(stagger, delay)}
    >
      <span className="sr-only">{text}</span>
      {words.map((w, i) => (
        <span
          key={i}
          aria-hidden
          className="-mb-[0.12em] inline-block overflow-hidden pb-[0.12em] align-bottom"
        >
          <m.span
            className={`inline-block origin-bottom-left ${wordClassName}`}
            style={wordStyle}
            variants={WORD}
          >
            {w}
          </m.span>
          {i < words.length - 1 && " "}
        </span>
      ))}
    </m.span>
  )
}
