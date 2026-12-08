import { readFile } from "node:fs/promises"
import { join } from "node:path"
import { ImageResponse } from "next/og"
import { getTranslations } from "next-intl/server"
import { locales } from "@/i18n/request"
import { SITE_NAME, SITE_URL } from "@/lib/seo"

export const alt = `${SITE_NAME} — Portfolio`
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

type Props = { params: Promise<{ locale: string }> }

export const generateStaticParams = () => locales.map((locale) => ({ locale }))

export default async function Image({ params }: Props) {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: "Metadata" })
  const photo = await readFile(join(process.cwd(), "public/me/profile.png"))
  const photoSrc = `data:image/png;base64,${photo.toString("base64")}`

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        gap: 56,
        padding: "0 80px",
        background: "#0a0f1a",
        color: "white",
      }}
    >
      <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
        <div style={{ fontSize: 30, color: "#10b981" }}>
          {SITE_URL.replace("https://", "")}
        </div>
        <div style={{ fontSize: 76, marginTop: 20, lineHeight: 1.05 }}>
          {SITE_NAME}
        </div>
        <div style={{ fontSize: 32, marginTop: 20, color: "#cbd5e1" }}>
          {t("jobTitle")}
        </div>
        <div style={{ fontSize: 22, marginTop: 36, color: "#94a3b8" }}>
          {t("ogTagline")}
        </div>
      </div>
      {/* eslint-disable-next-line @next/next/no-img-element -- rendu par ImageResponse, pas par le navigateur */}
      <img
        src={photoSrc}
        alt=""
        width={300}
        height={300}
        style={{
          borderRadius: 9999,
          objectFit: "cover",
          border: "8px solid #10b981",
        }}
      />
    </div>,
    size
  )
}
