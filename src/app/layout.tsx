import type { Metadata } from "next";
import { Fraunces, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { SiteShell } from "@/components/layout/site-shell";
import { ThemeProvider } from "@/components/theme-provider";
import { getSiteUrl, siteContent } from "@/lib/site";

const body = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const display = Fraunces({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const baseUrl = getSiteUrl();

const structuredData = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: siteContent.person.fullName,
  jobTitle: siteContent.person.headline,
  description: siteContent.site.description,
  url: baseUrl,
  knowsAbout: siteContent.site.keywords,
  nationality: {
    "@type": "Country",
    name: "Ethiopia",
  },
};

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: {
    default: siteContent.site.title,
    template: `%s · ${siteContent.person.fullName}`,
  },
  description: siteContent.site.description,
  keywords: siteContent.site.keywords,
  authors: [{ name: siteContent.person.fullName }],
  creator: siteContent.person.fullName,
  openGraph: {
    type: "website",
    locale: siteContent.site.locale,
    url: baseUrl,
    siteName: siteContent.person.fullName,
    title: siteContent.site.title,
    description: siteContent.site.description,
  },
  twitter: {
    card: "summary_large_image",
    title: siteContent.site.title,
    description: siteContent.site.description,
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: baseUrl,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${body.variable} ${display.variable} h-full`}
      suppressHydrationWarning
    >
      <body className="min-h-full antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData),
          }}
        />
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <a href="#main-content" className="skip-link">
            Skip to content
          </a>
          <SiteShell>{children}</SiteShell>
        </ThemeProvider>
      </body>
    </html>
  );
}
