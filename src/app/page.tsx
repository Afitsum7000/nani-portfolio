import Image from "next/image";
import Link from "next/link";
import { FadeIn, Stagger, StaggerItem } from "@/components/motion/fade-in";
import { Panel } from "@/components/ui/panel";
import { SectionHeading } from "@/components/ui/section-heading";
import { siteContent } from "@/lib/site";

export default function HomePage() {
  const { person, highlights, experience, projects, resume, contact } = siteContent;
  const featuredProject = projects.slice(0, 3);

  return (
    <div>
      <section className="relative overflow-hidden border-b border-border/60">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(94,234,212,0.18),_transparent_55%)] dark:bg-[radial-gradient(circle_at_top,_rgba(45,212,191,0.12),_transparent_55%)]" />
        <div className="relative mx-auto grid max-w-6xl gap-12 px-4 py-20 sm:px-6 sm:py-28 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:px-8">
          <div>
          <FadeIn>
            <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-accent">
              Fintech product specialist · Digital banking · API integration
            </p>
            <h1 className="mt-6 max-w-4xl font-display text-4xl font-medium leading-tight tracking-tight text-foreground sm:text-5xl lg:text-6xl">
              {person.fullName}{" "}
              <span className="text-gradient">builds payment experiences</span> banks and merchants trust.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">
              {person.tagline} From CyberSource-aligned security support and open API vendor
              onboarding to marketing strategy at Amole Digital Banking (Dashen Bank), I connect
              roadmap, revenue, and customer outcomes.
            </p>
          </FadeIn>

          <Stagger className="mt-10 flex flex-wrap gap-4" stagger={0.1}>
            <StaggerItem>
              <a
                href={resume.filePath}
                download={resume.fileName}
                className="inline-flex min-h-11 items-center justify-center rounded-full bg-accent px-6 text-sm font-semibold text-white shadow-lg shadow-teal-500/25 transition hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                Download resume
              </a>
            </StaggerItem>
            <StaggerItem>
              <Link
                href="/contact"
                className="inline-flex min-h-11 items-center justify-center rounded-full border border-border/90 bg-surface/70 px-6 text-sm font-semibold text-foreground backdrop-blur transition hover:border-accent/50 hover:text-accent"
              >
                Contact me
              </Link>
            </StaggerItem>
            <StaggerItem>
              <Link
                href="/experience"
                className="inline-flex min-h-11 items-center justify-center rounded-full px-2 text-sm font-semibold text-muted underline-offset-4 hover:text-foreground hover:underline"
              >
                View experience
              </Link>
            </StaggerItem>
          </Stagger>
          </div>

          <FadeIn className="hidden lg:block" delay={0.08}>
            <div className="relative glow-ring rounded-2xl border border-border/70 bg-surface/40 p-4">
              <Image
                src="/images/hero-grid.svg"
                alt=""
                width={560}
                height={420}
                className="h-auto w-full rounded-xl"
                priority
              />
            </div>
          </FadeIn>

          <div className="col-span-full mt-6 grid gap-4 md:grid-cols-3 lg:mt-2">
            {highlights.map((item, idx) => (
              <FadeIn key={item.label} delay={idx * 0.05}>
                <Panel glow className="h-full">
                  <p className="font-display text-2xl font-medium text-foreground">{item.value}</p>
                  <p className="mt-2 text-sm font-semibold text-foreground">{item.label}</p>
                  <p className="mt-2 text-sm text-muted">{item.detail}</p>
                </Panel>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Professional narrative"
          title="Product, payments, and enablement at scale"
          description={person.summary}
        />
        <FadeIn className="mt-10">
          <Panel className="space-y-3">
            <p className="text-sm font-semibold text-foreground">Profile snapshot</p>
            <ul className="grid gap-3 sm:grid-cols-2">
              {person.profileBullets.map((bullet) => (
                <li key={bullet} className="flex gap-3 text-sm text-muted">
                  <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-accent" aria-hidden />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          </Panel>
        </FadeIn>
      </section>

      <section className="border-y border-border/60 bg-surface/40">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Recent impact"
            title="Roles that blend product depth with commercial outcomes"
            description="A concise view of the organizations, workflows, and stakeholders I support across fintech delivery."
          />
          <div className="mt-12 space-y-6">
            {experience.slice(0, 2).map((role, idx) => (
              <FadeIn key={role.id} delay={idx * 0.06}>
                <Panel>
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wide text-accent">
                        {role.company}
                      </p>
                      <h3 className="mt-2 font-display text-xl text-foreground">{role.role}</h3>
                    </div>
                    <p className="text-sm font-medium text-muted">{role.period}</p>
                  </div>
                  <p className="mt-4 text-sm text-muted">{role.summary}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {role.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-accent-soft px-3 py-1 text-xs font-medium text-teal-900 dark:text-teal-100"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </Panel>
              </FadeIn>
            ))}
          </div>
          <FadeIn className="mt-8">
            <Link
              href="/experience"
              className="text-sm font-semibold text-accent hover:underline"
            >
              Explore full experience →
            </Link>
          </FadeIn>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Selected work"
          title="Programs that translate strategy into shipped outcomes"
          description="Representative initiatives drawn from API ecosystems, payment rails, training, QA/UAT, marketing, and customer operations."
        />
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {featuredProject.map((project, idx) => (
            <FadeIn key={project.slug} delay={idx * 0.06}>
              <Panel glow className="flex h-full flex-col">
                <p className="text-xs font-semibold uppercase tracking-wide text-accent">
                  {project.company}
                </p>
                <h3 className="mt-3 font-display text-xl text-foreground">{project.title}</h3>
                <p className="mt-2 text-sm font-medium text-muted">{project.period}</p>
                <p className="mt-4 flex-1 text-sm text-muted">{project.impact}</p>
                <Link
                  href="/projects"
                  className="mt-6 inline-flex text-sm font-semibold text-accent hover:underline"
                >
                  View all projects
                </Link>
              </Panel>
            </FadeIn>
          ))}
        </div>
      </section>

      <section className="border-t border-border/60 bg-gradient-to-b from-surface/60 to-background pb-24 pt-20">
        <div className="mx-auto max-w-6xl px-4 text-center sm:px-6 lg:px-8">
          <FadeIn>
            <h2 className="font-display text-3xl font-medium text-foreground sm:text-4xl">
              Ready to talk about{" "}
              <span className="text-gradient">digital payments, APIs, or enablement</span>?
            </h2>
            <p className="mt-4 text-muted">
              Prefer email? Reach me at{" "}
              <a className="font-semibold text-accent hover:underline" href={`mailto:${contact.email}`}>
                {contact.email}
              </a>
              {contact.whatsappE164 ? (
                <>
                  {" "}
                  or start a{" "}
                  <a
                    className="font-semibold text-accent hover:underline"
                    href={`https://wa.me/${contact.whatsappE164}`}
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    WhatsApp conversation
                  </a>
                  .
                </>
              ) : null}
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Link
                href="/contact"
                className="inline-flex min-h-11 items-center justify-center rounded-full bg-accent px-6 text-sm font-semibold text-white shadow-lg shadow-teal-500/25 transition hover:brightness-110"
              >
                Open contact form
              </Link>
              <Link
                href="/resume"
                className="inline-flex min-h-11 items-center justify-center rounded-full border border-border/90 bg-surface/80 px-6 text-sm font-semibold text-foreground backdrop-blur hover:border-accent/50"
              >
                Preview resume PDF
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}
