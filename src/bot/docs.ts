export type Answer = {
  title: string;
  page: string;
  url: string;
  text: string;
  titleWords: string[];
  pageWords: string[];
  words: string[];
};

const STOP_WORDS = new Set([
  'a', 'about', 'an', 'and', 'are', 'can', 'do', 'does', 'for', 'how', 'i', 'in', 'is', 'it', 'my', 'of', 'on', 'or',
  'the', 'to', 'use', 'what', 'where', 'why', 'with', 'fluxa',
  'bir', 'bu', 'da', 'de', 'en', 'icin', 'ile', 'mi', 'mu', 'nasil', 'ne', 'neden', 'nedir', 'nerede', 'hangi',
  'hangisi', 'olan', 've', 'ya', 'yapabilirim',
]);
const LONGEST = 1800;

const plain = (value: string) =>
  value.toLocaleLowerCase('tr').replace(/ı/g, 'i').replace(/['’]/g, '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();

export const wordsOf = (value: string) => [...new Set(plain(value).split(' ').filter(word => word.length > 1 && !STOP_WORDS.has(word)))];

function forDiscord(markdown: string, pageUrl: string) {
  const text = markdown
    .replace(/:::faq\[([^\]]+)\]/g, '**$1**')
    .replace(/:::\w+(?:\[([^\]]*)\])?/g, '$1')
    .replace(/^:::\s*$/gm, '')
    .replace(/<[^>]*>/g, '')
    .replace(/^#{3,6}\s+(.+)$/gm, '**$1**')
    .replace(/\]\((?!https?:)([^)]+)\)/g, (_, href) => `](${new URL(href, pageUrl).href})`)
    .replace(/\n{3,}/g, '\n\n')
    .trim();
  return text.length > LONGEST ? `${text.slice(0, LONGEST).replace(/\s+\S*$/, '')}…` : text;
}

type Page = { title: string; description: string; body: string; url: string; headings: { slug: string; text: string }[] };

export function answersFrom({ title: page, description, body, url, headings }: Page): Answer[] {
  const answer = (title: string, markdown: string, hash = ''): Answer => ({
    title,
    page,
    url: hash ? `${url}#${hash}` : url,
    text: forDiscord(markdown, url),
    titleWords: wordsOf(title),
    pageWords: wordsOf(page),
    words: wordsOf(`${title} ${description} ${markdown}`),
  });
  const faqs = [...body.matchAll(/:::faq\[([^\]]+)\]\s*([\s\S]*?)\n:::/g)];
  if (faqs.length) return faqs.map(([, question, text]) => answer(question, text));

  const [intro, ...sections] = body.split(/^(?=##\s)/m);
  const parts = sections.map(section => {
    const [heading, ...rest] = section.split('\n');
    const title = heading.replace(/^##\s+/, '').trim();
    return answer(title, rest.join('\n'), headings.find(({ text }) => text === title)?.slug);
  });
  const inside = parts.map(part => `- [${part.title}](${part.url})`).join('\n');
  return [answer(page, [description, intro.trim(), inside].filter(Boolean).join('\n\n')), ...parts].filter(({ text }) => text);
}

const alike = (a: string, b: string) => a === b || (Math.min(a.length, b.length) >= 4 && (a.startsWith(b) || b.startsWith(a)));

function score(answer: Answer, wanted: string[]) {
  let total = 0;
  let matched = 0;
  for (const word of wanted) {
    const points =
      answer.titleWords.includes(word) ? 24 + 8 / answer.titleWords.length
      : answer.titleWords.some(other => alike(other, word)) ? 15
      : answer.pageWords.includes(word) ? 9
      : answer.words.includes(word) ? 5
      : answer.words.some(other => alike(other, word)) ? 2
      : 0;
    total += points;
    if (points) matched++;
  }
  return matched >= Math.ceil(wanted.length * 0.66) ? total / wanted.length : 0;
}

export function search(answers: Answer[], question: string, limit: number): Answer[] {
  const wanted = wordsOf(question);
  if (!wanted.length) return [];
  return answers
    .map(answer => ({ answer, points: score(answer, wanted) }))
    .filter(({ points }) => points >= 4)
    .sort((a, b) => b.points - a.points)
    .slice(0, limit)
    .map(({ answer }) => answer);
}
