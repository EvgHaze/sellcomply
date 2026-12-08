import { readFileSync } from 'node:fs';

const SITE = process.env.SITE_URL || 'https://evghaze.github.io';
const BASE = process.env.BASE_PATH ?? '/sellcomply';
const key = readFileSync('public/indexnow-key.txt', 'utf8').trim();

const res = await fetch(`${SITE}${BASE}/sitemap.xml`);
const xml = await res.text();
const urls = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);
console.log(`submitting ${urls.length} urls`);

const body = {
  host: new URL(SITE).host,
  key,
  keyLocation: `${SITE}${BASE}/indexnow-key.txt`,
  urlList: urls,
};

const r = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify(body),
});
console.log('indexnow status', r.status, r.statusText);
