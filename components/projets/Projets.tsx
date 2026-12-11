"use client"

import React, { useCallback, useMemo } from "react"
import useEmblaCarousel from "embla-carousel-react"
import Autoplay from "embla-carousel-autoplay"
import { ChevronRight, ChevronLeft } from "lucide-react"
import Button from "../ui/Button"
import ProjectCard from "./parts/ProjectCard"
import { useLocale, useTranslations } from "next-intl"
import {
  PROJECT_DETAIL_META,
  PROJECT_ORDER,
  getProjectStackAll,
} from "./details/projectDetails.data"
import { Reveal, RevealGroup, RevealItem } from "../motion/Reveal"
import SplitWords from "../motion/SplitWords"

const NAV_BUTTON =
  "group hover:border-primary hover:text-primary flex size-12 items-center justify-center rounded-full border border-slate-300 dark:border-slate-700 dark:hover:bg-slate-100/10"

const baseProjects = PROJECT_ORDER.map((id) => {
  const { gradient, image } = PROJECT_DETAIL_META[id]

  return { id, image, gradient, tags: getProjectStackAll(id) }
})

const Projets = () => {
  const t = useTranslations("Projets")
  const locale = useLocale()
  const autoplay = useMemo(
    () =>
      Autoplay({
        delay: 10000,
        stopOnInteraction: true,
      }),
    []
  )

  const [emblaRef, emblaApi] = useEmblaCarousel(
    {
      loop: true,
      align: "start",
      skipSnaps: true,
      containScroll: "trimSnaps",
    },
    [autoplay]
  )

  const scrollPrev = useCallback(() => {
    emblaApi?.scrollPrev()
  }, [emblaApi])

  const scrollNext = useCallback(() => {
    emblaApi?.scrollNext()
  }, [emblaApi])

  const projects = baseProjects.map((project) => ({
    ...project,
    href: `/${locale}/projects/${project.id}`,
    title: t(`projects.${project.id}.title`),
    desc: t(`projects.${project.id}.desc`),
  }))

  return (
    <section
      className="bg-background-light dark:bg-background-dark py-24"
      id="projects"
    >
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-16 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="space-y-4">
            <Reveal distance={16}>
              <h2 className="text-primary text-sm font-bold tracking-widest uppercase">
                {t("sectionLabel")}
              </h2>
            </Reveal>
            <h3 className="text-foreground-light/90 dark:text-foreground-dark/90 text-3xl font-black md:text-5xl">
              <SplitWords text={t("sectionTitle")} delay={0.1} />
            </h3>
          </div>

          <Reveal
            direction="left"
            distance={16}
            delay={0.2}
            className="flex gap-4"
          >
            <Button
              aria-label={t("prevAria")}
              variant="ghost"
              onClick={scrollPrev}
              className={NAV_BUTTON}
            >
              <ChevronLeft className="transition-transform group-hover:-translate-x-0.5" />
            </Button>

            <Button
              aria-label={t("nextAria")}
              variant="ghost"
              onClick={scrollNext}
              className={NAV_BUTTON}
            >
              <ChevronRight className="transition-transform group-hover:translate-x-0.5" />
            </Button>
          </Reveal>
        </div>

        <div className="overflow-hidden active:cursor-grabbing" ref={emblaRef}>
          <RevealGroup className="flex" stagger={0.12}>
            {projects.map((project) => (
              <div
                key={project.id}
                className="min-w-0 flex-[0_0_100%] px-4 md:flex-[0_0_33.333%]"
              >
                <RevealItem distance={24}>
                  <ProjectCard
                    project={project}
                    linkLabel={t("linkLabel")}
                    moreLabel={t("moreLabel")}
                  />
                </RevealItem>
              </div>
            ))}
          </RevealGroup>
        </div>
      </div>
    </section>
  )
}

export default Projets
