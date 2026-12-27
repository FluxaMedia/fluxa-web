import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import remarkDirective from 'remark-directive';
import { remarkFluxaDirectives, remarkBaseLinks } from './src/plugins/remark-fluxa.mjs';

const site = process.env.SITE_URL ?? 'https://fluxamedia.pages.dev';
const base = process.env.BASE_PATH ?? '/';

export default defineConfig({
  site,
  base,
  trailingSlash: 'ignore',
  devToolbar: { enabled: false },
  integrations: [react()],
  vite: {
    define: { 'import.meta.env.VITE_FLUXA_TARGET': JSON.stringify('web') },
    worker: { format: 'es' },
  },
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'tr'],
    routing: { prefixDefaultLocale: false },
  },
  markdown: {
    remarkPlugins: [remarkDirective, [remarkBaseLinks, { base }], [remarkFluxaDirectives, { base }]],
    shikiConfig: { theme: 'github-dark-default', wrap: true },
  },
});
