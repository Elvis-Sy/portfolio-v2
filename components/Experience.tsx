"use client"

import { useRef } from "react"
import { useTranslations } from "next-intl"
import * as m from "motion/react-m"
import { useScroll, useSpring, useTransform, type Variants } from "motion/react"
import { Reveal, EASE_OUT } from "./motion/Reveal"
import SplitWords from "./motion/SplitWords"
import { trackSpotlight } from "@/lib/spotlight"

type ExperienceItem = {
  id: string
  title: string
  company: string
  date: string
  bullets: string[]
}

const cardVariants = (fromRight: boolean): Variants => ({
  hidden: { opacity: 0, x: fromRight ? 70 : -70, rotate: fromRight ? 2 : -2 },
  show: {
    opacity: 1,
    x: 0,
    rotate: 0,
    transition: {
      duration: 0.8,
      ease: EASE_OUT,
      delayChildren: 0.35,
      staggerChildren: 0.1,
    },
  },
})

const bulletVariants: Variants = {
  hidden: { opacity: 0, y: 8 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
}

const Experience = () => {
  const t = useTranslations("Experience")
  const experiences = t.raw("items") as ExperienceItem[]
  const listRef = useRef<HTMLDivElement>(null)

  // The timeline line fills as the list crosses the middle of the screen.
  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ["start 65%", "end 55%"],
  })
  const lineScale = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 25,
    restDelta: 0.001,
  })
  const headTop = useTransform(lineScale, (v) => `${v * 100}%`)
  const headOpacity = useTransform(lineScale, [0, 0.02, 0.97, 1], [0, 1, 1, 0])

  return (
    <section
      className="pattern-section relative overflow-hidden py-24"
      id="experience"
    >
      <div className="from-background-light dark:from-background-dark absolute top-0 right-0 left-0 z-10 h-32 bg-linear-to-b to-transparent"></div>
      <div className="relative z-20 mx-auto max-w-6xl px-6">
        <div className="mb-16 space-y-4 text-center">
          <Reveal distance={16}>
            <h2 className="text-primary text-sm font-bold tracking-widest uppercase">
              {t("sectionLabel")}
            </h2>
          </Reveal>
          <h3 className="text-foreground-light/90 dark:text-foreground-dark/90 text-3xl font-black md:text-5xl">
            <SplitWords text={t("sectionTitle")} delay={0.1} />
          </h3>
        </div>

        <div ref={listRef} className="relative space-y-12">
          {/* Timeline track + animated fill */}
          <div
            aria-hidden
            className="absolute inset-y-0 left-5 w-0.5 -translate-x-px bg-slate-400/20 md:left-1/2 md:translate-x-0"
          />
          <m.div
            aria-hidden
            style={{ scaleY: lineScale }}
            className="from-primary absolute inset-y-0 left-5 w-0.5 origin-top -translate-x-px bg-linear-to-b via-emerald-400 to-transparent md:left-1/2 md:translate-x-0"
          />
          <m.span
            aria-hidden
            style={{ top: headTop, opacity: headOpacity }}
            className="bg-primary absolute left-5 z-0 size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full shadow-[0_0_14px_4px_rgba(16,185,129,0.6)] md:left-1/2"
          />

          {experiences.map((exp, index) => {
            // Odd rows (1st, 3rd…) are reversed on desktop, so their card sits on the right.
            const fromRight = index % 2 === 0
            return (
              <div
                key={exp.id}
                className="group relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse"
              >
                <m.div
                  initial={{ scale: 0, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true, amount: 1 }}
                  transition={{
                    type: "spring",
                    stiffness: 300,
                    damping: 14,
                    delay: 0.15,
                  }}
                  className="border-primary/40 bg-background-light dark:bg-background-dark text-primary group-hover:border-primary z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 transition-colors md:absolute md:top-1/2 md:left-1/2 md:-translate-x-1/2 md:-translate-y-1/2"
                >
                  <span className="bg-primary/60 group-hover:bg-primary size-3 rounded-full transition-all duration-300 group-hover:scale-125 group-hover:shadow-[0_0_12px_rgba(16,185,129,0.9)]"></span>
                </m.div>

                <m.div
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true, amount: 0.35 }}
                  variants={cardVariants(fromRight)}
                  onPointerMove={trackSpotlight}
                  className="spotlight group-hover:border-primary/50 w-[calc(100%-4rem)] rounded-2xl border border-slate-700/50 bg-slate-900/80 p-6 shadow-xl backdrop-blur-md transition-[border-color,box-shadow,translate] duration-300 group-hover:-translate-y-1 group-hover:shadow-[0_20px_50px_-20px_rgba(16,185,129,0.45)] md:w-[calc(50%-2.5rem)]"
                >
                  <div className="mb-2 flex flex-col justify-between gap-2 md:flex-row md:items-center">
                    <h4 className="text-lg font-bold text-white">
                      {exp.title}
                    </h4>
                    <time className="text-primary bg-primary/10 rounded px-2 py-1 text-xs font-bold tracking-wider uppercase">
                      {exp.date}
                    </time>
                  </div>
                  <p className="mb-4 text-sm font-semibold text-emerald-400">
                    {exp.company}
                  </p>
                  <ul className="space-y-2 text-sm text-slate-300">
                    {exp.bullets.map((b, i) => (
                      <m.li
                        key={i}
                        variants={bulletVariants}
                        className="flex gap-2"
                      >
                        <span className="text-primary">•</span> {b}
                      </m.li>
                    ))}
                  </ul>
                </m.div>
              </div>
            )
          })}
        </div>
      </div>
      <div className="from-background-light dark:from-background-dark absolute right-0 bottom-0 left-0 z-10 h-32 bg-linear-to-t to-transparent"></div>
    </section>
  )
}

export default Experience
