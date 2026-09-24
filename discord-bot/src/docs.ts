import { readFile, readdir } from 'node:fs/promises';
import { dirname, extname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

export type Locale = string;

export type DocRecord = {
  id: string;
  locale: Locale;
  slug: string;
  pageTitle: string;
  title: string;
  description: string;
  section: string;
  content: string;
  searchableContent: string;
  url: string;
  kind: 'page' | 'section' | 'faq';
};

export type SearchResult = DocRecord & { score: number };

const STOP_WORDS = new Set([
  'a', 'about', 'an', 'and', 'are', 'can', 'do', 'does', 'for', 'how', 'i',
  'in', 'is', 'it', 'my', 'of', 'on', 'or', 'the', 'to', 'use', 'what', 'where',
  'why', 'with', 'bir', 'bu', 'da', 'de', 'en', 'için', 'ile', 'mi', 'mı', 'mu',
  'mü', 'nasıl', 'ne', 'neden', 'nedir', 'nerede', 'hangi', 'hangisi', 'olan', 've', 'ya', 'yapabilirim',
].map(normalize));

function normalize(value: string): string {
  return value
    .toLocaleLowerCase('tr-TR')
    .replace(/ı/g, 'i')
    .replace(/[\u0027\u2019]/g, '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/ğ/g, 'g')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

function tokens(value: string): string[] {
  return allTokens(value)
    .split(/\s+/)
    .filter(token => token.length > 1 && !STOP_WORDS.has(token));
}

function allTokens(value: string): string {
  return normalize(value);
}

function slugify(value: string): string {
  return normalize(value).replace(/\s+/g, '-');
}

function frontmatterValue(frontmatter: string, key: string): string {
  const match = frontmatter.match(new RegExp(`^${key}:\\s*["']?(.+?)["']?\\s*$`, 'm'));
  return match?.[1]?.trim() ?? '';
}

function parseMarkdownFile(raw: string) {
  const match = raw.match(/^---\s*\n([\s\S]*?)\n---\s*\n?([\s\S]*)$/);
  if (!match) throw new Error('Missing frontmatter');

  const frontmatter = match[1];
  return {
    title: frontmatterValue(frontmatter, 'title'),
    description: frontmatterValue(frontmatter, 'description'),
    section: frontmatterValue(frontmatter, 'section'),
    body: match[2],
  };
}

function stripMarkdown(value: string): string {
  return value
    .replace(/```[\s\S]*?```/g, block => block.replace(/```[a-z]*\n?/gi, ''))
    .replace(/<[^>]*>/g, ' ')
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/:::\w+(?:\[([^\]]*)\])?/g, '$1 ')
    .replace(/^:::\s*$/gm, ' ')
    .replace(/^\s{0,3}#{1,6}\s*/gm, '')
    .replace(/^\s*[-*+]\s+/gm, '')
    .replace(/[|*_~`>]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function discordContent(value: string): string {
  return value
    .replace(/<[^>]*>/g, ' ')
    .replace(/:::\w+(?:\[([^\]]*)\])?/g, '$1 ')
    .replace(/^:::\s*$/gm, '')
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '[$1]($2)')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

function similarToken(left: string, right: string): boolean {
  if (left === right) return true;
  const minimumLength = Math.min(left.length, right.length);
  return minimumLength >= 4 && (left.startsWith(right) || right.startsWith(left));
}

async function markdownFiles(root: string): Promise<string[]> {
  const locales = await readdir(root, { withFileTypes: true });
  const files: string[] = [];
  for (const locale of locales) {
    if (!locale.isDirectory() || locale.name.startsWith('.')) continue;
    const entries = await readdir(join(root, locale.name), { withFileTypes: true });
    files.push(
      ...entries
        .filter(entry => entry.isFile() && extname(entry.name) === '.md')
        .map(entry => join(root, locale.name, entry.name)),
    );
  }
  return files.sort();
}

function recordsFromMarkdown(
  filePath: string,
  raw: string,
  docsBaseUrl: string,
  defaultLocale: Locale,
): DocRecord[] {
  const parsed = parseMarkdownFile(raw);
  const normalizedPath = filePath.replace(/\\/g, '/');
  const locale = normalizedPath.match(/\/docs\/([^/]+)\//)?.[1] ?? defaultLocale;
  const slug = normalizedPath.match(/\/docs\/[^/]+\/(.+)\.md$/)?.[1] ?? '';
  const pageUrl = `${docsBaseUrl.replace(/\/$/, '')}${locale === defaultLocale ? '' : `/${locale}`}/docs/${slug}`;
  const records: DocRecord[] = [];
  const faqPattern = /:::faq\[([^\]]+)\]\s*([\s\S]*?)\n:::/g;
  const faqMatches = [...parsed.body.matchAll(faqPattern)];

  if (faqMatches.length > 0) {
    for (const faq of faqMatches) {
      const title = faq[1].trim();
      const content = discordContent(faq[2]);
      records.push({
        id: `${locale}:${slug}:faq:${slugify(title)}`,
        locale,
        slug,
        pageTitle: parsed.title,
        title,
        description: parsed.description,
        section: parsed.section,
        content,
        searchableContent: stripMarkdown(`${title} ${content}`),
        url: pageUrl,
        kind: 'faq',
      });
    }
    return records;
  }

  // Index nested headings too. Important answers such as "How to use Usenet"
  // live under a page-level section and should be searchable on their own.
  const headingPattern = /^#{2,6}\s+(.+)$/gm;
  const headings = [...parsed.body.matchAll(headingPattern)];
  if (headings.length === 0) {
    const content = discordContent(parsed.body);
    records.push({
      id: `${locale}:${slug}:page`, locale, slug, pageTitle: parsed.title,
      title: parsed.title, description: parsed.description, section: parsed.section,
      content, searchableContent: stripMarkdown(`${parsed.title} ${parsed.description} ${content}`),
      url: pageUrl, kind: 'page',
    });
    return records;
  }

  const intro = parsed.body.slice(0, headings[0].index).trim();
  if (intro) {
    const content = discordContent(intro);
    records.push({
      id: `${locale}:${slug}:intro`, locale, slug, pageTitle: parsed.title,
      title: parsed.title, description: parsed.description, section: parsed.section,
      content, searchableContent: stripMarkdown(`${parsed.title} ${parsed.description} ${content}`),
      url: pageUrl, kind: 'page',
    });
  }

  headings.forEach((heading, index) => {
    const start = (heading.index ?? 0) + heading[0].length;
    const end = headings[index + 1]?.index ?? parsed.body.length;
    const content = discordContent(parsed.body.slice(start, end));
    if (!content) return;
    const title = heading[1].trim();
    records.push({
      id: `${locale}:${slug}:section:${slugify(title)}`,
      locale,
      slug,
      pageTitle: parsed.title,
      title,
      description: parsed.description,
      section: parsed.section,
      content,
      searchableContent: stripMarkdown(`${parsed.title} ${title} ${parsed.description} ${content}`),
      url: `${pageUrl}#${slugify(title)}`,
      kind: 'section',
    });
  });
  return records;
}

export class DocsIndex {
  private records: DocRecord[] = [];
  private loadedAt = 0;
  private localeVocabulary = new Map<Locale, Set<string>>();

  constructor(
    private readonly docsRoot: string = resolve(dirname(fileURLToPath(import.meta.url)), '../../src/content/docs'),
    private readonly docsBaseUrl = 'https://fluxamedia.github.io/fluxa-web',
    private readonly defaultLocale = 'en',
  ) {}

  async load(): Promise<void> {
    const files = await markdownFiles(this.docsRoot);
    const loaded: DocRecord[] = [];
    for (const file of files) {
      try {
        loaded.push(...recordsFromMarkdown(
          file,
          await readFile(file, 'utf8'),
          this.docsBaseUrl,
          this.defaultLocale,
        ));
      } catch (error) {
        console.warn(`[docs] Skipping ${file}: ${(error as Error).message}`);
      }
    }
    this.records = loaded;
    this.localeVocabulary = new Map();
    for (const record of this.records) {
      const vocabulary = this.localeVocabulary.get(record.locale) ?? new Set<string>();
      for (const token of allTokens(`${record.title} ${record.description} ${record.searchableContent}`).split(/\s+/)) {
        if (token.length > 1) vocabulary.add(token);
      }
      this.localeVocabulary.set(record.locale, vocabulary);
    }
    this.loadedAt = Date.now();
    console.log(`[docs] Indexed ${this.records.length} answer sections from ${files.length} Markdown files.`);
  }

  search(query: string, limit = 3, preferredLocale?: Locale): SearchResult[] {
    const rawTokens = tokens(query);
    if (rawTokens.length === 0) return [];
    const meaningfulPhrase = rawTokens.join(' ');
    const inferredLocale = preferredLocale ?? this.inferLocale(query);

    // "how do I use Fluxa?" contains no searchable subject after stop-word
    // removal. A deterministic, useful default is safer than selecting an
    // arbitrary FAQ that happens to mention the product name.
    if (rawTokens.length === 1 && rawTokens[0] === 'fluxa') {
      const overview = this.records.find(record =>
        record.locale === inferredLocale && record.slug === 'what-is-fluxa' && record.kind === 'section') ??
        this.records.find(record =>
          record.locale === this.defaultLocale && record.slug === 'what-is-fluxa' && record.kind === 'section');
      return overview ? [{ ...overview, score: 100 }] : [];
    }

    return this.records
      .map(record => {
        const recordTitle = normalize(record.title);
        const pageTitle = normalize(record.pageTitle);
        const description = normalize(record.description);
        const content = normalize(record.searchableContent);
        const titleTokens = new Set(tokens(recordTitle));
        const pageTitleTokens = new Set(tokens(pageTitle));
        const descriptionTokens = new Set(tokens(description));
        const contentTokens = new Set(tokens(content));
        let score = 0;
        if (recordTitle === meaningfulPhrase) score += 44;
        else if (recordTitle.includes(meaningfulPhrase)) score += 28;
        let matchedTokens = 0;
        for (const rawToken of rawTokens) {
          const titleHasExact = titleTokens.has(rawToken);
          const titleHasSimilar = [...titleTokens].some(token => similarToken(token, rawToken));
          const pageTitleHasExact = pageTitleTokens.has(rawToken);
          const pageTitleHasSimilar = [...pageTitleTokens].some(token => similarToken(token, rawToken));
          const descriptionHasExact = descriptionTokens.has(rawToken);
          const contentHasExact = contentTokens.has(rawToken);
          const contentHasSimilar = [...contentTokens].some(token => similarToken(token, rawToken));

          if (titleHasExact) {
            score += 24;
            matchedTokens += 1;
          } else if (titleHasSimilar) {
            score += 15;
            matchedTokens += 1;
          } else if (pageTitleHasExact) {
            score += 7;
            matchedTokens += 1;
          } else if (pageTitleHasSimilar) {
            score += 5;
            matchedTokens += 1;
          } else if (descriptionHasExact) {
            score += 6;
            matchedTokens += 1;
          } else if (contentHasExact) {
            score += 3;
            matchedTokens += 1;
          } else if (contentHasSimilar) {
            score += 1;
            matchedTokens += 1;
          }
        }
        if (matchedTokens === 0) return { ...record, score: 0 };
        if (rawTokens.length > 1) {
          // Do not answer from a document that only mentions one broad word
          // from a multi-word question. A confident miss is better than an
          // unrelated FAQ.
          if (matchedTokens < Math.ceil(rawTokens.length * 0.66)) {
            return { ...record, score: 0 };
          }
          score += Math.round((matchedTokens / rawTokens.length) * 8);
          score -= (rawTokens.length - matchedTokens) * 5;
        }
        if (inferredLocale && record.locale === inferredLocale) score += 6;
        if (record.locale === this.defaultLocale) score += 1;
        if (record.kind === 'faq') score += 1;
        return { ...record, score };
      })
      .filter(result => result.score >= 10)
      .sort((a, b) => b.score - a.score || a.title.localeCompare(b.title))
      .slice(0, limit);
  }

  private inferLocale(query: string): Locale | undefined {
    const queryTokens = allTokens(query).split(/\s+/).filter(token => token.length > 1);
    if (queryTokens.length === 0) return undefined;

    const ranked = [...this.localeVocabulary.entries()]
      .map(([locale, vocabulary]) => ({
        locale,
        score: queryTokens.reduce((total, token) => total + (vocabulary.has(token) ? 1 : 0), 0),
      }))
      .sort((a, b) => b.score - a.score);
    const best = ranked[0];
    const second = ranked[1];
    return best && best.score > 0 && (!second || best.score > second.score)
      ? best.locale
      : undefined;
  }

  get stats() {
    return {
      records: this.records.length,
      locales: [...new Set(this.records.map(record => record.locale))].sort().join(', ') || 'none',
      loadedAt: this.loadedAt ? new Date(this.loadedAt) : null,
      docsRoot: this.docsRoot,
    };
  }
}
