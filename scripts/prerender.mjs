import { mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { build } from 'vite';
import { alternates, paths, SITE } from '../src/utils/routes.js';

const temp = await mkdtemp(resolve('.ssg-'));
try {
  await build({
    build: {
      ssr: 'src/entry-prerender.jsx',
      outDir: temp,
      copyPublicDir: false,
      rollupOptions: { output: { entryFileNames: 'entry.mjs' } },
    },
  });
  const { renderPage } = await import(pathToFileURL(join(temp, 'entry.mjs')));
  const template = await readFile('dist/index.html', 'utf8');
  if (!template.includes('<!--page-head-->') || !template.includes('<div id="root"></div>')) {
    throw new Error('The prerender template is missing its head or body marker.');
  }
  const indexable = !process.env.VERCEL_ENV || process.env.VERCEL_ENV === 'production';
  for (const [page, locales] of [...Object.entries(paths), ['notFound', { es: '/404' }]]) {
    for (const [language, path] of Object.entries(locales)) {
      const { head, body } = renderPage(page, language, indexable);
      const html = template
        .replace('<html lang="es">', () => `<html lang="${language}">`)
        .replace('<!--page-head-->', () => head)
        .replace('<div id="root"></div>', () => `<div id="root">${body}</div>`);
      const file = path === '/' ? 'dist/index.html' : `dist${path}.html`;
      await mkdir(dirname(file), { recursive: true });
      await writeFile(file, page === 'notFound' ? html.replace(/<!--contact-sdk-start-->[\s\S]*?<!--contact-sdk-end-->/, '').replace(/<script\b[^>]*type="module"[^>]*><\/script>/g, '') : html);
    }
  }

  const entries = Object.entries(paths).flatMap(([page, locales]) => Object.values(locales).map(path => {
    const links = Object.entries(alternates(page)).map(([code, alternate]) =>
      `    <xhtml:link rel="alternate" hreflang="${code}" href="${SITE + alternate}" />`).join('\n');
    return `  <url>\n    <loc>${SITE + path}</loc>\n${links}\n  </url>`;
  }));
  await writeFile('dist/sitemap.xml', [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
    ...entries,
    '</urlset>\n',
  ].join('\n'));
} finally {
  await rm(temp, { recursive: true, force: true });
}
