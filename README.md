# fluxa-docs-web

Landing page, documentation, and account control panel for [Fluxa](https://github.com/FluxaMedia/fluxa),
built with [Astro](https://astro.build) and deployed to GitHub Pages.

## Layout

```
src/content/docs/     documentation pages (Markdown), one directory per language
src/content/home/     docs landing page copy, one file per language
src/i18n/             interface strings and the locale list
src/pages/            landing page, docs home, account panel, search index endpoint
src/components/       site navigation, sidebar, on-this-page rail, landing illustrations
src/layouts/          wiki page shells
src/styles/           stylesheets for the landing page, wiki and account panel
src/plugins/          Markdown directives for callouts, FAQ blocks, card grids
public/               static assets, install script, small client scripts
```

The sidebar, search index, previous/next links, and "Updated" dates are all derived from the Markdown
files at build time. There is no list of pages to keep in sync by hand.

## Development

```bash
npm install
npm run dev      # local server with live reload
npm run build    # static output in dist/
npm run preview  # serve the built output
npm run translations  # per-language coverage and stale-translation report
```

## Editing documentation

See [CONTRIBUTING.md](CONTRIBUTING.md). In short: every page is a Markdown file in
`src/content/docs/en/`, and adding one is enough for it to appear in the sidebar and in search.

Translations go in `src/content/docs/<locale>/` under the same file name. English is the source language;
any page without a translation falls back to English and is marked in the sidebar, so a language can be
started without translating everything at once.

## Deployment

The site lives at <https://fluxamedia.pages.dev> (Cloudflare Pages, project `fluxamedia`), with a
copy on GitHub Pages so older links and the old `install.sh` address keep working.

Pushing to `master` triggers `.github/workflows/deploy.yml`, which publishes to both. The Cloudflare
job does nothing until the repository has the `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID`
secrets. The workflow checks out full history because the "Updated" date on each page comes from
`git log`.

To deploy to Cloudflare by hand:

```bash
npm run build
npx wrangler pages deploy dist --project-name fluxamedia --branch master
```

The build defaults to the root path. `SITE_URL` and `BASE_PATH` override it, which is how the GitHub
Pages copy is built for `/fluxa-web`.
