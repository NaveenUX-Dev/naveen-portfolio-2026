import Link from "next/link"
import { ContentContainer } from "@/components/common/content-container"
import { ThemeToggle } from "@/components/common/theme-toggle"
import { SiteNav } from "@/components/layout/site-nav"
import { mainNavigation } from "@/config/navigation"
import { siteConfig } from "@/config/site"

/** Contact is the one solid button, so it sits apart from the section links. */
const CONTACT = "/#contact"
const sections = mainNavigation.filter((item) => item.href !== CONTACT)

/** Name on the left, sections centred, contact on the right. On phones the sections drop to a second row. */
export function SiteHeader() {
  return (
    <header className="bg-background">
      <ContentContainer className="grid grid-cols-[1fr_auto] items-center gap-x-2 gap-y-1 py-2 sm:grid-cols-[1fr_auto_1fr]">
        <Link
          href="/"
          className="flex items-center gap-1 justify-self-start rounded-full text-base font-semibold tracking-tight focus-ring"
        >
          <Monogram />
          {siteConfig.name}
        </Link>

        <div className="col-span-2 row-start-2 justify-self-center sm:col-span-1 sm:col-start-2 sm:row-start-1">
          <SiteNav items={sections} />
        </div>

        <div className="flex items-center gap-1 justify-self-end sm:col-start-3">
          <ThemeToggle />
          <Link
            href={CONTACT}
            className="flex h-5 items-center rounded-full bg-text-primary px-2 text-sm font-medium text-text-inverse transition-standard hover:bg-accent-strong focus-ring"
          >
            Contact me
          </Link>
        </div>
      </ContentContainer>
    </header>
  )
}

/** "NK" as one ligature: the N's right stem is the K's spine. */
function Monogram() {
  return (
    <svg
      viewBox="0 0 42 28"
      aria-hidden
      className="h-2 w-auto shrink-0 text-text-primary"
      fill="currentColor"
    >
      <polygon points="0,0 5.5,0 16,19 16,0 21,0 21,28 15.5,28 5,9 5,28 0,28" />
      <polygon points="21,12.5 33.5,0 40.5,0 21,19.5" />
      <polygon points="25.6,15.6 29.4,11.8 42,28 35.2,28" />
    </svg>
  )
}
