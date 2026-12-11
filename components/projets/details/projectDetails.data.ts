import type { ProjectDetailMeta } from "./types"

export const PROJECT_ORDER = [
  "vokatrao",
  "flotmax",
  "moodspace",
  "portfolio-2",
  "portfolio",
] as const

export const PROJECT_DETAIL_META: Record<string, ProjectDetailMeta> = {
  vokatrao: {
    image: "/projects/vokatrao.webp",
    gradient: ["#FA9C75", "#B0491F"],
    // Vert du projet, éclairci en mode sombre pour rester lisible
    titleClassName: "text-[#1f4d33] dark:text-[#4f9a6f]",
    liveUrl: "https://vokatrao.vercel.app",
    // sourceUrl omis : code source confidentiel, bouton masqué
    stack: {
      frontend: ["Next.js", "TypeScript", "Tailwind CSS"],
      backend: ["PostgreSQL", "Drizzle ORM", "Docker"],
    },
  },
  flotmax: {
    image: "/projects/flotmax.webp",
    gradient: ["#1e3a8a", "#3b0764"],
    titleClassName: "text-[#146cb6]",
    liveUrl: "https://flot-maximal.vercel.app",
    sourceUrl: "https://github.com/Elvis-Sy/FlotMaximal",
    stack: {
      frontend: ["React", "TypeScript", "Tailwind CSS"],
    },
  },
  moodspace: {
    image: "/projects/moodspace.webp",
    gradient: ["#f97316", "#fb923c"],
    // Orange du projet, foncé en mode clair pour rester lisible sur fond blanc
    titleClassName: "text-[#d4691e] dark:text-[#f4995a]",
    liveUrl: "https://moodsspace.vercel.app",
    sourceUrl: "https://github.com/Elvis-Sy/MoodSpace",
    stack: {
      frontend: ["React", "TypeScript", "Tailwind CSS", "Framer Motion"],
    },
  },
  "portfolio-2": {
    image: "/projects/portfolio-v2.webp",
    gradient: ["#a7f3d0", "#f0fdf4"],
    invertTitleColors: true,
    liveUrl: "https://elvissy.vercel.app",
    sourceUrl: "https://github.com/Elvis-Sy/portfolio-v2",
    stack: {
      frontend: ["Next.js", "TypeScript", "Tailwind CSS"],
    },
  },
  portfolio: {
    image: "/projects/portfolio.webp",
    gradient: ["#2f4f4f", "#556b2f"],
    liveUrl: "https://old-elvissy.vercel.app",
    sourceUrl: "https://github.com/Elvis-Sy/ES-portfolio",
    stack: {
      frontend: ["Next.js", "JavaScript", "Tailwind CSS"],
    },
  },
}

const STACK_PREVIEW_LIMIT = 6

export const getProjectStackAll = (projectId: string) => {
  const { frontend = [], backend = [] } = PROJECT_DETAIL_META[projectId].stack

  return [...new Set([...frontend, ...backend])]
}

export const getProjectStackPreview = (projectId: string) =>
  getProjectStackAll(projectId).slice(0, STACK_PREVIEW_LIMIT)

/** Projet voisin dans PROJECT_ORDER (step = 1 : suivant, -1 : précédent), en boucle. */
export const getAdjacentProjectId = (projectId: string, step: 1 | -1) => {
  const count = PROJECT_ORDER.length
  const currentIndex = PROJECT_ORDER.indexOf(
    projectId as (typeof PROJECT_ORDER)[number]
  )

  return PROJECT_ORDER[(currentIndex + step + count) % count]
}
