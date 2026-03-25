import Link from "next/link";
import { siteContent } from "@/lib/site";

export function SiteFooter() {
  const year = new Date().getFullYear();
  const { person, contact, navigation } = siteContent;

  return (
    <footer className="border-t border-border/60 bg-surface/40">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-12 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <div>
          <p className="text-sm font-semibold text-foreground">{person.fullName}</p>
          <p className="mt-1 max-w-md text-sm text-muted">
            {person.tagline}
          </p>
        </div>
        <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted">
          {navigation.map((item) => (
            <Link key={item.href} href={item.href} className="hover:text-foreground">
              {item.label}
            </Link>
          ))}
        </div>
        <div className="text-sm text-muted">
          <a href={`mailto:${contact.email}`} className="hover:text-foreground">
            {contact.email}
          </a>
          <p className="mt-2 text-xs">© {year} {person.fullName}</p>
        </div>
      </div>
    </footer>
  );
}
