"use client"

import { StarsIcon, File } from "lucide-react"
import { useLocale, useTranslations } from "next-intl"
import * as m from "motion/react-m"
import { Reveal, RevealGroup, RevealItem } from "./motion/Reveal"
import SplitWords from "./motion/SplitWords"
import CountUp from "./motion/CountUp"

const badgeLayout = [
  {
    position: "-top-6 left-10",
    animation: "animate-float",
  },
  {
    position: "top-1/2 right-2 -translate-y-1/2 sm:-right-8",
    animation: "animate-float-delay",
  },
  {
    position: "right-4 bottom-2 sm:right-12 sm:-bottom-6",
    animation: "animate-float-slow",
  },
]

const About = () => {
  const t = useTranslations("About")
  const locale = useLocale()
  const badgeLabels = t.raw("badges") as string[]
  const badges = badgeLayout.map((badge, index) => ({
    ...badge,
    label: badgeLabels[index] ?? "",
  }))
  const cvHref =
    locale === "fr" ? "/me/Elvis-Resume-fr.pdf" : "/me/Elvis-Resume-en.pdf"

  return (
    <section
      className="bg-background-light dark:bg-background-dark overflow-x-clip py-24"
      id="about"
    >
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid items-center gap-26 md:grid-cols-2 md:gap-16">
          <RevealGroup className="space-y-6" stagger={0.1}>
            <RevealItem>
              <h2 className="text-primary text-sm font-bold tracking-widest uppercase">
                {t("sectionLabel")}
              </h2>
            </RevealItem>
            <h3 className="text-foreground-light/90 dark:text-foreground-dark/90 relative text-3xl leading-tight font-black md:text-4xl">
              <SplitWords text={t("titlePrefix")} />{" "}
              <m.span
                initial={{ scale: 0.9, rotate: 0 }}
                whileInView={{ scale: 1, rotate: 3 }}
                viewport={{ once: true, amount: 0.8 }}
                transition={{
                  type: "spring",
                  stiffness: 260,
                  damping: 12,
                  delay: 0.35,
                }}
                whileHover={{ rotate: -3, scale: 1.08 }}
                className="text-primary relative inline-block border bg-clip-text px-1 font-black shadow-[0_0_10px_rgba(34,197,94,0.7)]"
              >
                {t("titleName")}
                <StarsIcon className="animate-spin-slow absolute -top-3 -right-3 h-7 w-7 text-amber-400" />
              </m.span>{" "}
              <SplitWords text={t("titleSuffix")} delay={0.45} />
            </h3>
            <RevealItem>
              <p className="text-foreground-light/80 dark:text-foreground-dark/80 text-md leading-relaxed">
                {t("description")}
              </p>
            </RevealItem>

            <RevealItem className="flex items-center gap-8 pt-4 md:gap-10">
              <div className="hover:border-primary/50 rounded-xl border border-slate-800 bg-slate-900/90 p-4 transition-all duration-300 hover:-translate-y-1">
                <CountUp
                  value="8+"
                  className="text-primary text-xl font-black md:text-2xl"
                />
                <p className="mt-1 text-xs font-medium text-slate-500 md:text-sm">
                  {t("statsLabel")}
                </p>
              </div>
              <a
                className="btn-shine group border-primary text-primary hover:bg-primary/10 inline-flex cursor-pointer items-center justify-center space-x-2 rounded-lg border-2 p-4 text-xs font-bold transition-all hover:-translate-y-1 active:scale-95 md:text-sm"
                href={cvHref}
                download
              >
                <File className="h-6 w-6 transition-transform duration-300 group-hover:-rotate-12" />
                <span>{t("cvButton")}</span>
              </a>
            </RevealItem>
          </RevealGroup>

          <div className="relative">
            <Reveal
              direction="right"
              distance={24}
              scale={0.94}
              duration={0.9}
              className="bg-primary/10 border-primary/10 relative rounded-3xl border p-8"
            >
              <div className="bg-background-dark aspect-video overflow-hidden rounded-xl shadow-2xl">
                <video
                  className="h-full w-full object-cover opacity-80"
                  autoPlay
                  muted
                  loop
                  playsInline
                  poster="/me/demos-poster.webp"
                >
                  <source src="/me/demos.webm" type="video/webm" />
                  {/* Secours pour les anciens iPhone, qui ne lisent pas le WebM */}
                  <source src="/me/demos.mp4" type="video/mp4" />
                </video>
              </div>
            </Reveal>

            {badges.map((badge, index) => (
              <m.div
                key={index}
                initial={{ scale: 0.8 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{
                  type: "spring",
                  stiffness: 300,
                  damping: 16,
                  delay: 0.6 + index * 0.15,
                }}
                className={`absolute ${badge.position}`}
              >
                <div
                  className={`${badge.animation} hover:border-primary/60 rounded-2xl border border-slate-700 bg-slate-900/90 px-4 py-3 shadow-xl backdrop-blur-md transition-colors`}
                >
                  <p className="text-xs font-semibold text-white">
                    {badge.label}
                  </p>
                </div>
              </m.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
