import { JsonLd } from "@/components/common/json-ld"
import { AboutCard } from "@/features/home/components/about-card"
import { HomeHero } from "@/features/home/components/home-hero"
import { WhatIDo } from "@/features/home/components/what-i-do"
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
    <div className="flex flex-col gap-4 pb-12 sm:gap-6">
      <JsonLd data={homeGraph()} />
      <HomeHero />
      <AboutCard />
      <WorkSection />
      <WhatIDo />
    </div>
  )
}
