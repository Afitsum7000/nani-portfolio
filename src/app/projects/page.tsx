import type { Metadata } from "next";
import { FadeIn } from "@/components/motion/fade-in";
import { Panel } from "@/components/ui/panel";
import { SectionHeading } from "@/components/ui/section-heading";
import { siteContent } from "@/lib/site";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Portfolio initiatives spanning API vendor onboarding, digital wallet services, bank training, QA/UAT loops, marketing campaigns, merchant partnerships, and data encoding pipelines.",
  keywords: [
    "API vendor onboarding",
    "digital wallet project",
    "bank training program",
    "UAT feedback loop",
    "merchant acquisition initiative",
  ],
};

export default function ProjectsPage() {
  const { projects } = siteContent;

  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="Projects"
        title="Shipping narratives modeled from real-world delivery"
        description="These case-style projects translate on-the-job responsibilities into hiring-manager friendly artifacts—each tied to measurable outcomes across banks, merchants, APIs, and customers."
      />

      <div className="mt-14 grid gap-8">
        {projects.map((project, idx) => (
          <FadeIn key={project.slug} delay={idx * 0.04}>
            <Panel>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="text-xs font-semibold uppercase tracking-wide text-accent">
                  {project.company}
                </p>
                <p className="text-xs font-semibold text-muted">{project.period}</p>
              </div>
              <h2 className="mt-4 font-display text-2xl text-foreground">{project.title}</h2>
              <p className="mt-3 text-sm font-medium text-foreground">{project.impact}</p>
              <p className="mt-3 text-sm leading-relaxed text-muted">{project.description}</p>
              <div className="mt-6 grid gap-6 md:grid-cols-2">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-muted">
                    Outcomes
                  </p>
                  <ul className="mt-3 space-y-2 text-sm text-muted">
                    {project.outcomes.map((item) => (
                      <li key={item} className="flex gap-2">
                        <span className="text-accent">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-muted">
                    Focus areas
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full bg-accent-soft px-3 py-1 text-xs font-medium text-teal-900 dark:text-teal-100"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </Panel>
          </FadeIn>
        ))}
      </div>
    </div>
  );
}
