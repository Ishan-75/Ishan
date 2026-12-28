// Updates canonical URLs across index.html, robots.txt, and sitemap.xml
// Usage: node scripts/update-site-url.mjs https://your-project.vercel.app

import fs from 'node:fs';
import path from 'node:path';

const rawUrl = process.argv[2];
if (!rawUrl || !/^https?:\/\/.+/.test(rawUrl)) {
  console.error('Usage: node scripts/update-site-url.mjs https://your-domain.com');
  process.exit(1);
}

const siteUrl = rawUrl.replace(/\/+$/, '');
const today = new Date().toISOString().split('T')[0];

const files = [
  path.resolve('index.html'),
  path.resolve('public/robots.txt'),
  path.resolve('public/sitemap.xml'),
];

for (const file of files) {
  if (!fs.existsSync(file)) continue;
  let content = fs.readFileSync(file, 'utf8');
  content = content.replace(/https:\/\/ishan\.dev/g, siteUrl);
  if (file.endsWith('sitemap.xml')) {
    content = content.replace(
      /<lastmod>\d{4}-\d{2}-\d{2}<\/lastmod>/,
      `<lastmod>${today}</lastmod>`
    );
  }
  fs.writeFileSync(file, content, 'utf8');
  console.log(`Updated ${path.relative(process.cwd(), file)} -> ${siteUrl}`);
}
