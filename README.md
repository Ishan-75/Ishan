# ISHAN.DEV — Developer Portfolio

Personal portfolio of **Ishan R**, B.Tech Mechatronics Engineering student at Puducherry Technological University and full-stack developer.

Built with **React 18**, **Vite**, **Tailwind CSS**, **Ionic React**, **Framer Motion**, **Lucide React**, and custom React Bits-inspired interactive components.

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Deploy to Vercel & Push to GitHub

The included `.gitignore` automatically excludes `node_modules/`, `dist/`, `.vercel/`, and the local reference project clones so your GitHub repository stays clean.

```bash
git init
git add .
git commit -m "Initial commit: ISHAN.DEV portfolio"
git branch -M main
git remote add origin https://github.com/Ishan-75/<your-portfolio-repo>.git
git push -u origin main
```

1. Import the GitHub repository in **Vercel** (`Framework Preset: Vite`, `Build Command: npm run build`, `Output Directory: dist`).
2. Copy your deployed domain (e.g. `https://ishan-dev.vercel.app` or your custom domain) and update all SEO canonical/sitemap/OG URLs in one command:
   ```bash
   node scripts/update-site-url.mjs https://your-actual-domain.vercel.app
   ```
3. Commit and push the updated `index.html`, `public/robots.txt`, and `public/sitemap.xml` — Vercel will automatically redeploy.

## Google Search Console Setup

1. Go to [Google Search Console](https://search.google.com/search-console) and add your deployed URL as a **URL prefix** property.
2. Verify ownership using **HTML tag** (paste the token into the commented `google-site-verification` meta tag in `index.html`) or **HTML file upload** (`public/googleXXXX.html` — already bypassed by `vercel.json`).
3. Submit your sitemap URL:
   ```
   https://your-actual-domain.vercel.app/sitemap.xml
   ```
4. Inspect the homepage URL and click **Request Indexing**.

## SEO Checklist Included

- Unique `<title>`, meta description, canonical URL, `robots` / `googlebot` max-preview tags
- Branded `1200×630` Open Graph & Twitter Card image (`public/images/og-image.jpg`)
- SVG + PNG favicons (`32×32`, `180×180` Apple touch icon, `192×192`, `512×512`) and `site.webmanifest`
- Connected JSON-LD `@graph` (`Person`, `WebSite`, `ProfilePage`, and `ItemList` of all 6 `SoftwareSourceCode` projects)
- XML sitemap with Google Image sitemap extensions (`public/sitemap.xml`)
- Crawl directives (`public/robots.txt`)
- Non-JS semantic `<noscript>` fallback in `index.html`
- Security & caching headers in `vercel.json` (`HSTS`, `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, immutable `/assets/` cache)
- Accessible HTML landmarks, skip link, keyboard focus states, and `prefers-reduced-motion` support
