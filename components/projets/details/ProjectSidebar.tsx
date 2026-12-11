import Link from "next/link"
import { cn } from "@/lib/cn"
import type { ProjectDetailsContent, ProjectDetailMeta } from "./types"

type Props = {
  meta: ProjectDetailMeta
  content: ProjectDetailsContent
  timelineLabel: string
  roleLabel: string
  industryLabel: string
  companyLabel: string
  ctaLabel: string
  ctaHref: string
}

const ProjectSidebar = ({
  meta,
  content,
  timelineLabel,
  roleLabel,
  industryLabel,
  companyLabel,
  ctaLabel,
  ctaHref,
}: Props) => {
  const stacks = [
    { label: "Frontend", items: meta.stack.frontend ?? [] },
    { label: "Backend & Infrastructure", items: meta.stack.backend ?? [] },
  ].filter(({ items }) => items.length > 0)

  const infoRows = [
    ...(content.company
      ? [{ label: companyLabel, value: content.company, highlight: true }]
      : []),
    { label: timelineLabel, value: content.timeline },
    { label: roleLabel, value: content.role },
    { label: industryLabel, value: content.industry },
  ]

  return (
    <aside className="h-full space-y-8">
      <div className="rounded-3xl border border-slate-200 bg-white p-8 lg:sticky lg:top-24 dark:border-slate-800 dark:bg-slate-900">
        {stacks.length > 0 && (
          <div className="mb-8 space-y-6">
            {stacks.map(({ label, items }) => (
              <div key={label} className="space-y-4">
                <p className="text-foreground-light/60 dark:text-foreground-dark/60 text-xs font-bold tracking-widest uppercase">
                  {label}
                </p>
                <div className="text-foreground-light dark:text-foreground-dark flex flex-wrap gap-2">
                  {items.map((item) => (
                    <span
                      key={item}
                      className="border-primary/30 bg-primary/5 inline-flex items-center gap-2 rounded-lg border px-3 py-1.5 text-sm font-medium"
                    >
                      <span className="bg-primary size-1.5 rounded-full"></span>
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="space-y-4">
          {infoRows.map(({ label, value, highlight }) => (
            <div
              key={label}
              className="flex items-center justify-between gap-3"
            >
              <span className="text-foreground-light/65 dark:text-foreground-dark/60 text-sm font-medium">
                {label}
              </span>
              <span
                className={cn(
                  "text-sm font-bold",
                  highlight
                    ? "text-primary"
                    : "text-foreground-light dark:text-foreground-dark"
                )}
              >
                {value}
              </span>
            </div>
          ))}
        </div>

        <Link
          href={ctaHref}
          className="btn-shine bg-primary mt-8 inline-flex w-full items-center justify-center rounded-xl px-6 py-4 text-center font-bold text-white transition-all hover:-translate-y-0.5 hover:brightness-110"
        >
          {ctaLabel}
        </Link>
      </div>
    </aside>
  )
}

export default ProjectSidebar
