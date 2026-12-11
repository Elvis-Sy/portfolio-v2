"use client"

import { useEffect, useRef } from "react"
import { ArrowUpRightFromSquare } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import VanillaTilt, { type HTMLVanillaTiltElement } from "vanilla-tilt"

type Project = {
  id: string
  title: string
  tags: string[]
  desc: string
  image: string
  gradient: [string, string]
  href: string
}

type Props = {
  project: Project
  linkLabel: string
  moreLabel: string
}

const MAX_VISIBLE_TAGS = 3

const ProjectCard = ({ project, linkLabel, moreLabel }: Props) => {
  const cardRef = useRef<HTMLDivElement>(null)

  const visibleTags = project.tags.slice(0, MAX_VISIBLE_TAGS)
  const hiddenTags = project.tags.slice(MAX_VISIBLE_TAGS)

  useEffect(() => {
    const card = cardRef.current as HTMLVanillaTiltElement | null
    const canTilt = window.matchMedia(
      "(pointer: fine) and (prefers-reduced-motion: no-preference)"
    ).matches
    if (!card || !canTilt) return

    VanillaTilt.init(card, {
      max: 10,
      speed: 400,
      glare: true,
      "max-glare": 0.15,
      gyroscope: false,
    })
    return () => card.vanillaTilt.destroy()
  }, [])

  return (
    <article
      ref={cardRef}
      className="group overflow-hidden rounded-3xl"
      style={{
        transformStyle: "preserve-3d",
        transform: "perspective(1000px)",
      }}
    >
      <div
        className="relative flex h-100 w-full max-w-148 flex-col justify-end rounded-3xl p-8"
        style={{
          background: `linear-gradient(120deg, ${project.gradient[0]}, ${project.gradient[1]})`,
        }}
      >
        <Image
          src="/projects/project-bg.svg"
          alt=""
          fill
          className="pointer-events-none object-cover opacity-20"
        />

        <Image
          src={project.image}
          alt={project.title}
          width={500}
          height={300}
          sizes="(max-width: 767px) 80vw, 400px"
          className="absolute top-8 -right-4 rounded-xl shadow-2xl transition-[scale,translate] duration-700 ease-out group-hover:-translate-y-2 group-hover:scale-105"
          style={{
            transform: "rotate(-18deg) translateZ(50px)",
            objectFit: "contain",
          }}
        />

        <div
          className="absolute bottom-0 left-0 h-32 w-full"
          style={{
            background: "linear-gradient(0deg, #000, transparent)",
          }}
        />

        <div className="absolute inset-0 flex flex-col justify-end bg-linear-to-t from-slate-950 via-slate-950/20 to-transparent p-8">
          <div className="translate-y-2 space-y-4 transition-transform duration-500 group-hover:translate-y-0">
            <div className="flex flex-wrap gap-2 text-xs">
              {visibleTags.map((tag) => (
                <span
                  key={tag}
                  className="border-primary flex max-w-full items-center gap-2 rounded-full border-2 bg-slate-900 px-3 py-1.5 font-medium text-slate-300"
                >
                  <span className="bg-primary h-1.5 w-1.5 shrink-0 rounded-full"></span>
                  <span className="truncate">{tag}</span>
                </span>
              ))}

              {hiddenTags.length > 0 && (
                <span
                  title={hiddenTags.join(", ")}
                  className="border-primary text-primary flex max-w-full cursor-pointer items-center gap-2 rounded-full border-2 bg-slate-900/70 px-3 py-1.5 font-medium"
                >
                  +{hiddenTags.length} {moreLabel}
                </span>
              )}
            </div>

            <h4 className="text-2xl font-bold text-white transition-transform duration-500 md:translate-y-10 md:group-hover:translate-y-0">
              {project.title}
            </h4>

            <p className="line-clamp-2 text-sm text-slate-300 transition-opacity duration-500 md:opacity-0 md:group-hover:opacity-100">
              {project.desc}
            </p>

            <Link
              href={project.href}
              className="md:text-primary max-md:bg-primary max-md:shadow-primary/30 inline-flex items-center gap-2 font-bold max-[374px]:text-sm max-[339px]:text-xs max-md:w-full max-md:justify-center max-md:rounded-xl max-md:px-2 max-md:py-3 max-md:text-white max-md:shadow-lg max-md:transition-transform max-md:active:scale-95 md:hover:underline"
            >
              {linkLabel}
              <ArrowUpRightFromSquare size={18} />
            </Link>
          </div>
        </div>
      </div>
    </article>
  )
}

export default ProjectCard
