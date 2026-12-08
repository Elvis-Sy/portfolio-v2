import type { MetadataRoute } from "next"
import { PROJECT_ORDER } from "@/components/projets/details/projectDetails.data"
import { locales } from "@/i18n/request"
import { SITE_URL, localeUrls } from "@/lib/seo"

const PATHS = [
  { path: "", priority: 1 },
  ...PROJECT_ORDER.map((id) => ({ path: `/projects/${id}`, priority: 0.7 })),
]

export default function sitemap(): MetadataRoute.Sitemap {
  return PATHS.flatMap(({ path, priority }) =>
    locales.map((locale) => ({
      url: `${SITE_URL}/${locale}${path}`,
      priority,
      alternates: { languages: localeUrls(path, SITE_URL) },
    }))
  )
}
