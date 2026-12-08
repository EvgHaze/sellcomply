import { readdirSync, statSync, writeFileSync } from 'node:fs';
import { join, relative } from 'node:path';

const SITE = process.env.SITE_URL || 'https://evghaze.github.io';
const BASE = process.env.BASE_PATH ?? '/sellcomply';
const DIST = 'dist';

/** Collect every index.html in dist and emit sitemap.xml + robots.txt. */
function walk(dir, out = []) {
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    const st = statSync(full);
    if (st.isDirectory()) walk(full, out);
    else if (entry === 'index.html') out.push(full);
  }
  return out;
}

const files = walk(DIST);
const urls = files
  .map((f) => {
    let rel = relative(DIST, f).replace(/index\.html$/, '');
    rel = rel.replace(/\/$/, '');
    const path = `${BASE}/${rel}`.replace(/\/+/g, '/').replace(/\/$/, '') || BASE;
    return `${SITE}${path === '/' ? '' : path}/`.replace(/([^:])\/\/+/g, '$1/');
  })
  .sort();

const today = new Date().toISOString().slice(0, 10);
const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>${u}</loc><lastmod>${today}</lastmod></url>`).join('\n')}
</urlset>
`;

writeFileSync(join(DIST, 'sitemap.xml'), xml);
writeFileSync(
  join(DIST, 'robots.txt'),
  `User-agent: *\nAllow: /\nSitemap: ${SITE}${BASE}/sitemap.xml\n`,
);
console.log(`sitemap: ${urls.length} urls`);
