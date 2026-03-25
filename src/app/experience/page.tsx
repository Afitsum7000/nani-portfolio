import type { Metadata } from "next";
import { FadeIn } from "@/components/motion/fade-in";
import { Panel } from "@/components/ui/panel";
import { SectionHeading } from "@/components/ui/section-heading";
import { siteContent } from "@/lib/site";

export const metadata: Metadata = {
  title: "Experience",
  description:
    "Detailed experience for Helen Tigistu across FinServ Technology Service PLC, Amole Digital Banking (Dashen Bank), Africa118 International, and ZX Company.",
  keywords: [
    "product specialist resume",
    "digital payments experience",
    "UAT testing fintech",
    "merchant acquisition banking",
    "customer service digital banking",
  ],
};

export default function ExperiencePage() {
  const { experience } = siteContent;

  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="Experience"
        title="Metric-backed ownership across banking and fintech delivery"
        description="Each chapter blends stakeholder management, technical literacy, and commercial discipline—from open API vendor onboarding and CyberSource security support to merchant acquisition and contact-center operations."
      />

      <div className="mt-14 space-y-8">
        {experience.map((role, idx) => (
          <FadeIn key={role.id} delay={idx * 0.04}>
            <Panel glow={idx === 0}>
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-accent">
                    {role.company}
                    {role.location ? ` · ${role.location}` : ""}
                  </p>
                  <h2 className="mt-2 font-display text-2xl text-foreground">{role.role}</h2>
                </div>
                <p className="rounded-full bg-accent-soft px-4 py-1 text-xs font-semibold text-teal-900 dark:text-teal-100">
                  {role.period}
                </p>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-muted">{role.summary}</p>
              <div className="mt-6 flex flex-wrap gap-2">
                {role.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-border/70 px-3 py-1 text-xs font-medium text-foreground"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <ul className="mt-6 space-y-3 text-sm text-muted">
                {role.achievements.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </Panel>
          </FadeIn>
        ))}
      </div>
    </div>
  );
}
