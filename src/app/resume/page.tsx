import type { Metadata } from "next";
import Link from "next/link";
import { FadeIn } from "@/components/motion/fade-in";
import { Panel } from "@/components/ui/panel";
import { SectionHeading } from "@/components/ui/section-heading";
import { siteContent } from "@/lib/site";

export const metadata: Metadata = {
  title: "Resume",
  description:
    "Download or preview the resume of Helen Tigistu—fintech product specialist focused on digital payments, API integration, bank enablement, and growth.",
  keywords: [
    "Helen Tigistu resume",
    "fintech CV",
    "product specialist resume Ethiopia",
  ],
};

export default function ResumePage() {
  const { resume, person } = siteContent;

  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="Resume"
        title="Download-ready credentials with fintech + banking depth"
        description="Replace the bundled PDF with your final file by overwriting `public/documents/helen-tigistu-resume.pdf`. The viewer and button below reference that path automatically."
      />

      <FadeIn className="mt-10 flex flex-wrap gap-4">
        <a
          href={resume.filePath}
          download={resume.fileName}
          className="inline-flex min-h-11 items-center justify-center rounded-full bg-accent px-6 text-sm font-semibold text-white shadow-lg shadow-teal-500/25 transition hover:brightness-110"
        >
          Download PDF
        </a>
        <Link
          href="/contact"
          className="inline-flex min-h-11 items-center justify-center rounded-full border border-border/90 bg-surface/80 px-6 text-sm font-semibold text-foreground backdrop-blur hover:border-accent/50"
        >
          Schedule a conversation
        </Link>
      </FadeIn>

      <FadeIn className="mt-6" delay={0.05}>
        <Panel className="text-sm text-muted">
          <p className="font-semibold text-foreground">{person.fullName}</p>
          <p className="mt-1">{resume.note}</p>
        </Panel>
      </FadeIn>

      <FadeIn className="mt-10" delay={0.08}>
        <div className="overflow-hidden rounded-2xl border border-border/80 bg-surface/90 glow-ring">
          <div className="border-b border-border/60 px-4 py-3 text-xs font-semibold uppercase tracking-wide text-muted">
            PDF preview
          </div>
          <div className="min-h-[720px] bg-background/40">
            <object
              data={resume.filePath}
              type="application/pdf"
              className="h-[720px] w-full"
              aria-label={`${person.fullName} resume PDF`}
            >
              <div className="flex h-[720px] flex-col items-center justify-center gap-4 px-6 text-center">
                <p className="text-sm text-muted">
                  Your browser cannot embed PDFs inline. Download the file instead or open it in a
                  new tab.
                </p>
                <a
                  href={resume.filePath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center justify-center rounded-full bg-accent px-6 text-sm font-semibold text-white"
                >
                  Open PDF
                </a>
              </div>
            </object>
          </div>
        </div>
      </FadeIn>
    </div>
  );
}
