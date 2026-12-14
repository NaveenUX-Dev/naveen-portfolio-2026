import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { Kicker } from "@/components/common/rail-card"
import { ScrollMarquee } from "@/components/motion/scroll-marquee"
import { mainNavigation } from "@/config/navigation"
import { siteConfig, socialLinks } from "@/config/site"

const pill =
  "inline-flex items-center gap-0.5 rounded-full border border-border-subtle bg-surface px-2 py-1 text-xs font-medium uppercase tracking-wider text-text-primary transition-standard hover:border-border-strong focus-ring"

/**
 * Contact, on every page: an oversized "Let's talk" line, the email, pill
 * links, and the portrait.
 */
export function SiteFooter() {
  // Contact is this footer, so it isn't linked from here.
  const pages = mainNavigation.filter((item) => item.href !== "/#contact")

  return (
    <footer id="contact" className="scroll-mt-4 bg-background pb-4 sm:pb-6">
      <div className="container-page">
        <div className="overflow-hidden rounded-2xl border border-border-subtle bg-surface-elevated">
          <ScrollMarquee
            distance={28}
            direction="right"
            settle
            end="max"
            className="border-b border-border-subtle py-2 sm:py-3"
          >
            <p
              aria-hidden
              className="-ml-[0.06em] text-[clamp(4.5rem,15vw,12rem)] font-bold uppercase leading-[0.84] tracking-[-0.045em]"
            >
              Let&apos;s talk <span className="font-normal">✱</span>{" "}
              <span className="text-text-muted">Let&apos;s talk</span>{" "}
              <span className="font-normal">✱</span> Let&apos;s talk
            </p>
          </ScrollMarquee>

          <div className="grid grid-cols-1 gap-4 p-3 sm:p-5 md:grid-cols-[1fr_auto] lg:p-8">
            <div className="flex flex-col justify-between gap-5">
              <div className="flex flex-col gap-2">
                <h2 className="sr-only">Contact</h2>
                <Kicker>
                  Got a messy workflow?
                  <br />
                  {siteConfig.contactPrompt}
                </Kicker>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="w-fit max-w-full break-words font-display text-xl transition-standard hover:text-accent-strong focus-ring sm:text-3xl lg:text-4xl"
                >
                  {/* On narrow screens, break after the @ rather than mid-word. */}
                  {siteConfig.email.split("@")[0]}@<wbr />
                  {siteConfig.email.split("@")[1]}
                </a>
              </div>

              <ul className="flex flex-wrap gap-1">
                {pages.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      target={item.external ? "_blank" : undefined}
                      rel={item.external ? "noopener noreferrer" : undefined}
                      className={pill}
                    >
                      {item.label}
                      {item.external ? (
                        <>
                          <ArrowUpRight aria-hidden className="size-2" strokeWidth={1.75} />
                          <span className="sr-only"> (opens in a new tab)</span>
                        </>
                      ) : null}
                    </Link>
                  </li>
                ))}
                {socialLinks.map(({ label, href }) => (
                  <li key={label}>
                    <a href={href} target="_blank" rel="noreferrer noopener" className={pill}>
                      {label}
                      <ArrowUpRight aria-hidden className="size-2" strokeWidth={1.75} />
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <figure className="flex w-full max-w-[240px] flex-col gap-1">
              <div className="relative aspect-[4/5] overflow-hidden rounded-lg bg-surface-sunken">
                <Image
                  src="/images/naveen-portrait.webp"
                  alt={`Portrait of ${siteConfig.name}`}
                  fill
                  sizes="240px"
                  className="object-cover"
                />
              </div>
              <figcaption className="text-xs uppercase tracking-wider text-text-muted">
                {siteConfig.name} · {siteConfig.role}
              </figcaption>
            </figure>
          </div>

          <p className="border-t border-border-subtle px-3 py-1.5 text-xs text-text-muted sm:px-5 lg:px-8">
            Designed and built with Next.js and Claude Code.
          </p>
        </div>
      </div>
    </footer>
  )
}
