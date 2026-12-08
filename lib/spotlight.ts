import type { PointerEvent } from "react"

/** Feeds the pointer position to the `.spotlight` class as CSS variables (no re-render). */
export const trackSpotlight = (event: PointerEvent<HTMLElement>) => {
  const el = event.currentTarget
  const rect = el.getBoundingClientRect()
  el.style.setProperty("--mx", `${event.clientX - rect.left}px`)
  el.style.setProperty("--my", `${event.clientY - rect.top}px`)
}
