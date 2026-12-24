import { JsonLd } from "@/components/common/json-ld"
import { DesignToCode } from "@/features/home/components/design-to-code"
import { HomeHero } from "@/features/home/components/home-hero"
import { WorkSection } from "@/features/home/components/work-section"
import { pageMetadata } from "@/lib/page-metadata"
import { homeGraph } from "@/lib/structured-data"

export const metadata = pageMetadata({
  title: "Naveen Kumar — AI Product Designer & Design Engineer",
  absolute: true,
  description:
    "AI Product Designer & Design Engineer in Chennai, India, designing enterprise SaaS, conversational AI interfaces, RAG knowledge assistants, and React/Next.js products.",
  path: "/",
  image: "home.png",
})

export default function HomePage() {
  return (
    <div className="flex flex-col gap-4 pb-8 sm:pb-12">
      <JsonLd data={homeGraph()} />
      <HomeHero />
      <WorkSection />
      <div className="pt-4 sm:pt-8">
        <DesignToCode />
      </div>
    </div>
  )
}
