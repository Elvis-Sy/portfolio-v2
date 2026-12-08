import { defaultLocale, locales } from "@/i18n/request"

export const SITE_URL = "https://elvissy.vercel.app"
export const SITE_NAME = "Elvis Sylvano"

export const OG_LOCALES: Record<string, string> = {
  fr: "fr_FR",
  en: "en_US",
}

export const SOCIAL_LINKS = [
  "https://github.com/Elvis-Sy",
  "https://www.linkedin.com/in/elvis-sylvano",
]

/** URL de chaque version linguistique d'une page ; base = "" donne des chemins relatifs. */
export const localeUrls = (path = "", base = "") =>
  Object.fromEntries(locales.map((l) => [l, `${base}/${l}${path}`]))

/** Canonique + versions linguistiques d'une page (chemins relatifs à metadataBase). */
export const localizedAlternates = (locale: string, path = "") => ({
  canonical: `/${locale}${path}`,
  languages: {
    ...localeUrls(path),
    "x-default": `/${defaultLocale}${path}`,
  },
})
