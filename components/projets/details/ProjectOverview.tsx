import { CheckCircle2, Sparkles } from "lucide-react"
import type { DetailStat, ProjectDetailsContent } from "./types"
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/Reveal"
import CountUp from "@/components/motion/CountUp"

type Props = {
  content: ProjectDetailsContent
  stats: DetailStat[]
  overviewLabel: string
  challengeTitle: string
  solutionLabel: string
  solutionTitle: string
  statsSectionLabel: string
  statsTitle: string
  featuresSectionLabel: string
  featuresTitle: string
}

const ProjectOverview = ({
  content,
  stats,
  overviewLabel,
  challengeTitle,
  solutionLabel,
  solutionTitle,
  statsSectionLabel,
  statsTitle,
  featuresSectionLabel,
  featuresTitle,
}: Props) => {
  return (
    <div className="space-y-16">
      <Reveal>
        <h2 className="text-primary mb-3 text-sm font-bold tracking-widest uppercase">
          {overviewLabel}
        </h2>
        <h3 className="text-foreground-light dark:text-foreground-dark mb-6 text-3xl font-black">
          {challengeTitle}
        </h3>
        <p className="text-foreground-light/80 dark:text-foreground-dark/70 mb-6 text-lg leading-relaxed">
          {content.challenge}
        </p>

        <RevealGroup className="space-y-4" stagger={0.08}>
          {content.challengePoints.map((point) => (
            <RevealItem
              key={point}
              direction="left"
              distance={20}
              className="flex items-start gap-3"
            >
              <CheckCircle2 size={18} className="text-primary mt-1 shrink-0" />
              <span className="text-foreground-light/80 dark:text-foreground-dark/70">
                {point}
              </span>
            </RevealItem>
          ))}
        </RevealGroup>
      </Reveal>

      <Reveal className="border-y border-slate-200 py-12 dark:border-slate-800">
        <h2 className="text-primary mb-3 text-sm font-bold tracking-widest uppercase">
          {solutionLabel}
        </h2>
        <h3 className="text-foreground-light dark:text-foreground-dark mb-6 text-3xl font-black">
          {solutionTitle}
        </h3>
        <p className="text-foreground-light/80 dark:text-foreground-dark/70 mb-6 text-lg leading-relaxed">
          {content.solution}
        </p>
        <Reveal
          delay={0.15}
          scale={0.97}
          className="bg-primary/5 border-primary/20 border-l-primary rounded-2xl border border-l-4 p-6"
        >
          <p className="text-foreground-light/90 dark:text-foreground-dark/90 font-medium">
            {content.solutionHighlight}
          </p>
        </Reveal>
      </Reveal>

      <Reveal>
        <h2 className="text-primary mb-3 text-sm font-bold tracking-widest uppercase">
          {statsSectionLabel}
        </h2>
        <h3 className="text-foreground-light dark:text-foreground-dark mb-8 text-3xl font-black">
          {statsTitle}
        </h3>

        <RevealGroup
          className="grid grid-cols-1 gap-6 sm:auto-cols-fr sm:grid-flow-col sm:grid-cols-none"
          stagger={0.12}
        >
          {stats.map((stat) => (
            <RevealItem
              key={stat.label}
              scale={0.9}
              className="bg-primary/5 border-primary/20 hover:border-primary/60 rounded-2xl border p-8 text-center transition-[border-color,translate] duration-300 hover:-translate-y-1"
            >
              <CountUp
                value={stat.value}
                className="text-primary mb-2 block text-4xl font-black"
              />
              <p className="text-foreground-light/65 dark:text-foreground-dark/60 text-sm font-bold tracking-widest uppercase">
                {stat.label}
              </p>
            </RevealItem>
          ))}
        </RevealGroup>
      </Reveal>

      <Reveal>
        <h2 className="text-primary mb-3 text-sm font-bold tracking-widest uppercase">
          {featuresSectionLabel}
        </h2>
        <h3 className="text-foreground-light dark:text-foreground-dark mb-8 text-3xl font-black">
          {featuresTitle}
        </h3>

        <RevealGroup className="grid gap-8 sm:grid-cols-2" stagger={0.1}>
          {content.features.map((feature) => (
            <RevealItem key={feature.title} className="group space-y-3">
              <div className="text-primary bg-primary/10 group-hover:bg-primary flex size-10 items-center justify-center rounded-xl transition-all duration-300 group-hover:rotate-12 group-hover:text-white">
                <Sparkles size={18} />
              </div>
              <h4 className="text-foreground-light dark:text-foreground-dark font-bold">
                {feature.title}
              </h4>
              <p className="text-foreground-light/75 dark:text-foreground-dark/65 text-sm">
                {feature.desc}
              </p>
            </RevealItem>
          ))}
        </RevealGroup>
      </Reveal>
    </div>
  )
}

export default ProjectOverview
