import portfolioJson from "@/content/portfolio.json";

export type PortfolioData = typeof portfolioJson;

export const siteContent: PortfolioData = portfolioJson;

export function getSiteUrl() {
  const base = siteContent.site.baseUrl.replace(/\/$/, "");
  return base;
}
