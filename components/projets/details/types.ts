type DetailFeature = {
  title: string
  desc: string
}

type DetailStat = {
  label: string
  value: string
}

export type ProjectDetailsContent = {
  summary: string
  challenge: string
  challengePoints: string[]
  solution: string
  solutionHighlight: string
  features: DetailFeature[]
  stats: DetailStat[]
  timeline: string
  role: string
  industry: string
  company?: string
  credit?: string
}

export type ProjectDetailMeta = {
  image: string
  gradient: [string, string]
  /** Classe de couleur du titre de la page de détails (par défaut : text-primary). */
  titleClassName?: string
  /** Colore le début du titre au lieu du dernier mot. */
  invertTitleColors?: boolean
  liveUrl: string
  sourceUrl?: string
  stack: {
    frontend?: string[]
    backend?: string[]
  }
}
