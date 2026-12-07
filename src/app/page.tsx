import { JsonLd } from "@/components/common/json-ld"
import { HeroSection } from "@/features/hero/components/hero-section"
import { FeaturedWork } from "@/features/portfolio/components/featured-work"
import { HowIWork } from "@/features/profile/components/how-i-work"
import { SpecialismsSection } from "@/features/profile/components/specialisms-section"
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
    <>
      <JsonLd data={homeGraph()} />
      <HeroSection />
      <FeaturedWork />
      <SpecialismsSection />
      <HowIWork />
    </>
  )
}
