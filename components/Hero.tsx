"use client"

import { useRef } from "react"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import Typewriter from "typewriter-effect"
import Image from "next/image"
import { useTranslations } from "next-intl"
import * as m from "motion/react-m"
import { useScroll, useSpring, useTransform } from "motion/react"
import { RevealGroup, RevealItem, EASE_OUT } from "./motion/Reveal"
import SplitWords from "./motion/SplitWords"
import { trackSpotlight } from "@/lib/spotlight"

const GRADIENT =
  "from-primary bg-linear-to-r to-emerald-400 bg-clip-text text-transparent"

const Hero = () => {
  const t = useTranslations("Hero")
  const typewriterStrings = t.raw("typewriter") as string[]
  const sectionRef = useRef<HTMLElement>(null)

  // Parallax: the portrait drifts slower than the page, the badge faster.
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  })
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })
  const imageY = useTransform(progress, [0, 1], [0, 120])
  const badgeY = useTransform(progress, [0, 1], [0, -60])
  const contentY = useTransform(progress, [0, 1], [0, 60])
  const contentOpacity = useTransform(progress, [0, 0.8], [1, 0])

  return (
    <section
      ref={sectionRef}
      onPointerMove={trackSpotlight}
      className="pattern-section spotlight relative flex min-h-screen items-center overflow-hidden py-24 pt-20"
      id="home"
    >
      <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-12 px-6 md:grid-cols-2">
        {/* LEFT */}
        <m.div
          style={{ y: contentY, opacity: contentOpacity }}
          className="order-2 md:order-1"
        >
          <RevealGroup
            onMount
            stagger={0.12}
            delay={0.25}
            className="space-y-8"
          >
            {/* STATUS */}
            <RevealItem distance={16} blur>
              <div className="bg-primary/10 border-primary/20 text-primary inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-bold tracking-widest uppercase">
                <span className="relative flex h-2 w-2">
                  <span className="bg-primary absolute inline-flex h-full w-full animate-ping rounded-full opacity-75"></span>
                  <span className="bg-primary relative inline-flex h-2 w-2 rounded-full"></span>
                </span>
                {t("status")}
              </div>
            </RevealItem>

            {/* TITLE */}
            <h1 className="text-foreground-light/90 dark:text-foreground-dark text-4xl leading-[1.1] font-black tracking-tight md:text-5xl">
              <SplitWords onMount delay={0.35} text={t("titlePrefix")} />{" "}
              <SplitWords
                onMount
                delay={0.5}
                text={t("titleHighlight")}
                wordClassName={GRADIENT}
              />{" "}
              <SplitWords onMount delay={0.6} text={t("titleSuffix")} />
            </h1>

            {/* TYPEWRITER MIS EN AVANT */}
            <RevealItem blur scale={0.96}>
              <div className="relative">
                <div className="border-primary/20 bg-background-light/60 dark:bg-background-dark/60 rounded-xl border px-6 py-4 text-xl font-bold backdrop-blur-md md:text-2xl">
                  <div className={GRADIENT}>
                    <Typewriter
                      options={{
                        strings: [...typewriterStrings],
                        autoStart: true,
                        loop: true,
                        cursor: " <",
                        delay: 120,
                        cursorClassName: "text-primary",
                        deleteSpeed: 70,
                      }}
                    />
                  </div>
                </div>
              </div>
            </RevealItem>

            {/* BUTTONS */}
            <RevealItem>
              <div className="flex flex-wrap gap-6">
                <Link
                  className="btn-shine bg-primary shadow-primary/30 hover:shadow-primary/40 group flex items-center gap-2 rounded-xl px-8 py-4 font-bold text-white shadow-sm transition-all hover:-translate-y-1 hover:shadow-xl"
                  href="#projects"
                >
                  {t("projectsButton")}
                  <ArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
                </Link>

                <Link
                  className="hover:border-primary/60 rounded-xl border border-slate-700 bg-slate-800 px-8 py-4 font-bold text-white backdrop-blur-sm transition-all hover:-translate-y-1 hover:bg-slate-700"
                  href="#contact"
                >
                  {t("contactButton")}
                </Link>
              </div>
            </RevealItem>
          </RevealGroup>
        </m.div>

        {/* RIGHT IMAGE */}
        <div className="relative order-1 md:order-2">
          <m.div
            style={{ y: imageY }}
            className="relative mx-auto aspect-square w-full max-w-md"
          >
            <m.div
              initial={{ opacity: 0, rotate: 0, scale: 0.8 }}
              animate={{ opacity: 0.1, rotate: 6, scale: 1 }}
              transition={{ duration: 1.2, ease: EASE_OUT, delay: 0.2 }}
              className="bg-primary/20 absolute inset-0 rounded-4xl"
            />

            <m.div
              initial={{ opacity: 0, rotate: 8, scale: 0.85, y: 40 }}
              animate={{ opacity: 1, rotate: -3, scale: 1, y: 0 }}
              transition={{
                type: "spring",
                stiffness: 70,
                damping: 14,
                delay: 0.1,
              }}
              whileHover={{ rotate: 0, scale: 1.02 }}
              className="bg-background-light dark:bg-background-dark absolute inset-0 overflow-hidden rounded-4xl border border-slate-200 shadow-2xl dark:border-slate-800"
            >
              <Image
                alt={t("altPortrait")}
                fill
                className="object-cover transition-all duration-700 hover:grayscale md:grayscale-0"
                src="/me/profile.png"
                priority
              />
            </m.div>

            <m.div
              style={{ y: badgeY }}
              initial={{ opacity: 0, scale: 0.6, x: 30 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              transition={{
                type: "spring",
                stiffness: 260,
                damping: 18,
                delay: 1,
              }}
              className="absolute right-2 bottom-2 rounded-2xl border border-slate-800 bg-slate-900 p-4 shadow-2xl sm:-right-6 sm:-bottom-6"
            >
              <div className="flex items-center gap-4">
                <div className="bg-primary/10 text-primary rounded-lg p-2">
                  <span className="material-symbols-outlined">
                    {t("verified")}
                  </span>
                </div>
                <div>
                  <p className="text-xs font-medium text-slate-500">
                    {t("experienceLabel")}
                  </p>
                  <p className="text-sm font-bold text-white">
                    {t("experienceValue")}
                  </p>
                </div>
              </div>
            </m.div>
          </m.div>
        </div>
      </div>

      <div className="from-background-light dark:from-background-dark absolute right-0 bottom-0 left-0 h-32 bg-linear-to-t to-transparent"></div>
    </section>
  )
}

export default Hero
