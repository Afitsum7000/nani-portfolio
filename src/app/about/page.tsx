import type { Metadata } from "next";
import Image from "next/image";
import { FadeIn } from "@/components/motion/fade-in";
import { Panel } from "@/components/ui/panel";
import { SectionHeading } from "@/components/ui/section-heading";
import { siteContent } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "Professional journey of Helen Tigistu—fintech product specialist with expertise in digital banking, digital payments, API integration, marketing, and customer excellence.",
  keywords: [
    "fintech product specialist",
    "digital banking Ethiopia",
    "API onboarding",
    "CyberSource",
    "Dashen Bank",
    "Oromia Bank",
  ],
};

export default function AboutPage() {
  const { person, experience, skills, languages, education } = siteContent;

  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-8 lg:flex-row lg:items-start">
        <div className="shrink-0 lg:w-40">
          <div className="overflow-hidden rounded-2xl border border-border/80 bg-surface/80 glow-ring">
            <Image
              src="/images/avatar-placeholder.svg"
              alt={`${person.fullName} portrait placeholder—replace with a professional headshot`}
              width={320}
              height={320}
              className="h-auto w-full"
              priority
            />
          </div>
          <p className="mt-3 text-xs text-muted">
            Replace the file in public/images/avatar-placeholder.svg with your headshot, or point this
            page to a new asset.
          </p>
        </div>
        <SectionHeading
          eyebrow="About me"
          title="A fintech operator at the intersection of product, growth, and service"
          description="I help institutions ship trustworthy digital payment experiences—balancing technical depth with the clarity bankers, merchants, and customers need to adopt new capabilities."
          className="flex-1"
        />
      </div>

      <div className="mt-12 grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <FadeIn>
          <Panel glow className="space-y-4">
            <p className="text-sm font-semibold text-foreground">Professional story</p>
            <p className="text-base leading-relaxed text-muted">{person.summary}</p>
            <div className="rounded-xl border border-border/70 bg-background/40 p-4">
              <p className="text-xs font-semibold uppercase tracking-wide text-accent">
                Today
              </p>
              <p className="mt-2 text-sm text-muted">
                As a Product Specialist at FinServ Technology Service PLC, I lead training and
                onboarding for banks and sales teams, scale API vendor adoption, support CyberSource
                security workflows, and iterate alongside QA/UAT partners across wallet, bill pay,
                airtime, and P2P experiences—including engagements with Dashen Bank and Oromia Bank.
              </p>
            </div>
            <div className="rounded-xl border border-border/70 bg-background/40 p-4">
              <p className="text-xs font-semibold uppercase tracking-wide text-accent">
                Digital banking & marketing
              </p>
              <p className="mt-2 text-sm text-muted">
                At Amole Digital Banking (Dashen Bank), I developed marketing strategies, managed
                merchant relationships, coordinated campaigns and onboarding events, and partnered
                across Product, Sales, and Development—while also excelling as a Customer Service
                Representative focused on accuracy, routing, and retention.
              </p>
            </div>
            <div className="rounded-xl border border-border/70 bg-background/40 p-4">
              <p className="text-xs font-semibold uppercase tracking-wide text-accent">
                Contact center, digital marketing & data
              </p>
              <p className="mt-2 text-sm text-muted">
                Earlier roles at Africa118 International sharpened my contact center operations and
                digital marketing muscles, while ZX Company grounded me in disciplined, high-volume
                data encoding—processing 300+ data points weekly with uncompromising accuracy.
              </p>
            </div>
          </Panel>
        </FadeIn>

        <div className="space-y-6">
          <FadeIn delay={0.05}>
            <Panel>
              <p className="text-sm font-semibold text-foreground">Career timeline</p>
              <ol className="mt-6 space-y-6 border-l border-border/80 pl-6">
                {experience.map((role) => (
                  <li key={role.id} className="relative">
                    <span className="absolute -left-[29px] top-1.5 h-3 w-3 rounded-full border-2 border-accent bg-background" />
                    <p className="text-xs font-semibold uppercase tracking-wide text-accent">
                      {role.period}
                    </p>
                    <p className="mt-1 font-medium text-foreground">{role.role}</p>
                    <p className="text-sm text-muted">{role.company}</p>
                  </li>
                ))}
              </ol>
            </Panel>
          </FadeIn>

          <FadeIn delay={0.1}>
            <Panel>
              <p className="text-sm font-semibold text-foreground">Education</p>
              {education.map((edu) => (
                <div key={edu.degree} className="mt-4">
                  <p className="font-medium text-foreground">{edu.degree}</p>
                  <p className="text-sm text-muted">{edu.institution}</p>
                  {edu.notes ? (
                    <p className="mt-3 text-sm leading-relaxed text-muted">{edu.notes}</p>
                  ) : null}
                </div>
              ))}
            </Panel>
          </FadeIn>

          <FadeIn delay={0.15}>
            <Panel>
              <p className="text-sm font-semibold text-foreground">Languages</p>
              <ul className="mt-4 space-y-2">
                {languages.map((lang) => (
                  <li key={lang.name} className="flex items-center justify-between text-sm">
                    <span className="text-foreground">{lang.name}</span>
                    <span className="text-muted">{lang.level}</span>
                  </li>
                ))}
              </ul>
            </Panel>
          </FadeIn>
        </div>
      </div>

      <FadeIn className="mt-16">
        <SectionHeading
          eyebrow="Capability map"
          title="Skills organized for hiring managers and product leaders"
          description="Each cluster reflects hands-on ownership across delivery, platforms, growth, and foundational professional skills."
          className="mb-10"
        />
        <div className="grid gap-6 md:grid-cols-2">
          {skills.categories.map((category, idx) => (
            <FadeIn key={category.title} delay={idx * 0.04}>
              <Panel>
                <p className="text-sm font-semibold text-foreground">{category.title}</p>
                <ul className="mt-4 space-y-3 text-sm text-muted">
                  {category.items.map((item) => (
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
      </FadeIn>
    </div>
  );
}
