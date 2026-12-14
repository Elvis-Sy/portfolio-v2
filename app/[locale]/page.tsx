import { getTranslations, setRequestLocale } from "next-intl/server"
import Navbar from "../../components/Navbar"
import Hero from "../../components/Hero"
import About from "@/components/About"
import Experience from "@/components/Experience"
import Skills from "@/components/skills/Skills"
import Projets from "@/components/projets/Projets"
import Contact from "@/components/Contact"
import Footer from "@/components/Footer"
import { SITE_NAME, SITE_URL, SOCIAL_LINKS } from "@/lib/seo"

type Props = { params: Promise<{ locale: string }> }

export default async function Home({ params }: Props) {
  const { locale } = await params
  setRequestLocale(locale)
  const t = await getTranslations({ locale, namespace: "Metadata" })

  // Données structurées : aident Google à relier le nom, le site et les profils
  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: SITE_NAME,
    alternateName: "Elvis Sylvano Andriamanantena",
    url: `${SITE_URL}/${locale}`,
    image: `${SITE_URL}/me/profile.webp`,
    jobTitle: t("jobTitle"),
    address: {
      "@type": "PostalAddress",
      addressLocality: "Antananarivo",
      addressCountry: "MG",
    },
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "École Nationale d'Informatique (ENI) Fianarantsoa",
    },
    knowsAbout: [
      "Software engineering",
      "TypeScript",
      "Next.js",
      "React",
      "NestJS",
      "Node.js",
      "PostgreSQL",
      "REST API",
      "RBAC",
      "Docker",
      "CI/CD",
    ],
    sameAs: SOCIAL_LINKS,
  }

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <Navbar />
      <Hero />
      <About />
      <Experience />
      <Skills />
      <Projets />
      <Contact />
      <Footer />
    </div>
  )
}
