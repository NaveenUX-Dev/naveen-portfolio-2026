export interface Project {
  slug: string
  title: string
  /** Outcome-first card heading; the title then renders as a label above it. */
  headline?: string
  description: string
  /** Role on the project, e.g. "Lead Product Designer & Frontend Developer". */
  role?: string
  /** Key technologies or tools used (verified or marked as editable). */
  technologies?: string[]
  /** Whether this project is the flagship case study. */
  flagship?: boolean
  /** Short, verifiable proof line under the description (stage, scope). */
  proof?: string
  /** Short line rendered inside the card's visual frame. */
  statement: string
  industries: string[]
  /** Path under /public/images/projects. Optional until real covers exist. */
  coverImage?: string
  /** Describes the cover; required whenever `coverImage` is set. */
  coverAlt?: string
  /** Evidence label shown on the cover, e.g. "UI concept · sample data". */
  coverLabel?: string
  featured: boolean
}
