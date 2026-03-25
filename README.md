# Helen Tigistu — Fintech Portfolio

Production-ready marketing and hiring site built with **Next.js (App Router)**, **React 19**, **TypeScript**, **Tailwind CSS v4**, **Framer Motion**, and **next-themes** for accessible light/dark experiences. Content is centralized in `src/content/portfolio.json` for quick edits without touching layout code.

## Features

- Fintech-focused narrative with metric-driven achievements, timelines, and project case studies
- Responsive shell with skip-link navigation, sticky header, and polished typography (Plus Jakarta Sans + Fraunces)
- SEO metadata, Open Graph image route (`src/app/opengraph-image.tsx`), `sitemap.xml`, `robots.txt`, and JSON-LD `Person` schema
- Contact form that composes a `mailto:` draft (no backend required) plus direct email, phone, and WhatsApp deep links
- Resume page with PDF embed + download controls (add your file—see below)

## Getting started

```bash
npm install
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000).

```bash
npm run build
npm start
```

## Editing content

Update **`src/content/portfolio.json`** for:

- Profile, SEO keywords, and base URL (`site.baseUrl` should match your Vercel domain)
- Navigation labels and routes
- Experience, projects, skills, education, languages, and contact channels

Replace placeholder contact values (`contact.email`, `contact.phone`, `contact.whatsappE164`) with production details. The WhatsApp link uses the international format without `+` (for example, `2519xxxxxxxx`).

## Resume PDF

1. Export your final resume as a PDF.
2. Save it to `public/documents/helen-tigistu-resume.pdf` (or update `resume.filePath` / `resume.fileName` inside `portfolio.json`).
3. Re-deploy so `/resume` and all download buttons serve the new asset.

See `public/documents/ADD_RESUME_HERE.txt` for a short reminder.

## Visual assets

- `public/images/hero-grid.svg` — hero decoration (swap with branded art if desired)
- `public/images/avatar-placeholder.svg` — optional headshot placeholder

## Deploying to Vercel

1. Push the project to GitHub, GitLab, or Bitbucket (or import manually from the Vercel dashboard).
2. In [vercel.com/new](https://vercel.com/new), import the repository.
3. Vercel auto-detects Next.js. Keep the default build command (`next build`) and output settings.
4. Add a production environment variable only if you later integrate a form API—`mailto` works out of the box.
5. After the first deploy, set `site.baseUrl` inside `portfolio.json` to your live URL (for example, `https://your-domain.vercel.app`) so canonical links, Open Graph URLs, and structured data stay accurate. Redeploy after editing.

Optional: connect a custom domain inside **Project → Settings → Domains**.

## Stack reference

| Layer        | Choice                          |
| ------------ | ------------------------------- |
| Framework    | Next.js 16 App Router           |
| Styling      | Tailwind CSS v4                 |
| Motion       | Framer Motion                   |
| Theming      | next-themes                     |
| Content      | `src/content/portfolio.json`    |
| Hosting target | Vercel                        |

## License

Private portfolio—reuse only with permission from Helen Tigistu.
