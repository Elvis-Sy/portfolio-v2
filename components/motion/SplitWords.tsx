"use client"

import { Fragment } from "react"
import * as m from "motion/react-m"
import type { Variants } from "motion/react"
import { EASE_OUT, entranceTrigger, staggerVariants } from "./Reveal"

type Props = {
  text: string
  className?: string
  /** Class applied to every word (e.g. a gradient, which must sit on the word itself). */
  wordClassName?: string
  delay?: number
  stagger?: number
  onMount?: boolean
}

// Words stay readable in the hidden state, see revealVariants in ./Reveal.
const WORD: Variants = {
  hidden: { y: "35%" },
  show: { y: "0%", transition: { duration: 0.8, ease: EASE_OUT } },
}

const VIEWPORT = { once: true, amount: 0.5 }

/**
 * Word-by-word reveal. Screen readers get the plain sentence,
 * the animated copy is aria-hidden.
 */
export default function SplitWords({
  text,
  className,
  wordClassName = "",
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
        <Fragment key={i}>
          {i > 0 && " "}
          <m.span
            aria-hidden
            className={`inline-block ${wordClassName}`}
            variants={WORD}
          >
            {w}
          </m.span>
        </Fragment>
      ))}
    </m.span>
  )
}
