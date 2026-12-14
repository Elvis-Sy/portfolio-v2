import Link from "next/link"
import { ArrowLeft, ArrowRight } from "lucide-react"
import { getTranslations, setRequestLocale } from "next-intl/server"
import Footer from "@/components/Footer"
import ProjectDetailsHeader from "@/components/projets/details/ProjectDetailsHeader"
import ProjectHero from "@/components/projets/details/ProjectHero"
import ProjectOverview from "@/components/projets/details/ProjectOverview"
import ProjectSidebar from "@/components/projets/details/ProjectSidebar"
import {
  PROJECT_DETAIL_META,
  PROJECT_ORDER,
  getAdjacentProjectId,
  getProjectStackPreview,
} from "@/components/projets/details/projectDetails.data"
import type { ProjectDetailsContent } from "@/components/projets/details/types"
import { Reveal } from "@/components/motion/Reveal"
import { cn } from "@/lib/cn"
import { OG_LOCALES, SITE_NAME, localizedAlternates } from "@/lib/seo"
import type { Metadata } from "next"
import { locales } from "@/i18n/config"

type Props = {
  params: Promise<{ locale: string; projectId: string }>
}

type ProjectNavCardProps = {
  direction: "left" | "right"
  label: string
  href: string
  title: string
}

const ProjectNavCard = ({
  direction,
  label,
  href,
  title,
}: ProjectNavCardProps) => {
  const isPrev = direction === "left"
  const Arrow = isPrev ? ArrowLeft : ArrowRight

  return (
    <Reveal
      direction={direction}
      className="hover:border-primary/50 relative overflow-hidden rounded-4xl border border-slate-200 bg-white p-10 text-center transition-colors dark:border-slate-800 dark:bg-slate-900"
    >
      <h2 className="text-foreground-light dark:text-foreground-dark text-sm font-bold tracking-widest uppercase">
        {label}
      </h2>
      <Link
        href={href}
        className={cn(
          "group mt-6 inline-flex items-center gap-3",
          isPrev && "flex-row-reverse"
        )}
      >
        <span className="text-foreground-light dark:text-foreground-dark group-hover:text-primary text-3xl font-black transition-colors md:text-4xl">
          {title}
        </span>
        <Arrow
          className={cn(
            "text-primary transition-transform",
            isPrev ? "group-hover:-translate-x-2" : "group-hover:translate-x-2"
          )}
        />
      </Link>
    </Reveal>
  )
}

// Pages pré-générées pour chaque projet ; tout autre id renvoie un 404
export const generateStaticParams = () =>
  locales.flatMap((locale) =>
    PROJECT_ORDER.map((projectId) => ({ locale, projectId }))
  )
export const dynamicParams = false

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, projectId } = await params
  const tProjects = await getTranslations({ locale, namespace: "Projets" })
  const t = await getTranslations({ locale, namespace: "ProjectDetails" })
  const title = tProjects(`projects.${projectId}.title`)
  const description = t(`projects.${projectId}.summary`)
  const path = `/projects/${projectId}`
  const fullTitle = `${title} | ${SITE_NAME}`

  return {
    title,
    description,
    alternates: localizedAlternates(locale, path),
    openGraph: {
      type: "article",
      siteName: SITE_NAME,
      title: fullTitle,
      description,
      url: `/${locale}${path}`,
      locale: OG_LOCALES[locale],
    },
    twitter: { card: "summary_large_image", title: fullTitle, description },
  }
}

export default async function ProjectDetailsPage({ params }: Props) {
  const { locale, projectId } = await params

  setRequestLocale(locale)
  const projectMeta = PROJECT_DETAIL_META[projectId]

  const tProjects = await getTranslations({ locale, namespace: "Projets" })
  const t = await getTranslations({ locale, namespace: "ProjectDetails" })

  const title = tProjects(`projects.${projectId}.title`)
  const content = t.raw(`projects.${projectId}`) as ProjectDetailsContent
  const tags = getProjectStackPreview(projectId)

  const prevProjectId = getAdjacentProjectId(projectId, -1)
  const nextProjectId = getAdjacentProjectId(projectId, 1)

  return (
    <div className="bg-background-light dark:bg-background-dark min-h-screen">
      <ProjectDetailsHeader
        backHref={`/${locale}#projects`}
        backLabel={t("common.backToPortfolio")}
      />

      <main className="pt-16 pb-24">
        <ProjectHero
          badgeLabel={t("common.badge")}
          title={title}
          titleClassName={projectMeta.titleClassName}
          invertTitleColors={projectMeta.invertTitleColors}
          summary={content.summary}
          tags={tags}
          image={projectMeta.image}
          liveUrl={projectMeta.liveUrl}
          sourceUrl={projectMeta.sourceUrl}
          liveLabel={t("common.liveDemo")}
          sourceLabel={t("common.sourceCode")}
          techLabel={t("common.techUsed")}
          companyBadge={
            content.company
              ? t("common.projectBy", { company: content.company })
              : undefined
          }
          credit={content.credit}
        />

        <section className="mx-auto grid max-w-7xl gap-16 px-6 py-20 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <ProjectOverview
              content={content}
              overviewLabel={t("common.overviewLabel")}
              challengeTitle={t("common.challengeTitle")}
              solutionLabel={t("common.solutionLabel")}
              solutionTitle={t("common.solutionTitle")}
              statsSectionLabel={t("common.statsSectionLabel")}
              statsTitle={t("common.statsTitle")}
              featuresSectionLabel={t("common.featuresSectionLabel")}
              featuresTitle={t("common.featuresTitle")}
            />
          </div>

          <Reveal direction="right" distance={24} delay={0.2}>
            <ProjectSidebar
              meta={projectMeta}
              content={content}
              timelineLabel={t("common.timelineLabel")}
              roleLabel={t("common.roleLabel")}
              industryLabel={t("common.industryLabel")}
              companyLabel={t("common.companyLabel")}
              ctaLabel={t("common.ctaLabel")}
              ctaHref={`/${locale}?variant=${projectId}#contact`}
            />
          </Reveal>
        </section>

        <section className="mx-auto mt-8 grid max-w-7xl gap-6 px-6 md:grid-cols-2">
          <ProjectNavCard
            direction="left"
            label={t("common.prevProjectLabel")}
            href={`/${locale}/projects/${prevProjectId}`}
            title={tProjects(`projects.${prevProjectId}.title`)}
          />
          <ProjectNavCard
            direction="right"
            label={t("common.nextProjectLabel")}
            href={`/${locale}/projects/${nextProjectId}`}
            title={tProjects(`projects.${nextProjectId}.title`)}
          />
        </section>
      </main>

      <Footer />
    </div>
  )
}
