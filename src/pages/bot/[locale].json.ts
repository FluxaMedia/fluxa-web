import { getCollection, render } from 'astro:content';
import type { APIRoute } from 'astro';
import { answersFrom } from '../../bot/docs';
import { localeOf, localePath, slugOf } from '../../lib/nav';
import { localeList } from '../../i18n/ui';

const SITE = 'https://fluxamedia.pages.dev';

export const getStaticPaths = () => localeList.map(locale => ({ params: { locale } }));

export const GET: APIRoute = async ({ params }) => {
  const pages = await getCollection('docs', entry => localeOf(entry) === params.locale && !entry.data.draft);
  const answers = await Promise.all(pages.map(async entry => answersFrom({
    title: entry.data.title,
    description: entry.data.description,
    body: entry.body ?? '',
    url: SITE + localePath(localeOf(entry), `/docs/${slugOf(entry)}`),
    headings: (await render(entry)).headings,
  })));
  return Response.json(answers.flat());
};
