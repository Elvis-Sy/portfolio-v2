import Link from "next/link"
import type { ProjectDetailsContent, ProjectDetailMeta } from "./types"

type Props = {
  meta: ProjectDetailMeta
  content: ProjectDetailsContent
  timelineLabel: string
  roleLabel: string
  industryLabel: string
  ctaLabel: string
  ctaHref: string
}

const ProjectSidebar = ({
  meta,
  content,
  timelineLabel,
  roleLabel,
  industryLabel,
  ctaLabel,
  ctaHref,
}: Props) => {
  const frontendStack = meta.stack.frontend ?? []
  const backendStack = meta.stack.backend ?? []
  const hasStack = frontendStack.length > 0 || backendStack.length > 0

  return (
    <aside className="h-full space-y-8">
      <div className="rounded-3xl border border-slate-200 bg-white p-8 lg:sticky lg:top-24 dark:border-slate-800 dark:bg-slate-900">
        {hasStack && (
          <div className="mb-8 space-y-4">
            {frontendStack.length > 0 && (
              <>
                <p className="text-foreground-light/60 dark:text-foreground-dark/60 text-xs font-bold tracking-widest uppercase">
                  Frontend
                </p>
                <div className="text-foreground-light dark:text-foreground-dark flex flex-wrap gap-2">
                  {frontendStack.map((item) => (
                    <span
                      key={item}
                      className="border-primary/30 bg-primary/5 inline-flex items-center gap-2 rounded-lg border px-3 py-1.5 text-sm font-medium"
                    >
                      <span className="bg-primary size-1.5 rounded-full"></span>
                      {item}
                    </span>
                  ))}
                </div>
              </>
            )}

            {backendStack.length > 0 && (
              <>
                <p className="text-foreground-light/60 dark:text-foreground-dark/60 mt-6 text-xs font-bold tracking-widest uppercase">
                  Backend & Infrastructure
                </p>
                <div className="text-foreground-light dark:text-foreground-dark flex flex-wrap gap-2">
                  {backendStack.map((item) => (
                    <span
                      key={item}
                      className="border-primary/30 bg-primary/5 inline-flex items-center gap-2 rounded-lg border px-3 py-1.5 text-sm font-medium"
                    >
                      <span className="bg-primary size-1.5 rounded-full"></span>
                      {item}
                    </span>
                  ))}
                </div>
              </>
            )}
          </div>
        )}

        <div className="space-y-4">
          <div className="flex items-center justify-between gap-3">
            <span className="text-foreground-light/65 dark:text-foreground-dark/60 text-sm font-medium">
              {timelineLabel}
            </span>
            <span className="text-foreground-light dark:text-foreground-dark text-sm font-bold">
              {content.timeline}
            </span>
          </div>

          <div className="flex items-center justify-between gap-3">
            <span className="text-foreground-light/65 dark:text-foreground-dark/60 text-sm font-medium">
              {roleLabel}
            </span>
            <span className="text-foreground-light dark:text-foreground-dark text-sm font-bold">
              {content.role}
            </span>
          </div>

          <div className="flex items-center justify-between gap-3">
            <span className="text-foreground-light/65 dark:text-foreground-dark/60 text-sm font-medium">
              {industryLabel}
            </span>
            <span className="text-foreground-light dark:text-foreground-dark text-sm font-bold">
              {content.industry}
            </span>
          </div>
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
