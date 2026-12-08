import { readFile } from "node:fs/promises"
import { join } from "node:path"
import { ImageResponse } from "next/og"
import { notFound } from "next/navigation"
import { getTranslations } from "next-intl/server"
import {
  PROJECT_DETAIL_META,
  PROJECT_ORDER,
} from "@/components/projets/details/projectDetails.data"
import { locales } from "@/i18n/request"
import { SITE_NAME } from "@/lib/seo"

export const alt = `${SITE_NAME} — Portfolio`
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

type Props = { params: Promise<{ locale: string; projectId: string }> }

export const generateStaticParams = () =>
  locales.flatMap((locale) =>
    PROJECT_ORDER.map((projectId) => ({ locale, projectId }))
  )

export default async function Image({ params }: Props) {
  const { locale, projectId } = await params
  const meta = PROJECT_DETAIL_META[projectId]
  if (!meta) notFound()

  const t = await getTranslations({ locale, namespace: "Projets" })
  const screenshot = await readFile(join(process.cwd(), "public", meta.image))
  const screenshotSrc = `data:image/png;base64,${screenshot.toString("base64")}`

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        background: `linear-gradient(135deg, ${meta.gradient[0]}, ${meta.gradient[1]})`,
        padding: 48,
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "baseline",
          color: "white",
        }}
      >
        <div style={{ fontSize: 64 }}>{t(`projects.${projectId}.title`)}</div>
        <div style={{ fontSize: 28, opacity: 0.9 }}>{SITE_NAME}</div>
      </div>
      {/* eslint-disable-next-line @next/next/no-img-element -- rendu par ImageResponse, pas par le navigateur */}
      <img
        src={screenshotSrc}
        alt=""
        width={1104}
        height={460}
        style={{
          marginTop: 28,
          borderRadius: 16,
          objectFit: "cover",
          objectPosition: "top",
          boxShadow: "0 20px 50px rgba(0,0,0,0.35)",
        }}
      />
    </div>,
    size
  )
}
