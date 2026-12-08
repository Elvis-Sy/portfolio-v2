"use client"

import { useEffect, useState } from "react"
import { Terminal, Menu, X } from "lucide-react"
import Link from "next/link"
import * as m from "motion/react-m"
import { AnimatePresence, useMotionValueEvent, useScroll } from "motion/react"
import SwitchTheme from "./ui/SwitchTheme"
import LangageSwitcher from "./ui/LangageSwitcher"
import { useTranslations } from "next-intl"
import { EASE_OUT } from "./motion/Reveal"

const links = [
  { key: "home", href: "#home" },
  { key: "about", href: "#about" },
  { key: "experience", href: "#experience" },
  { key: "skills", href: "#skills" },
  { key: "projects", href: "#projects" },
]

const SECTION_IDS = [...links.map((l) => l.href.slice(1)), "contact"]

/** Tracks which section sits in the middle band of the viewport. */
const useActiveSection = () => {
  const [active, setActive] = useState("home")

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id)
        })
      },
      { rootMargin: "-45% 0px -50% 0px" }
    )
    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [])

  return active
}

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const active = useActiveSection()
  const t = useTranslations("Navbar")
  const { scrollY } = useScroll()

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0
    setScrolled(y > 24)
    setHidden(!isOpen && y > prev && y > 160)
  })

  return (
    <m.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: hidden ? -80 : 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: EASE_OUT }}
      className={`text-foreground-light dark:text-foreground-dark fixed top-0 right-0 left-0 z-50 border-b backdrop-blur-md transition-[background-color,border-color,box-shadow] duration-300 ${
        scrolled
          ? "bg-background-light/80 dark:bg-background-dark/80 border-slate-200/70 shadow-[0_8px_30px_-12px_rgba(2,6,23,0.25)] dark:border-slate-800"
          : "border-transparent bg-transparent"
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        <Link
          href="#home"
          className="group flex cursor-pointer items-center gap-2"
        >
          <m.div
            whileHover={{ rotate: -12, scale: 1.08 }}
            transition={{ type: "spring", stiffness: 400, damping: 15 }}
            className="bg-primary shadow-primary/40 flex size-8 items-center justify-center rounded text-white shadow-md"
          >
            <Terminal size={18} />
          </m.div>
          <span className="text-xl font-bold tracking-tight">ES</span>
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          <ul className="flex items-center gap-1">
            {links.map((link) => {
              const isActive = active === link.href.slice(1)
              return (
                <li key={link.key} className="relative">
                  <Link
                    className={`relative block px-3 py-2 text-sm font-medium transition-colors ${
                      isActive ? "text-primary" : "hover:text-primary"
                    }`}
                    href={link.href}
                    aria-current={isActive ? "true" : undefined}
                  >
                    {t(`links.${link.key}`)}
                  </Link>
                  {isActive && (
                    <m.span
                      layoutId="nav-active"
                      className="bg-primary absolute inset-x-3 -bottom-px h-0.5 rounded-full shadow-[0_0_10px_rgba(16,185,129,0.8)]"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 30,
                      }}
                    />
                  )}
                </li>
              )
            })}
          </ul>
          <div className="h-5 w-px bg-slate-300/70 dark:bg-slate-700/70" />
          <div className="flex items-center gap-6">
            <LangageSwitcher />
            <SwitchTheme />
          </div>
          <div className="h-5 w-px bg-slate-300/70 dark:bg-slate-700/70" />
          <Link
            href="#contact"
            className="btn-shine bg-primary shadow-primary/20 rounded-lg px-5 py-2 text-sm font-bold text-white shadow-lg transition-all hover:-translate-y-0.5 hover:brightness-110 active:scale-95"
          >
            {t("contactCta")}
          </Link>
        </div>

        {/* Burger Button (Mobile) */}
        <div className="flex items-center gap-4 md:hidden">
          <div className="flex items-center gap-6">
            <LangageSwitcher />
            <SwitchTheme />
          </div>
          <div className="h-5 w-px bg-slate-300/70 dark:bg-slate-700/70" />
          <button
            className="p-2 text-slate-600 transition-colors dark:text-slate-300"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
            aria-expanded={isOpen}
          >
            <AnimatePresence mode="wait" initial={false}>
              <m.span
                key={isOpen ? "close" : "open"}
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="block"
              >
                {isOpen ? <X size={24} /> : <Menu size={24} />}
              </m.span>
            </AnimatePresence>
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <m.div
            key="mobile-menu"
            initial={{ opacity: 0, y: -16, clipPath: "inset(0 0 100% 0)" }}
            animate={{ opacity: 1, y: 0, clipPath: "inset(0 0 0% 0)" }}
            exit={{ opacity: 0, y: -16, clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.4, ease: EASE_OUT }}
            className="bg-background-light dark:bg-background-dark fixed inset-x-0 top-16 border-b border-slate-200 p-6 md:hidden dark:border-slate-800"
          >
            <m.div
              className="flex flex-col gap-5"
              initial="hidden"
              animate="show"
              variants={{
                hidden: {},
                show: {
                  transition: { staggerChildren: 0.06, delayChildren: 0.1 },
                },
              }}
            >
              {links.map((link) => (
                <m.div
                  key={link.key}
                  variants={{
                    hidden: { opacity: 0, x: -20 },
                    show: { opacity: 1, x: 0 },
                  }}
                >
                  <Link
                    href={link.href}
                    className={`text-base font-medium transition-colors ${
                      active === link.href.slice(1)
                        ? "text-primary"
                        : "hover:text-primary"
                    }`}
                    onClick={() => setIsOpen(false)}
                  >
                    {t(`links.${link.key}`)}
                  </Link>
                </m.div>
              ))}
              <m.div
                variants={{
                  hidden: { opacity: 0, y: 10 },
                  show: { opacity: 1, y: 0 },
                }}
              >
                <Link
                  className="bg-primary shadow-primary/20 block w-full rounded-lg py-3 text-center font-bold text-white shadow-lg"
                  href="#contact"
                  onClick={() => setIsOpen(false)}
                >
                  {t("hireMe")}
                </Link>
              </m.div>
            </m.div>
          </m.div>
        )}
      </AnimatePresence>
    </m.header>
  )
}

export default Navbar
