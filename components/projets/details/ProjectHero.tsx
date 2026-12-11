import Image from "next/image"
import Link from "next/link"
import { Building2, Code2, ExternalLink } from "lucide-react"
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/Reveal"
import SplitWords from "@/components/motion/SplitWords"

type Props = {
  badgeLabel: string
  title: string
  titleClassName?: string
  invertTitleColors?: boolean
  summary: string
  tags: string[]
  image: string
  liveUrl: string
  sourceUrl?: string
  liveLabel: string
  sourceLabel: string
  techLabel: string
  companyBadge?: string
  credit?: string
}

const ProjectHero = ({
  badgeLabel,
  title,
  titleClassName = "text-primary",
  invertTitleColors = false,
  summary,
  tags,
  image,
  liveUrl,
  sourceUrl,
  liveLabel,
  sourceLabel,
  techLabel,
  companyBadge,
  credit,
}: Props) => {
  const words = title.split(" ")
  const lastWord = words.pop() ?? ""
  const prefix = words.join(" ")
  const [prefixClassName, lastWordClassName] = invertTitleColors
    ? [titleClassName, undefined]
    : [undefined, titleClassName]

  return (
    <section className="pattern-section bg-white/50 dark:bg-slate-900/50">
      <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-16 px-6 py-20 lg:grid-cols-2">
        <RevealGroup
          onMount
          stagger={0.12}
          delay={0.15}
          className="order-2 space-y-8 lg:order-1"
        >
          <div className="space-y-4">
            <RevealItem distance={16} className="flex flex-wrap gap-2">
              <div className="text-primary bg-primary/10 border-primary/20 inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-bold tracking-widest uppercase">
                {badgeLabel}
              </div>
              {companyBadge && (
                <div className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-3 py-1 text-xs font-bold tracking-widest text-slate-700 uppercase dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200">
                  <Building2 size={14} />
                  {companyBadge}
                </div>
              )}
            </RevealItem>

            <h1 className="text-foreground-light dark:text-foreground-dark text-5xl leading-tight font-black md:text-7xl">
              {prefix && (
                <SplitWords
                  onMount
                  delay={0.25}
                  text={prefix}
                  wordClassName={prefixClassName}
                />
              )}{" "}
              <SplitWords
                onMount
                delay={0.4}
                text={lastWord}
                wordClassName={lastWordClassName}
              />
            </h1>

            <RevealItem>
              <p className="text-foreground-light/80 dark:text-foreground-dark/70 max-w-xl text-lg leading-relaxed">
                {summary}
              </p>
            </RevealItem>

            {credit && (
              <RevealItem>
                <p className="border-primary text-foreground-light/80 dark:text-foreground-dark/70 bg-primary/5 max-w-xl rounded-r-lg border-l-4 px-4 py-3 text-sm leading-relaxed">
                  {credit}
                </p>
              </RevealItem>
            )}
          </div>

          <RevealItem className="flex flex-wrap gap-4">
            <Link
              href={liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-shine bg-primary shadow-primary/20 inline-flex items-center gap-2 rounded-xl px-6 py-3 font-bold text-white shadow-lg transition-all hover:-translate-y-0.5 hover:brightness-110"
            >
              {liveLabel}
              <ExternalLink size={16} />
            </Link>

            {sourceUrl && (
              <Link
                href={sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-6 py-3 font-bold text-slate-900 transition-all hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:hover:bg-slate-700"
              >
                {sourceLabel}
                <Code2 size={16} />
              </Link>
            )}
          </RevealItem>

          <RevealItem className="space-y-4 pt-4">
            <h3 className="text-foreground-light/60 dark:text-foreground-dark/60 text-sm font-bold tracking-widest uppercase">
              {techLabel}
            </h3>
            <div className="flex flex-wrap gap-2">
              {tags.map((tag) => (
                <span
                  key={tag}
                  className="text-primary bg-primary/5 border-primary/20 rounded-lg border px-3 py-1 text-xs font-bold"
                >
                  {tag}
                </span>
              ))}
            </div>
          </RevealItem>
        </RevealGroup>

        <Reveal
          direction="right"
          distance={24}
          scale={0.94}
          duration={1}
          className="order-1 lg:order-2"
        >
          <div className="relative">
            <div className="bg-primary absolute inset-0 rounded-full opacity-10 blur-[120px]"></div>
            <div className="bg-primary/30 border-primary/30 relative overflow-hidden rounded-xl border p-1">
              <Image
                src={image}
                alt={title}
                width={1280}
                height={800}
                sizes="(max-width: 1023px) 100vw, 600px"
                className="h-full w-full rounded-lg object-contain"
                priority
              />
            </div>
          </div>
        </Reveal>
      </div>

      <div className="from-background-light dark:from-background-dark absolute right-0 bottom-0 left-0 h-32 bg-linear-to-t to-transparent"></div>
    </section>
  )
}

export default ProjectHero
