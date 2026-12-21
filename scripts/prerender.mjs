import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const ssrDir = path.join(rootDir, 'dist-ssr');

const template = fs.readFileSync(path.join(distDir, 'index.html'), 'utf-8');
const ssrEntryUrl = pathToFileURL(path.join(ssrDir, 'entry-prerender.js')).href;
const { ALL_LOCALES, ALL_ROUTES, PORTFOLIO_BY_LOCALE, routeToPath, render } = await import(ssrEntryUrl);

const defaultSite = PORTFOLIO_BY_LOCALE.en.site;
const sitemapEntries = [];

function toAbsoluteUrl(urlPath) {
  return urlPath === '/' ? `${defaultSite.domain}/` : `${defaultSite.domain}${urlPath}`;
}

for (const locale of ALL_LOCALES) {
  const content = PORTFOLIO_BY_LOCALE[locale];
  const { site, routeMap } = content;

  const personJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: site.name,
    jobTitle: site.role,
    email: site.email,
    url: site.domain,
    sameAs: [site.githubUrl, site.linkedinUrl],
  };

  for (const route of ALL_ROUTES) {
    const meta = routeMap[route];
    const urlPath = routeToPath(route, locale);
    const canonicalUrl = toAbsoluteUrl(urlPath);
    const enUrl = toAbsoluteUrl(routeToPath(route, 'en'));
    const ptUrl = toAbsoluteUrl(routeToPath(route, 'pt'));
    const htmlBody = render(route, locale);

    const headTags = [
      `<title>${meta.pageTitle}</title>`,
      `<meta name="description" content="${meta.description}" />`,
      `<link rel="canonical" href="${canonicalUrl}" />`,
      `<link rel="alternate" hreflang="en" href="${enUrl}" />`,
      `<link rel="alternate" hreflang="pt-BR" href="${ptUrl}" />`,
      `<link rel="alternate" hreflang="x-default" href="${enUrl}" />`,
      `<meta property="og:type" content="website" />`,
      `<meta property="og:locale" content="${site.ogLocale}" />`,
      `<meta property="og:title" content="${meta.pageTitle}" />`,
      `<meta property="og:description" content="${meta.description}" />`,
      `<meta property="og:url" content="${canonicalUrl}" />`,
      `<script type="application/ld+json">${JSON.stringify(personJsonLd)}</script>`,
    ].join('\n    ');

    const outHtml = template
      .replace('<html lang="en">', `<html lang="${site.htmlLang}">`)
      .replace('<!--app-head-->', headTags)
      .replace('<!--app-html-->', htmlBody);

    const targetPath =
      urlPath === '/'
        ? path.join(distDir, 'index.html')
        : path.join(distDir, urlPath.slice(1), 'index.html');

    fs.mkdirSync(path.dirname(targetPath), { recursive: true });
    fs.writeFileSync(targetPath, outHtml, 'utf-8');
    sitemapEntries.push(canonicalUrl);
    console.log(`Prerendered [${locale}] ${urlPath} -> ${path.relative(rootDir, targetPath)}`);
  }
}

// Generate robots.txt and sitemap.xml
const robotsTxt = `User-agent: *\nAllow: /\nSitemap: ${defaultSite.domain}/sitemap.xml\n`;
fs.writeFileSync(path.join(distDir, 'robots.txt'), robotsTxt, 'utf-8');

const today = new Date().toISOString().slice(0, 10);
const urls = sitemapEntries
  .map((loc) => `  <url>\n    <loc>${loc}</loc>\n    <lastmod>${today}</lastmod>\n  </url>`)
  .join('\n');

const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemapXml, 'utf-8');

fs.rmSync(ssrDir, { recursive: true, force: true });
console.log('Generated robots.txt, sitemap.xml and cleaned dist-ssr.');
