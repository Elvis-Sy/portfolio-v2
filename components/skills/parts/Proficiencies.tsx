"use client"

import { Layers, Code, Database, Box, type LucideIcon } from "lucide-react"
import { useTranslations } from "next-intl"
import * as m from "motion/react-m"
import { RevealGroup, RevealItem } from "../../motion/Reveal"
import SplitWords from "../../motion/SplitWords"

type Category = {
  id: string
  title: string
  items: string[]
}

const iconById: Record<string, LucideIcon> = {
  languages: Code,
  frameworks: Layers,
  databases: Database,
  tools: Box,
}

const Proficiencies = () => {
  const t = useTranslations("Proficiencies")
  const categories = t.raw("categories") as Category[]

  return (
    <div className="relative my-12 overflow-hidden bg-slate-900 py-12">
      <div
        aria-hidden
        className="animate-aurora bg-primary/10 pointer-events-none absolute -top-20 left-1/4 size-96 rounded-full blur-[120px]"
      />
      <div className="relative mx-auto max-w-7xl px-6">
        <div className="mb-16 space-y-4 text-center">
          <h3 className="text-3xl font-black text-white md:text-5xl">
            <SplitWords text={t("sectionTitle")} />
          </h3>
        </div>

        <RevealGroup
          className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4"
          stagger={0.15}
        >
          {categories.map((cat) => {
            const Icon = iconById[cat.id] ?? Code
            return (
              <RevealItem key={cat.id} className="group/cat space-y-6">
                <div className="flex items-center gap-3">
                  <Icon className="text-primary transition-transform duration-500 group-hover/cat:scale-110 group-hover/cat:rotate-12" />
                  <h5 className="text-lg font-bold tracking-wider text-slate-300 uppercase">
                    {cat.title}
                  </h5>
                </div>
                <m.div
                  className="flex flex-wrap gap-2"
                  variants={{
                    hidden: {},
                    show: {
                      transition: { staggerChildren: 0.05, delayChildren: 0.2 },
                    },
                  }}
                >
                  {cat.items.map((it) => (
                    <m.span
                      key={it}
                      variants={{
                        hidden: { opacity: 0, scale: 0.6, y: 10 },
                        show: {
                          opacity: 1,
                          scale: 1,
                          y: 0,
                          transition: {
                            type: "spring",
                            stiffness: 320,
                            damping: 20,
                          },
                        },
                      }}
                      className="border-primary/30 bg-primary/5 hover:border-primary hover:bg-primary/15 flex cursor-default items-center gap-2 rounded-lg border px-3 py-1.5 text-sm font-medium text-slate-300 transition-[background-color,border-color,color,translate] duration-200 hover:-translate-y-0.5 hover:text-white"
                    >
                      <span className="bg-primary h-1.5 w-1.5 rounded-full"></span>
                      {it}
                    </m.span>
                  ))}
                </m.div>
              </RevealItem>
            )
          })}
        </RevealGroup>
      </div>
    </div>
  )
}

export default Proficiencies
