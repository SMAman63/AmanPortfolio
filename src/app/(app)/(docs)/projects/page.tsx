import {
  ArrowLeftIcon,
  ArrowRightIcon,
  ArrowUpRightIcon,
  BoxIcon,
  ImagesIcon,
  InfinityIcon,
} from "lucide-react"
import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"

import { Button } from "@/components/ui/button"
import { Tag } from "@/components/ui/tag"
import { UTM_PARAMS } from "@/config/site"
import { PROJECTS } from "@/features/portfolio/data/projects"
import { cn } from "@/lib/utils"
import { addQueryParams } from "@/utils/url"

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Detailed showcases, architecture notes, and screenshots of applications and websites I've built.",
}

export default function ProjectsPage() {
  return (
    <div className="min-h-svh">
      <div className="flex items-center justify-between p-2 pl-4">
        <Button
          className="h-7 gap-2 rounded-lg px-0 font-mono text-muted-foreground"
          variant="link"
          asChild
        >
          <Link href="/">
            <ArrowLeftIcon />
            Portfolio
          </Link>
        </Button>
      </div>

      <div className="screen-line-before screen-line-after px-4 py-4">
        <h1 className="text-3xl font-semibold tracking-tight">
          Projects Showcase
        </h1>
        <p className="mt-2 font-mono text-sm text-balance text-muted-foreground">
          {metadata.description}
        </p>
      </div>

      <div className="divide-y divide-edge">
        {PROJECTS.map((project) => {
          const preview = project.screenshots?.[0]
          const screenshotCount = project.screenshots?.length ?? 0
          const { start, end } = project.period

          return (
            <article
              key={project.id}
              className="group grid grid-cols-1 gap-4 p-4 transition-colors hover:bg-accent-muted/40 sm:grid-cols-[240px_1fr] sm:gap-6"
            >
              <Link
                href={`/projects/${project.id}`}
                className="relative block aspect-16/10 overflow-hidden rounded-xl border border-edge bg-muted/40"
              >
                {preview ? (
                  <Image
                    src={preview.src}
                    alt={`${project.title} — ${preview.title}`}
                    fill
                    className="object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
                    unoptimized
                  />
                ) : (
                  <div className="flex size-full flex-col items-center justify-center gap-2 text-muted-foreground">
                    <BoxIcon className="size-8" />
                    <span className="font-mono text-xs">{project.title}</span>
                  </div>
                )}

                {screenshotCount > 0 && (
                  <span className="absolute right-2 bottom-2 inline-flex items-center gap-1 rounded-md border border-white/15 bg-black/75 px-2 py-0.5 font-mono text-[11px] text-white backdrop-blur-xs">
                    <ImagesIcon className="size-3" />
                    {screenshotCount}
                  </span>
                )}
              </Link>

              <div className="flex flex-1 flex-col justify-between gap-3">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <Link
                      href={`/projects/${project.id}`}
                      className="text-xl font-semibold tracking-tight underline-offset-4 hover:underline"
                    >
                      {project.title}
                    </Link>

                    <span className="inline-flex items-center gap-1 font-mono text-xs text-muted-foreground">
                      <span>{start}</span>
                      <span>—</span>
                      {end ? (
                        <span>{end}</span>
                      ) : (
                        <InfinityIcon
                          className="size-3.5"
                          aria-label="Present"
                        />
                      )}
                    </span>
                  </div>

                  {project.role && (
                    <p className="mt-0.5 font-mono text-xs text-muted-foreground">
                      {project.role}
                    </p>
                  )}

                  {project.subtitle && (
                    <p className="mt-2 text-sm text-muted-foreground">
                      {project.subtitle}
                    </p>
                  )}
                </div>

                <div className="space-y-3">
                  <ul className="flex flex-wrap gap-1.5">
                    {project.skills.slice(0, 6).map((skill) => (
                      <li key={skill} className="flex">
                        <Tag>{skill}</Tag>
                      </li>
                    ))}
                    {project.skills.length > 6 && (
                      <li className="flex">
                        <Tag>+{project.skills.length - 6}</Tag>
                      </li>
                    )}
                  </ul>

                  <div className="flex flex-wrap items-center gap-2">
                    <Button size="sm" asChild>
                      <Link href={`/projects/${project.id}`}>
                        Open Showcase
                        <ArrowRightIcon />
                      </Link>
                    </Button>

                    {project.link && (
                      <Button size="sm" variant="outline" asChild>
                        <a
                          href={addQueryParams(project.link, UTM_PARAMS)}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          Live Site
                          <ArrowUpRightIcon />
                        </a>
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            </article>
          )
        })}
      </div>

      <div
        className={cn(
          "screen-line-before h-8",
          "before:absolute before:-left-[100vw] before:-z-1 before:h-full before:w-[200vw]",
          "before:bg-[repeating-linear-gradient(315deg,var(--pattern-foreground)_0,var(--pattern-foreground)_1px,transparent_0,transparent_50%)] before:bg-size-[10px_10px] before:[--pattern-foreground:var(--color-edge)]/56"
        )}
      />
    </div>
  )
}
