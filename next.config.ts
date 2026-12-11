import type { NextConfig } from "next"
import createNextIntlPlugin from "next-intl/plugin"

const nextConfig: NextConfig = {
  images: {
    // 31 jours : renommer le fichier pour remplacer une image déjà en ligne
    minimumCacheTTL: 60 * 60 * 24 * 31,
  },
}

export default createNextIntlPlugin("./i18n/request.ts")(nextConfig)
