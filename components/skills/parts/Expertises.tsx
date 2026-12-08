"use client"

import {
  Terminal,
  Database,
  Cloud,
  PencilRulerIcon,
  type LucideIcon,
} from "lucide-react"
import { useTranslations } from "next-intl"
import { Reveal, RevealGroup, RevealItem } from "../../motion/Reveal"
import SplitWords from "../../motion/SplitWords"
import { trackSpotlight } from "@/lib/spotlight"

type Expertise = {
  id: string
  title: string
  desc: string
}

const iconById: Record<string, LucideIcon> = {
  frontend: Terminal,
  backend: Database,
  cloud: Cloud,
  design: PencilRulerIcon,
}

const Expertises = () => {
  const t = useTranslations("Expertises")
  const expertises = t.raw("items") as Expertise[]

  return (
    <div className="bg-background-light dark:bg-background-dark">
      <div className="relative z-10 mx-auto max-w-7xl px-6">
        <div className="mb-10 space-y-4 text-center">
          <h3 className="text-foreground-light/90 dark:text-foreground-dark text-3xl font-black md:text-5xl">
            <SplitWords text={t("sectionTitle")} />
          </h3>
          <Reveal delay={0.2}>
            <p className="text-foreground-light/80 dark:text-foreground-dark/80 mx-auto max-w-2xl text-lg leading-relaxed">
              {t("sectionDesc")}
            </p>
          </Reveal>
        </div>
        <RevealGroup
          className="grid grid-cols-1 gap-6 md:grid-cols-4"
          stagger={0.12}
        >
          {expertises.map((e) => {
            const Icon = iconById[e.id] ?? Terminal
            return (
              <RevealItem
                key={e.id}
                distance={48}
                scale={0.95}
                onPointerMove={trackSpotlight}
                className="spotlight group hover:border-primary hover:shadow-primary/10 rounded-2xl border border-slate-300 p-8 text-center shadow-sm transition-[border-color,box-shadow,translate] duration-300 hover:-translate-y-2 hover:shadow-2xl dark:border-slate-700"
              >
                <div className="group-hover:bg-primary group-hover:shadow-primary/40 mx-auto mb-6 flex size-16 items-center justify-center rounded-xl bg-slate-800 text-white transition-all duration-500 group-hover:rotate-[8deg] group-hover:shadow-lg">
                  <Icon className="transition-transform duration-500 group-hover:scale-110" />
                </div>
                <h4 className="text-foreground-light/90 dark:text-foreground-dark/90 mb-2 text-lg font-bold">
                  {e.title}
                </h4>
                <p className="text-foreground-light/80 dark:text-foreground-dark/80 text-sm">
                  {e.desc}
                </p>
              </RevealItem>
            )
          })}
        </RevealGroup>
      </div>
    </div>
  )
}

export default Expertises
