export interface Project {
  slug: string
  title: string
  /** Outcome-first card heading; the title then renders as a label above it. */
  headline?: string
  description: string
  /** Short, verifiable proof line under the description (stage, scope). */
  proof?: string
  /** Short line rendered inside the card's visual frame. */
  statement: string
  year?: string
  role?: string
  industries: string[]
  /** Path under /public/images/projects. Optional until real covers exist. */
  coverImage?: string
  /** Describes the cover; required whenever `coverImage` is set. */
  coverAlt?: string
  /** Evidence label shown on the cover, e.g. "UI concept · sample data". */
  coverLabel?: string
  featured: boolean
}
