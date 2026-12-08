"use client"

import { Terminal } from "lucide-react"
import { useTranslations } from "next-intl"
import { Reveal } from "./motion/Reveal"

const Footer = () => {
  const t = useTranslations("Footer")
  const year = new Date().getFullYear()

  return (
    <footer className="dark:bg-background-dark border-t border-slate-200 bg-[#f0f3f3] py-12 dark:border-slate-800">
      <Reveal
        distance={20}
        viewport={{ once: true, amount: 0 }}
        className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-6 md:flex-row"
      >
        <div className="flex items-center gap-2">
          <div className="bg-primary flex size-6 items-center justify-center rounded text-white">
            <Terminal />
          </div>
          <span className="text-foreground-light dark:text-foreground-dark font-bold tracking-tight uppercase">
            ES
          </span>
        </div>
        <p className="text-foreground-light/80 dark:text-foreground-dark/80 text-sm">
          {t("copyright", { year })}
        </p>
      </Reveal>
    </footer>
  )
}

export default Footer
