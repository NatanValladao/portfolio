import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const ssrDir = path.join(rootDir, 'dist-ssr');

const template = fs.readFileSync(path.join(distDir, 'index.html'), 'utf-8');
const ssrEntryUrl = pathToFileURL(path.join(ssrDir, 'entry-prerender.js')).href;
const { ALL_ROUTES, ROUTE_MAP, SITE, routeToPath, render } = await import(ssrEntryUrl);

const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: SITE.name,
  jobTitle: SITE.role,
  email: SITE.email,
  url: SITE.domain,
  sameAs: [SITE.githubUrl, SITE.linkedinUrl],
};

for (const route of ALL_ROUTES) {
  const meta = ROUTE_MAP[route];
  const urlPath = routeToPath(route);
  const canonicalUrl = urlPath === '/' ? `${SITE.domain}/` : `${SITE.domain}${urlPath}`;
  const htmlBody = render(route);

  const headTags = [
    `<title>${meta.pageTitle}</title>`,
    `<meta name="description" content="${meta.description}" />`,
    `<link rel="canonical" href="${canonicalUrl}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:title" content="${meta.pageTitle}" />`,
    `<meta property="og:description" content="${meta.description}" />`,
    `<meta property="og:url" content="${canonicalUrl}" />`,
    `<script type="application/ld+json">${JSON.stringify(personJsonLd)}</script>`,
  ].join('\n    ');

  const outHtml = template
    .replace('<!--app-head-->', headTags)
    .replace('<!--app-html-->', htmlBody);

  const targetPath =
    urlPath === '/'
      ? path.join(distDir, 'index.html')
      : path.join(distDir, urlPath.slice(1), 'index.html');

  fs.mkdirSync(path.dirname(targetPath), { recursive: true });
  fs.writeFileSync(targetPath, outHtml, 'utf-8');
  console.log(`Prerendered ${urlPath} -> ${path.relative(rootDir, targetPath)}`);
}

// Generate robots.txt and sitemap.xml
const robotsTxt = `User-agent: *\nAllow: /\nSitemap: ${SITE.domain}/sitemap.xml\n`;
fs.writeFileSync(path.join(distDir, 'robots.txt'), robotsTxt, 'utf-8');

const today = new Date().toISOString().slice(0, 10);
const urls = ALL_ROUTES.map((route) => {
  const p = routeToPath(route);
  const loc = p === '/' ? `${SITE.domain}/` : `${SITE.domain}${p}`;
  return `  <url>\n    <loc>${loc}</loc>\n    <lastmod>${today}</lastmod>\n  </url>`;
}).join('\n');

const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemapXml, 'utf-8');

fs.rmSync(ssrDir, { recursive: true, force: true });
console.log('Generated robots.txt, sitemap.xml and cleaned dist-ssr.');
