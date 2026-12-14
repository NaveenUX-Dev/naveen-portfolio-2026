import { JsonLd } from "@/components/common/json-ld"
import { AboutCard } from "@/features/home/components/about-card"
import { HomeHero } from "@/features/home/components/home-hero"
import { WhatIDo } from "@/features/home/components/what-i-do"
import { WorkSection } from "@/features/home/components/work-section"
import { pageMetadata } from "@/lib/page-metadata"
import { homeGraph } from "@/lib/structured-data"

export const metadata = pageMetadata({
  title: "Naveen Kumar — Product Designer",
  absolute: true,
  description:
    "Product Designer in Chennai, India, designing enterprise SaaS, AI-powered products, mobile apps and design systems. Case studies: Shenll HRMS, MG Living.",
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
