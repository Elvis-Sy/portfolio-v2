import { getRequestConfig } from "next-intl/server"
import { defaultLocale, locales } from "./config"

export { defaultLocale, locales }

export default getRequestConfig(async ({ locale, requestLocale }) => {
  const resolvedLocale = locale ?? (await requestLocale) ?? defaultLocale
  const safeLocale = locales.includes(resolvedLocale)
    ? resolvedLocale
    : defaultLocale
  const messages = (await import(`../messages/${safeLocale}.json`)).default

  return { locale: safeLocale, messages, timeZone: "UTC" }
})
