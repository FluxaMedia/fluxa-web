import { COMMANDS } from '../src/bot/commands.ts';

const ENDPOINT = 'https://fluxamedia.pages.dev/api/discord';
const { DISCORD_TOKEN: token, DISCORD_CLIENT_ID: app, DISCORD_GUILD_ID: guild } = process.env;
if (!token || !app) throw new Error('DISCORD_TOKEN and DISCORD_CLIENT_ID must be set in discord-bot/.env');

async function send(method: string, path: string, body: unknown) {
  const reply = await fetch(`https://discord.com/api/v10${path}`, {
    method,
    headers: { authorization: `Bot ${token}`, 'content-type': 'application/json' },
    body: JSON.stringify(body),
  });
  if (!reply.ok) throw new Error(`Discord answered ${reply.status} to ${method} ${path}: ${await reply.text()}`);
}

await send('PATCH', '/applications/@me', { interactions_endpoint_url: ENDPOINT });
await send('PUT', `/applications/${app}/commands`, COMMANDS);
if (guild) await send('PUT', `/applications/${app}/guilds/${guild}/commands`, []);
console.log(`Registered ${COMMANDS.map(({ name }) => `/${name}`).join(' and ')}, answered by ${ENDPOINT}`);
