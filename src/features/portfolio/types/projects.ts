export type ProjectScreenshot = {
  /** Image path under /public (or absolute URL). */
  src: string
  /** Short title for the screen or page. */
  title: string
  /** Detailed description of what this screen/page shows. */
  caption: string
  /** Optional role or section label (e.g., "Customer App", "Storefront"). */
  category?: string
}

export type ProjectArchitectureItem = {
  title: string
  detail: string
}

export type Project = {
  /** Stable unique identifier (used as list key/anchor and /projects/[slug]). */
  id: string
  title: string
  /** Short one-line subtitle for showcase headers and cards. */
  subtitle?: string
  /** Role played on the project. */
  role?: string
  /**
   * Project period for display and sorting.
   * Use "MM.YYYY" format. Omit `end` for ongoing projects.
   */
  period: {
    /** Start date (e.g., "05.2025"). */
    start: string
    /** End date; leave undefined for "Present". */
    end?: string
  }
  /** Public URL (site, repository, demo, or video). */
  link?: string
  /** Tags/technologies for chips or filtering. */
  skills: string[]
  /** Optional rich description; Markdown and line breaks supported. */
  description?: string
  /** Detailed multi-paragraph overview shown on the dedicated project showcase page. */
  summary?: string
  /** Key highlights shown on the dedicated project showcase page. */
  highlights?: string[]
  /** Technical architecture breakdown cards shown on the showcase page. */
  architecture?: ProjectArchitectureItem[]
  /** Captured UI screenshots for the dedicated showcase page. */
  screenshots?: ProjectScreenshot[]
  /** Logo image URL (absolute or path under /public). */
  logo?: string
  /** Whether the project card is expanded by default in the UI. */
  isExpanded?: boolean
}
