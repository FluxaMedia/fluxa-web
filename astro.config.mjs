import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import remarkDirective from 'remark-directive';
import { remarkFluxaDirectives, remarkBaseLinks } from './src/plugins/remark-fluxa.mjs';

export default defineConfig({
  site: 'https://fluxamedia.github.io',
  base: '/fluxa-web',
  trailingSlash: 'ignore',
  devToolbar: { enabled: false },
  redirects: { '/linux': '/fluxa-web/docs/platform-install#linux' },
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
    remarkPlugins: [remarkDirective, remarkFluxaDirectives, remarkBaseLinks],
    shikiConfig: { theme: 'github-dark-default', wrap: true },
  },
});
