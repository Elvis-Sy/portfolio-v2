"use client"

import { useLocale } from "next-intl"
import { usePathname, useRouter } from "next/navigation"
import { useEffect, useRef, useState } from "react"
import { SCROLL_STORAGE_KEY } from "../RestoreScroll"
import { locales } from "@/i18n/config"

const LangageSwitcher = () => {
  const locale = useLocale()
  const pathname = usePathname()
  const router = useRouter()
  const [open, setOpen] = useState(false)
  const menuRef = useRef<HTMLDivElement>(null)

  const getLocaleHref = (targetLocale: string) => {
    const segments = pathname.split("/")
    segments[1] = targetLocale
    // Lu au clic : useSearchParams empêcherait le rendu statique des pages
    const { search, hash } = window.location
    return `${segments.join("/")}${search}${hash}`
  }

  const onChange = (value: string) => {
    sessionStorage.setItem(SCROLL_STORAGE_KEY, String(window.scrollY))
    router.push(getLocaleHref(value), { scroll: false })
    setOpen(false)
  }

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      const target = e.target as Node
      if (menuRef.current && !menuRef.current.contains(target)) {
        setOpen(false)
      }
    }
    document.addEventListener("mousedown", onDocClick)
    return () => document.removeEventListener("mousedown", onDocClick)
  }, [])

  return (
    <div className="relative" ref={menuRef}>
      <button
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className="bg-background-light/80 dark:bg-background-dark focus:ring-primary/60 flex items-center gap-2 rounded-md border border-slate-300 px-3 py-1.5 text-sm font-semibold uppercase transition-all duration-200 focus:ring-2 focus:outline-none dark:border-slate-700"
      >
        {locale.toUpperCase()}
        <span className="text-xs">▾</span>
      </button>

      {open && (
        <div className="bg-background-light dark:bg-background-dark absolute right-0 z-50 mt-2 w-28 rounded-md border border-slate-200 shadow-lg dark:border-slate-700">
          {locales.map((value) => (
            <button
              key={value}
              type="button"
              role="menuitem"
              onClick={() => onChange(value)}
              className="w-full px-3 py-2 text-left text-sm font-semibold uppercase hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              {value}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

export default LangageSwitcher
