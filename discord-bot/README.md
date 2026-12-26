# Fluxa Documentation Discord Bot

This is a deterministic Discord support bot for Fluxa. It reads the Markdown files in `../src/content/docs`, extracts FAQ entries and headings at every level, and ranks them with normalized document search. It does not call an LLM or any external AI service.

## Hosted version

`/help` and `/uptime` run without a server: `pages/functions/api/discord.ts` answers them from its own Cloudflare Pages project, `fluxa-bot`. The site build writes the wiki index to `dist/bot`, and the site workflow deploys the bot after the site. To deploy by hand, run `npm run build && npm run bot:deploy` from the repository root.

Run this once from the repository root, and again whenever `src/bot/commands.ts` changes:

```bash
npm run bot:register
```

It reads `DISCORD_TOKEN` and `DISCORD_CLIENT_ID` from `discord-bot/.env`, points the Discord application at that project and replaces its slash commands. From then on Discord no longer sends slash commands to the process described below, so `/fluxa` stops working. Prefix commands and mentions still need that process.

## Features

- `/fluxa question` slash command.
- `!fluxa question` prefix command (the prefix can be changed with `BOT_PREFIX`).
- Bot mentions also work: `@Fluxa how do I add an addon?`.
- Localized documentation is the source of truth: every locale folder is indexed automatically.
- A translated file keeps the same slug as its English counterpart, and its translated title, FAQ questions, headings, and body become searchable in that language.
- Slash commands use the Discord user's locale when that locale exists; otherwise the search falls back to the default locale (`en` by default). Prefix and mention searches choose the strongest document-language match.
- Answers link back to the exact documentation page.
- `/fluxa-reload` and `/fluxa-stats` for maintainers.
- Documentation is reloaded on startup and can be reloaded without restarting the bot.

## Local setup

1. Create a Discord application and bot in the [Discord Developer Portal](https://discord.com/developers/applications).
2. Slash commands do not need a privileged intent. To enable prefix commands and mentions, enable **Message Content Intent** under the bot's privileged gateway intents and set `ENABLE_MESSAGE_CONTENT=true` in `.env`.
3. Copy `.env.example` to `.env` and set `DISCORD_TOKEN` and `DISCORD_CLIENT_ID`.
4. Run:

   ```bash
   npm install
   npm run dev
   ```

For fast slash-command updates during development, set `DISCORD_GUILD_ID`. Without it, commands are registered globally and Discord can take time to propagate them.

If `ENABLE_MESSAGE_CONTENT` is left as `false`, the bot intentionally requests only the basic `Guilds` intent. This avoids Discord's `Used disallowed intents` error and keeps `/fluxa` available even when the privileged intent has not been enabled.

## Production

```bash
npm ci
npm run build
npm start
```

Run the process from this directory so the default documentation path resolves to `../src/content/docs`. If the bot is deployed separately, set `DOCS_PATH` to an absolute path and redeploy/restart it whenever documentation is updated, or use `/fluxa-reload` after syncing the Markdown files.

To add a translation, create the same Markdown slug under a locale folder, for example `src/content/docs/tr/concepts.md` for `src/content/docs/en/concepts.md`. Translate the frontmatter title, FAQ questions, headings, and content. No bot code or keyword table needs to be changed. Set `DOCS_DEFAULT_LOCALE` only if the source/fallback language is not English.

The bot only needs these Discord permissions:

- View Channels
- Send Messages
- Embed Links
- Read Message History

The `Message Content Intent` is a gateway setting, not a channel permission.
