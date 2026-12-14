"use client"

import { useSyncExternalStore } from "react"
import { Sun, Moon } from "lucide-react"
import { THEME_KEY } from "@/lib/theme"

type Theme = "dark" | "light"

// The source of truth is the "dark" class on <html> (set before first paint by THEME_SCRIPT).
// Every SwitchTheme instance subscribes to it, so they all stay in sync.
const subscribe = (onChange: () => void) => {
  const observer = new MutationObserver(onChange)
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["class"],
  })
  return () => observer.disconnect()
}

const getSnapshot = () => document.documentElement.classList.contains("dark")
const getServerSnapshot = () => false

const applyTheme = (theme: Theme) => {
  document.documentElement.classList.toggle("dark", theme === "dark")
  try {
    localStorage.setItem(THEME_KEY, theme)
  } catch {}
}

export default function SwitchTheme() {
  const isDark = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)

  return (
    <button
      aria-pressed={isDark}
      aria-label="Toggle theme"
      title="Toggle theme"
      onClick={() => applyTheme(isDark ? "light" : "dark")}
      className="bg-primary/5 hover:bg-primary/20 dark:hover:bg-primary/10 dark:bg-background-dark/50 flex h-10 w-10 items-center justify-center rounded-full border border-slate-400/40 text-slate-700 transition-colors dark:text-slate-200"
    >
      {isDark ? <Sun size={16} /> : <Moon size={16} />}
    </button>
  )
}
