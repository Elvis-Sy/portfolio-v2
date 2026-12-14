import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import {
  getMessages,
  getTranslations,
  setRequestLocale,
} from "next-intl/server"
import { locales } from "@/i18n/request"
import { OG_LOCALES, SITE_NAME, SITE_URL, localizedAlternates } from "@/lib/seo"
import { THEME_SCRIPT } from "@/lib/theme"
import LocaleProvider from "@/components/LocaleProvider"
import RestoreScroll from "@/components/RestoreScroll"
import Toast from "@/components/ui/Toast"
import MotionProvider from "@/components/motion/MotionProvider"
import ScrollProgress from "@/components/motion/ScrollProgress"
import { Analytics } from "@vercel/analytics/next"
import "../globals.css"

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] })
const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
})

type Props = { children: React.ReactNode; params: Promise<{ locale: string }> }

// Pages pré-générées pour chaque langue ; toute autre langue renvoie un 404
export const generateStaticParams = () => locales.map((locale) => ({ locale }))
export const dynamicParams = false

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params
  setRequestLocale(locale)

  const messages = await getMessages({ locale })

  return (
    <html lang={locale} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      <body
        className={`${geistSans.className} ${geistMono.className} overflow-x-hidden antialiased`}
      >
        <RestoreScroll />
        <LocaleProvider locale={locale} messages={messages}>
          <Toast />
          <MotionProvider>
            <ScrollProgress />
            {children}
          </MotionProvider>
          <Analytics />
        </LocaleProvider>
      </body>
    </html>
  )
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: "Metadata" })
  const title = t("title")
  const description = t("description")

  return {
    metadataBase: new URL(SITE_URL),
    title: { default: title, template: `%s | ${SITE_NAME}` },
    description,
    authors: [{ name: SITE_NAME, url: SITE_URL }],
    alternates: localizedAlternates(locale),
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      title,
      description,
      url: `/${locale}`,
      locale: OG_LOCALES[locale],
      alternateLocale: locales
        .filter((l) => l !== locale)
        .map((l) => OG_LOCALES[l]),
    },
    twitter: { card: "summary_large_image", title, description },
    // Renseigner GOOGLE_SITE_VERIFICATION sur Vercel pour valider Search Console
    verification: process.env.GOOGLE_SITE_VERIFICATION
      ? { google: process.env.GOOGLE_SITE_VERIFICATION }
      : undefined,
  }
}
