import { agentWorkflowCaseStudy } from "@/content/case-studies/agent-workflow"
import { assuranceCaseStudy } from "@/content/case-studies/assurance"
import { careSearchCaseStudy } from "@/content/case-studies/care-search"
import { dopamintCaseStudy } from "@/content/case-studies/dopamint"
import { hrmsCaseStudy } from "@/content/case-studies/hrms"
import { megathilCaseStudy } from "@/content/case-studies/megathil"
import { mglivingCaseStudy } from "@/content/case-studies/mgliving"
import { referralCaseStudy } from "@/content/case-studies/referral"
import type { StoryCaseStudy } from "@/types/story-case-study"

/**
 * Published case studies, keyed by slug. Projects in `config/projects.ts`
 * without an entry here still list on the home page but have no detail route
 * yet — see `hasCaseStudy` below.
 */
export const caseStudies: Record<string, StoryCaseStudy> = {
  [hrmsCaseStudy.slug]: hrmsCaseStudy,
  [dopamintCaseStudy.slug]: dopamintCaseStudy,
  [megathilCaseStudy.slug]: megathilCaseStudy,
  [mglivingCaseStudy.slug]: mglivingCaseStudy,
  [careSearchCaseStudy.slug]: careSearchCaseStudy,
  [assuranceCaseStudy.slug]: assuranceCaseStudy,
  [referralCaseStudy.slug]: referralCaseStudy,
  [agentWorkflowCaseStudy.slug]: agentWorkflowCaseStudy,
}

export function hasCaseStudy(slug: string) {
  return slug in caseStudies
}
