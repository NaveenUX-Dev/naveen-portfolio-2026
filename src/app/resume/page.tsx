import { Download, ExternalLink } from "lucide-react"
import { Banner } from "@astryxdesign/core/Banner"
import { Button } from "@astryxdesign/core/Button"
import { Card } from "@astryxdesign/core/Card"
import { Heading } from "@astryxdesign/core/Heading"
import { Stack } from "@astryxdesign/core/Stack"
import { Text } from "@astryxdesign/core/Text"
import { ContentContainer } from "@/components/common/content-container"
import { profile } from "@/content/profile"
import { DownloadLink } from "@/features/resume/download-link"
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

export default function Page() {
  return (
    <ContentContainer className="py-10 sm:py-14">
      <Stack gap={6}>
        <Stack gap={3}>
          <Heading level={1} type="display-2">
            Resume
          </Heading>
          <Text type="large" color="secondary">
            {profile.name}, {profile.role}. Two pages: experience, key projects, skills and education.
          </Text>
          <Stack direction="horizontal" gap={2} wrap="wrap">
            <Button
              label="Download PDF"
              variant="primary"
              icon={<Download aria-hidden size={16} strokeWidth={2} />}
              href={PDF}
              as={DownloadLink}
            />
            <Button
              label="Open in new tab"
              icon={<ExternalLink aria-hidden size={16} strokeWidth={2} />}
              href={PDF}
              target="_blank"
              rel="noopener"
            />
          </Stack>
        </Stack>

        {/* Phones rarely show PDFs inline, so they get the buttons above and this note instead. */}
        <div className="md:hidden">
          <Banner status="info" title="Best read as a PDF on a phone">
            Use Open in new tab to view it, or Download PDF to keep a copy.
          </Banner>
        </div>

        <div className="hidden md:block">
          <Card padding={0}>
            <object
              data={`${PDF}#view=FitH`}
              type="application/pdf"
              aria-label={`Resume of ${profile.name} (PDF)`}
              className="block h-[85dvh] min-h-[720px] w-full rounded-[inherit]"
            >
              <Stack gap={2} align="start" className="p-4">
                <Text color="secondary">This browser can’t show the PDF here.</Text>
                <Button label="Open the resume (PDF)" href={PDF} />
              </Stack>
            </object>
          </Card>
        </div>
      </Stack>
    </ContentContainer>
  )
}
