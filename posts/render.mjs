import { chromium } from '/var/www/html/old/career-ops/node_modules/playwright/index.mjs';
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
const dir = '/var/www/html/microservices/posts';
const posts = JSON.parse(readFileSync(dir + '/posts.json', 'utf8'));
const b = await chromium.launch();
for (const p of posts) {
  const pg = await b.newPage({ viewport: { width: p.w, height: p.h }, deviceScaleFactor: 1 });
  await pg.goto('file://' + dir + '/card.html?d=' + encodeURIComponent(JSON.stringify(p)));
  await pg.evaluate(() => document.fonts.ready); await pg.waitForTimeout(500);
  const out = p.id === 'og' ? '/var/www/html/microservices/site/media/og.jpg' : dir + '/out/' + p.id + '.jpg';
  mkdirSync(dir + '/out', { recursive: true });
  await pg.screenshot({ path: out, type: 'jpeg', quality: 88 });
  if (p.caption) writeFileSync(dir + '/out/' + p.id + '.txt', p.caption + '\n');
  console.log(out);
}
await b.close();
