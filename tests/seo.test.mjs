import { readFile, access } from 'node:fs/promises';
import { join } from 'node:path';
import test from 'node:test';
import assert from 'node:assert/strict';
import { alternates, paths, resolveRoute, SITE } from '../src/utils/routes.js';

const fileFor = path => path === '/' ? 'dist/index.html' : `dist${path}.html`;
const tagCount = (html, pattern) => [...html.matchAll(pattern)].length;
const escape = input => input.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const homeLabels = {"es":"Volver a la página principal","en":"Back to the homepage","de":"Zurück zur Startseite"};
const robotsMode = !process.env.VERCEL_ENV || process.env.VERCEL_ENV === 'production' ? 'index, follow, max-image-preview:large' : 'noindex, follow';

test('all sitemap URLs have full pre-rendered pages, consistent head tags and real assets', async () => {
  const sitemap = await readFile('dist/sitemap.xml', 'utf8');
  assert.equal(tagCount(sitemap, /<url>/g), 6);
  assert.match(await readFile('dist/robots.txt', 'utf8'), /Sitemap: https:\/\/www\.travelmaximizers\.com\/sitemap\.xml/);
  const titles = new Set();
  for (const [page, locales] of Object.entries(paths)) {
    for (const [language, path] of Object.entries(locales)) {
      const currentUrl = SITE + path;
      const html = await readFile(fileFor(path), 'utf8');
      assert.deepEqual(resolveRoute(path), { page, language });
      assert.match(html, new RegExp(`<html lang="${language}">`));
      assert.equal(tagCount(html, /<h1(?:\s|>)/g), 1);
      const title = html.match(/<title>([^<]+)<\/title>/)?.[1];
      assert.ok(title && !titles.has(title));
      titles.add(title);
      assert.equal(tagCount(html, /rel="canonical"/g), 1);
      assert.ok(html.includes(`rel="canonical" href="${currentUrl}"`));
      assert.ok(html.includes(`name="robots" content="${robotsMode}"`));
      const entry = sitemap.split('<url>').find(node => node.includes(`<loc>${currentUrl}</loc>`));
      assert.ok(entry);
      for (const [code, alternatePath] of Object.entries(alternates(page))) {
        assert.match(html, new RegExp(`rel="alternate" hrefLang="${code}" href="${escape(SITE + alternatePath)}"`, 'i'));
        assert.ok(entry.includes(`hreflang="${code}" href="${SITE + alternatePath}"`));
      }
      assert.equal(tagCount(html, /type="application\/ld\+json"/g), 1);
      const schema = JSON.parse(html.match(/<script type="application\/ld\+json">(.*?)<\/script>/s)[1]);
      assert.equal(schema['@graph'].find(item => item['@type'] === 'WebPage').url, currentUrl);
      assert.ok(html.includes('Shibuya Sky') && html.includes('WhatsApp'));
      assert.equal(tagCount(html, /cdn\.jsdelivr\.net.*?email\.min\.js/g), 1);
      assert.ok(!html.includes('file:///'));
      const header = html.match(/<header\b[^>]*role="banner"[\s\S]*?<\/header>/)?.[0];
      assert.ok(header, `missing shared header on ${path}`);
      for (const [locale, localizedPath] of Object.entries(locales)) {
        assert.match(header, new RegExp(`<a[^>]+href="${escape(localizedPath)}"[^>]+hrefLang="${locale}"`, 'i'));
      }
      const prefix = page === 'home' ? '' : paths.home[language];
      for (const section of ['inicio', 'nosotros', 'como-funciona', 'servicios', 'suggested-destinations', 'contacto', 'faq']) {
        assert.ok(header.includes(`href="${prefix}#${section}"`), `missing header link to ${section} on ${path}`);
      }
      if (page === 'home') {
        assert.match(html, /id="faq-answer-1"/);
        assert.match(html, /hidden[^>]+id="faq-answer-1"/);
        assert.ok(html.includes('id="servicios"') && html.includes('640w'));
        const destinationSection = html.match(/<section\b[^>]*id="suggested-destinations"[\s\S]*?<\/section>/)?.[0];
        assert.ok(destinationSection);
        const cards = [...destinationSection.matchAll(/<article\b[\s\S]*?<\/article>/g)].map(match => match[0]);
        assert.equal(cards.length, 14);
        assert.match(cards[0], /src="[^"]*\/japon-[^"]+\.jpg"/);
        assert.ok(cards[0].includes(`href="${paths.japan[language]}"`));
        assert.ok(cards.slice(1).every(card => card.includes('<button') && !card.includes(`href="${paths.japan[language]}"`)));
      } else {
        assert.ok(html.includes(`href="${paths.home[language]}#servicios"`));
        assert.match(html, new RegExp(`<a href="${escape(paths.home[language])}"[^>]+>${homeLabels[language]}</a></div></section></main>`));
      }
      const localAssets = [...html.matchAll(/(?:src|href)="(\/(?:assets|images)\/[^"]+)"/g)].map(match => match[1]);
      const allAssets = new Set([...localAssets, '/images/travel-maximizers-social.jpg', '/images/laura-david-tailandia-1200.webp']);
      for (const asset of allAssets) await access(join('dist', asset));
    }
  }
});

test('unknown paths are not rewritten to the homepage; 404 is excluded', async () => {
  const conf = JSON.parse(await readFile('vercel.json', 'utf8'));
  assert.equal(conf.cleanUrls, true);
  assert.equal(conf.trailingSlash, false);
  assert.equal(conf.rewrites, undefined);
  assert.deepEqual(conf.redirects, [{ source: '/es', destination: '/', permanent: true }]);
  assert.equal(resolveRoute('/missing').page, 'notFound');
  const errorPage = await readFile('dist/404.html', 'utf8');
  assert.match(errorPage, /name="robots" content="noindex"/);
  assert.doesNotMatch(errorPage, /rel="canonical"|type="module"|email\.min\.js/);
});
