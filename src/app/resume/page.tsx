import { Download, ExternalLink } from "lucide-react"
import { ContentContainer } from "@/components/common/content-container"
import { profile } from "@/content/profile"
import { pageMetadata } from "@/lib/page-metadata"

const PDF = "/Naveen_Kumar_Product_Designer_Resume.pdf"

export const metadata = pageMetadata({
  title: "Resume",
  description:
    "Resume of Naveen Kumar, AI Product Designer & Design Engineer in Chennai, India: experience, key projects, skills and education. View it here or download the PDF.",
  path: "/resume/",
  type: "profile",
  image: "resume.png",
})

// Same look as ButtonLink (components/ui/button.tsx), on a plain <a>: these
// point at a static file, which next/link should not handle.
const button =
  "inline-flex h-6 items-center justify-center gap-1 rounded-full px-3 text-sm font-medium whitespace-nowrap transition-standard focus-ring sm:text-base"
const primary = `${button} bg-accent-strong text-text-inverse shadow-sm hover:bg-accent dark:text-background`
const secondary = `${button} border border-border-subtle bg-surface-elevated text-text-primary hover:border-border-strong hover:bg-surface`

export default function Page() {
  return (
    <ContentContainer className="flex flex-col gap-6 py-10 sm:py-14">
      <header className="flex flex-col gap-4">
        <h1 className="text-4xl leading-display xs:text-5xl lg:text-6xl">Resume</h1>
        <p className="max-w-[46ch] text-pretty text-base leading-relaxed text-text-secondary sm:text-lg">
          {profile.name}, {profile.role}. Two pages: experience, key projects, skills and education.
        </p>
        <div className="flex flex-wrap gap-2">
          <a href={PDF} download className={primary}>
            <Download aria-hidden className="size-2" strokeWidth={2} />
            Download PDF
          </a>
          <a href={PDF} target="_blank" rel="noopener" className={secondary}>
            <ExternalLink aria-hidden className="size-2" strokeWidth={2} />
            Open in new tab
          </a>
        </div>
      </header>

      {/* Phones rarely show PDFs inline, so they get the buttons above and this note instead. */}
      <p className="rounded-2xl border border-border-subtle bg-surface-elevated p-3 text-sm leading-relaxed text-text-secondary md:hidden">
        On a phone, the resume reads best as a PDF. Use <strong className="font-medium text-text-primary">Open in new tab</strong> to
        view it, or <strong className="font-medium text-text-primary">Download PDF</strong> to keep a copy.
      </p>

      <div className="hidden overflow-hidden rounded-2xl border border-border-subtle bg-surface-elevated md:block">
        <object
          data={`${PDF}#view=FitH`}
          type="application/pdf"
          aria-label={`Resume of ${profile.name} (PDF)`}
          className="block h-[85dvh] min-h-[720px] w-full"
        >
          <div className="flex flex-col items-start gap-2 p-4 text-text-secondary">
            <p>This browser can’t show the PDF here.</p>
            <a href={PDF} className={secondary}>
              Open the resume (PDF)
            </a>
          </div>
        </object>
      </div>
    </ContentContainer>
  )
}
