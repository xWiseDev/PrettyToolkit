// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import { readFileSync, readdirSync } from 'node:fs';

/** Sitemap dates of the articles, read from their front matter: address -> date of the last change. */
const blogDates = new Map(
  readdirSync('./src/content/blog', { recursive: true, encoding: 'utf8' })
    .filter((file) => file.endsWith('.md'))
    .map((file) => {
      const text = readFileSync(`./src/content/blog/${file}`, 'utf8');
      const field = (name) => text.match(new RegExp(`^${name}: (.+)$`, 'm'))?.[1] ?? '';
      return [`https://prettytoolkit.com/blog/${field('slug')}/`, new Date(field('updated')).toISOString()];
    })
);

export default defineConfig({
  site: 'https://prettytoolkit.com',
  output: 'static',
  integrations: [
    sitemap({
      filter: (page) => !page.endsWith('/terms/'),
      lastmod: new Date('2026-06-15'),
      changefreq: 'weekly',
      serialize(item) {
        if (item.url === 'https://prettytoolkit.com/') {
          item.priority = 1;
        } else if (/\/(luxira|sincefy|sopora|bpivy)\/$/.test(item.url)) {
          item.priority = 0.9;
        } else if (item.url.endsWith('/support/') || item.url.endsWith('/about/')) {
          item.priority = 0.7;
        } else if (item.url.endsWith('/facts/')) {
          item.priority = 0.7;
          item.lastmod = new Date('2026-12-25').toISOString();
        } else if (blogDates.has(item.url)) {
          item.priority = 0.6;
          item.lastmod = blogDates.get(item.url);
        } else if (item.url.endsWith('/blog/')) {
          item.priority = 0.7;
          item.lastmod = [...blogDates.values()].sort().at(-1);
        } else {
          item.priority = 0.5;
        }

        return item;
      },
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
