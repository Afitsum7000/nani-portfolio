import type { Metadata } from "next";
import { FadeIn } from "@/components/motion/fade-in";
import { ContactForm } from "@/components/contact/contact-form";
import { Panel } from "@/components/ui/panel";
import { SectionHeading } from "@/components/ui/section-heading";
import { siteContent } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Helen Tigistu for fintech product roles, digital payment partnerships, API integration programs, and training engagements across Ethiopia and beyond.",
  keywords: [
    "hire fintech product specialist",
    "digital payments consultant",
    "bank enablement Ethiopia",
    "API integration specialist",
  ],
};

export default function ContactPage() {
  const { contact, person } = siteContent;
  const whatsappHref = contact.whatsappE164
    ? `https://wa.me/${contact.whatsappE164}`
    : null;

  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="Contact"
        title="Let us architect the next chapter of digital finance together"
        description="Whether you are hiring for product, enablement, marketing ops, or API ecosystems—reach out with your goals, timelines, and success metrics."
      />

      <div className="mt-12 grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
        <FadeIn>
          <Panel glow className="space-y-6">
            <div>
              <p className="text-sm font-semibold text-foreground">Direct channels</p>
              <p className="mt-2 text-sm text-muted">
                {person.fullName} · {person.headline}
              </p>
            </div>
            <div className="space-y-4 text-sm">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-muted">Email</p>
                <a
                  href={`mailto:${contact.email}`}
                  className="mt-1 inline-flex font-semibold text-accent hover:underline"
                >
                  {contact.email}
                </a>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-muted">Phone</p>
                <a
                  href={`tel:${contact.phone.replace(/\s+/g, "")}`}
                  className="mt-1 inline-flex font-semibold text-foreground hover:text-accent"
                >
                  {contact.phone}
                </a>
              </div>
              {whatsappHref ? (
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-muted">
                    WhatsApp
                  </p>
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-flex font-semibold text-accent hover:underline"
                  >
                    {contact.whatsappDisplay}
                  </a>
                </div>
              ) : null}
            </div>
            <p className="text-sm text-muted">
              Typical collaborations include vendor onboarding readiness reviews, banker certification
              sprints, marketing launch playbooks, UAT feedback consolidation, and executive reporting
              on product performance.
            </p>
          </Panel>
        </FadeIn>

        <FadeIn delay={0.05}>
          <Panel>
            <p className="text-sm font-semibold text-foreground">Project inquiry</p>
            <p className="mt-2 text-sm text-muted">
              Include stack context (APIs, payments, Core banking integrations) and the business KPIs
              you are optimizing—I will respond with concrete next steps.
            </p>
            <div className="mt-8">
              <ContactForm />
            </div>
          </Panel>
        </FadeIn>
      </div>
    </div>
  );
}
