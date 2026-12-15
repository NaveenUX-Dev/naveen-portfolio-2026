import { AstryxTheme } from "@/features/resume/astryx-theme"
import "./astryx.css"

export default function ResumeLayout({ children }: { children: React.ReactNode }) {
  return <AstryxTheme>{children}</AstryxTheme>
}
