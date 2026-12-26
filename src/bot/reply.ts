import type { Answer } from './docs';
import { search } from './docs';
import type { Board, Service, State } from '../tools/uptime/status';
import { LABELS, findServices, logoUrl, percent, shareUrl, summary } from '../tools/uptime/status';

const SITE = 'https://fluxamedia.pages.dev';
const ACCENT = 0xffffff;
export const COLORS: Record<State, number> = { up: 0x6fd98a, slow: 0xffc24b, down: 0xff7b6b, maintenance: 0x949aa8, unknown: 0x949aa8 };
export const DOTS: Record<State, string> = { up: '🟢', slow: '🟡', down: '🔴', maintenance: '🔧', unknown: '⚪' };
const CREDIT = { text: 'Data from the IbbyLabs Uptime Tracker and Nuvio Status' };
const MOST = 20;

const embed = (fields: object) => ({ embeds: [{ color: ACCENT, ...fields }], allowed_mentions: { parse: [] } });

function uptimeOf(service: Service, checkedAt: number) {
  return embed({
    color: COLORS[service.state],
    title: `${DOTS[service.state]} ${service.name}`,
    url: shareUrl(service.name),
    description: service.problem || undefined,
    thumbnail: { url: logoUrl(service) },
    fields: [
      { name: 'Now', value: LABELS[service.state] + (service.state === 'up' && service.latency ? `, ${service.latency} ms` : ''), inline: true },
      { name: 'Last 30 days', value: percent(service.uptime), inline: true },
      { name: 'Checked', value: `<t:${Math.floor(checkedAt / 1000)}:R>`, inline: true },
    ],
    footer: CREDIT,
  });
}

export function uptimeReply({ services, checkedAt }: Board, wanted: string) {
  const found = wanted ? findServices(services, wanted) : [];
  if (found.length === 1) return uptimeOf(found[0], checkedAt);
  if (!wanted) {
    return embed({ title: 'Uptime', url: `${SITE}/tools/uptime`, description: 'Type a name to check one, for example `/uptime service: trakt`.', footer: CREDIT });
  }
  if (!found.length) {
    return embed({ title: 'No service with that name', url: `${SITE}/tools/uptime`, description: 'Try a shorter name, or look through the list on the site.' });
  }
  const rows = found.slice(0, MOST).map(({ state, name, uptime }) => `${DOTS[state]} **${name}** ${state === 'up' ? percent(uptime) : LABELS[state]}`);
  if (found.length > MOST) rows.push(`and ${found.length - MOST} more`);
  return embed({ title: summary(found), url: `${SITE}/tools/uptime`, description: rows.join('\n'), footer: CREDIT });
}

export function helpReply(answers: Answer[], topic: string) {
  const [best, ...others] = search(answers, topic, 4);
  if (!best) {
    return embed({
      title: topic ? 'Nothing about that in the wiki' : 'Fluxa wiki',
      url: `${SITE}/docs`,
      description: 'Ask with one or two words, for example `/help topic: usenet`, or open the wiki.',
    });
  }
  const fields = others.length ? [{ name: 'See also', value: others.map(({ title, url }) => `[${title}](${url})`).join('\n').slice(0, 1024) }] : [];
  return embed({ title: best.title.slice(0, 256), url: best.url, description: best.text, fields, footer: best.title === best.page ? undefined : { text: best.page } });
}

export const serviceChoices = ({ services }: Board, typed: string) =>
  (typed ? findServices(services, typed) : []).slice(0, 25).map(({ name }) => ({ name, value: name }));

export const topicChoices = (answers: Answer[], typed: string) =>
  [...new Set((typed ? search(answers, typed, 25) : answers.filter(({ title, page }) => title === page)).map(({ title }) => title.slice(0, 100)))]
    .slice(0, 25)
    .map(title => ({ name: title, value: title }));
