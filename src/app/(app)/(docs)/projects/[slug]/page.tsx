import {
  ArrowLeftIcon,
  ArrowRightIcon,
  ArrowUpRightIcon,
  CheckCircle2Icon,
  ImagesIcon,
  InfinityIcon,
  LayersIcon,
} from "lucide-react"
import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"

import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/base/ui/tooltip"
import { ImageZoom } from "@/components/kibo-ui/image-zoom"
import { Markdown } from "@/components/markdown"
import { Button } from "@/components/ui/button"
import { Tag } from "@/components/ui/tag"
import { ProseMono } from "@/components/ui/typography"
import { UTM_PARAMS } from "@/config/site"
import {
  findNeighbourProject,
  getProjectBySlug,
  PROJECTS,
} from "@/features/portfolio/data/projects"
import { cn } from "@/lib/utils"
import { addQueryParams } from "@/utils/url"

export async function generateStaticParams() {
  return PROJECTS.map((project) => ({
    slug: project.id,
  }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const project = getProjectBySlug(slug)

  if (!project) {
    return notFound()
  }

  return {
    title: project.title,
    description: project.subtitle || project.description,
    alternates: {
      canonical: `/projects/${project.id}`,
    },
  }
}

export default async function ProjectShowcasePage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const project = getProjectBySlug(slug)

  if (!project) {
    notFound()
  }

  const { previous, next } = findNeighbourProject(slug)
  const { start, end } = project.period
  const screenshots = project.screenshots ?? []
  const highlights = project.highlights ?? []
  const architecture = project.architecture ?? []

  return (
    <>
      <div className="flex items-center justify-between p-2 pl-4">
        <Button
          className="h-7 gap-2 rounded-lg px-0 font-mono text-muted-foreground"
          variant="link"
          asChild
        >
          <Link href="/projects">
            <ArrowLeftIcon />
            Projects
          </Link>
        </Button>

        <div className="flex items-center gap-2">
          {project.link && (
            <Button variant="secondary" size="sm" asChild>
              <a
                href={addQueryParams(project.link, UTM_PARAMS)}
                target="_blank"
                rel="noopener noreferrer"
              >
                Visit Live Site
                <ArrowUpRightIcon />
              </a>
            </Button>
          )}

          {previous && (
            <Tooltip>
              <TooltipTrigger
                render={
                  <Button variant="secondary" size="icon-sm" asChild>
                    <Link href={`/projects/${previous.id}`} />
                  </Button>
                }
              >
                <ArrowLeftIcon />
                <span className="sr-only">Previous Project</span>
              </TooltipTrigger>
              <TooltipContent>Previous: {previous.title}</TooltipContent>
            </Tooltip>
          )}

          {next && (
            <Tooltip>
              <TooltipTrigger
                render={
                  <Button variant="secondary" size="icon-sm" asChild>
                    <Link href={`/projects/${next.id}`} />
                  </Button>
                }
              >
                <span className="sr-only">Next Project</span>
                <ArrowRightIcon />
              </TooltipTrigger>
              <TooltipContent>Next: {next.title}</TooltipContent>
            </Tooltip>
          )}
        </div>
      </div>

      <PatternSeparator />

      <header className="space-y-4 px-4 py-6">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-muted-foreground">
          <span className="inline-flex items-center gap-1">
            <span>{start}</span>
            <span>—</span>
            {end ? (
              <span>{end}</span>
            ) : (
              <span className="inline-flex items-center gap-1">
                <InfinityIcon className="size-3.5" aria-hidden />
                Present
              </span>
            )}
          </span>

          {project.role && (
            <>
              <span aria-hidden>•</span>
              <span>{project.role}</span>
            </>
          )}

          {screenshots.length > 0 && (
            <>
              <span aria-hidden>•</span>
              <span className="inline-flex items-center gap-1">
                <ImagesIcon className="size-3.5" aria-hidden />
                {screenshots.length} screenshots
              </span>
            </>
          )}
        </div>

        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
          {project.title}
        </h1>

        {project.subtitle && (
          <p className="text-base text-balance text-muted-foreground">
            {project.subtitle}
          </p>
        )}

        {project.skills.length > 0 && (
          <ul className="flex flex-wrap gap-1.5 pt-1">
            {project.skills.map((skill) => (
              <li key={skill} className="flex">
                <Tag>{skill}</Tag>
              </li>
            ))}
          </ul>
        )}
      </header>

      <PatternSeparator />

      <section className="space-y-4 px-4 py-6">
        <h2 className="text-xl font-semibold tracking-tight">Overview</h2>

        {project.summary ? (
          <div className="space-y-3 text-sm leading-relaxed whitespace-pre-line text-muted-foreground">
            {project.summary}
          </div>
        ) : (
          project.description && (
            <ProseMono>
              <Markdown>{project.description}</Markdown>
            </ProseMono>
          )
        )}

        {highlights.length > 0 && (
          <div className="mt-4 space-y-2.5 rounded-xl border border-edge bg-muted/20 p-4">
            <h3 className="font-mono text-xs font-semibold tracking-wider text-muted-foreground uppercase">
              Key Highlights
            </h3>
            <ul className="space-y-2">
              {highlights.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-sm">
                  <CheckCircle2Icon className="mt-0.5 size-4 shrink-0 text-info" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </section>

      {screenshots.length > 0 && (
        <>
          <PatternSeparator />

          <section className="space-y-6 px-4 py-6">
            <div className="flex items-center justify-between gap-2">
              <div>
                <h2 className="text-xl font-semibold tracking-tight">
                  Screenshots & Walkthrough
                </h2>
                <p className="mt-1 font-mono text-xs text-muted-foreground">
                  Click any screenshot to inspect it full screen.
                </p>
              </div>
              <span className="font-mono text-xs text-muted-foreground">
                {screenshots.length} screens
              </span>
            </div>

            <div className="space-y-6">
              {screenshots.map((shot, idx) => (
                <figure
                  key={shot.src}
                  className="overflow-hidden rounded-xl border border-edge bg-card"
                >
                  <div className="flex items-center justify-between gap-2 border-b border-edge bg-muted/30 px-4 py-2.5">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs text-muted-foreground">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <h3 className="text-sm font-medium">{shot.title}</h3>
                    </div>

                    {shot.category && <Tag>{shot.category}</Tag>}
                  </div>

                  <div className="bg-muted/20 p-2 sm:p-3">
                    <ImageZoom>
                      <Image
                        src={shot.src}
                        alt={`${project.title} — ${shot.title}`}
                        width={1600}
                        height={900}
                        className="h-auto w-full rounded-lg border border-edge/60 object-contain"
                        unoptimized
                      />
                    </ImageZoom>
                  </div>

                  <figcaption className="border-t border-edge px-4 py-3 text-sm leading-relaxed text-muted-foreground">
                    {shot.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          </section>
        </>
      )}

      {architecture.length > 0 && (
        <>
          <PatternSeparator />

          <section className="space-y-4 px-4 py-6">
            <div className="flex items-center gap-2">
              <LayersIcon className="size-4 text-muted-foreground" />
              <h2 className="text-xl font-semibold tracking-tight">
                Technical Architecture
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {architecture.map((item) => (
                <div
                  key={item.title}
                  className="space-y-1.5 rounded-xl border border-edge bg-muted/20 p-4"
                >
                  <h3 className="text-sm font-semibold">{item.title}</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </>
      )}

      <div className="screen-line-before flex items-center justify-between p-4">
        {previous ? (
          <Button variant="outline" size="sm" asChild>
            <Link href={`/projects/${previous.id}`}>
              <ArrowLeftIcon />
              {previous.title}
            </Link>
          </Button>
        ) : (
          <div />
        )}

        {next ? (
          <Button variant="outline" size="sm" asChild>
            <Link href={`/projects/${next.id}`}>
              {next.title}
              <ArrowRightIcon />
            </Link>
          </Button>
        ) : (
          <Button variant="outline" size="sm" asChild>
            <Link href="/projects">
              All Projects
              <ArrowRightIcon />
            </Link>
          </Button>
        )}
      </div>
    </>
  )
}

function PatternSeparator() {
  return (
    <div className="screen-line-before screen-line-after">
      <div
        className={cn(
          "h-6",
          "before:absolute before:-left-[100vw] before:-z-1 before:h-full before:w-[200vw]",
          "before:bg-[repeating-linear-gradient(315deg,var(--pattern-foreground)_0,var(--pattern-foreground)_1px,transparent_0,transparent_50%)] before:bg-size-[10px_10px] before:[--pattern-foreground:var(--color-edge)]/56"
        )}
      />
    </div>
  )
}
