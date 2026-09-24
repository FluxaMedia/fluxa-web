import 'dotenv/config';
import {
  ChatInputCommandInteraction,
  Client,
  EmbedBuilder,
  Events,
  GatewayIntentBits,
  Message,
  PermissionFlagsBits,
  REST,
  Routes,
  SlashCommandBuilder,
} from 'discord.js';
import { resolve } from 'node:path';
import { DocsIndex, type SearchResult } from './docs.js';

const token = process.env.DISCORD_TOKEN;
const clientId = process.env.DISCORD_CLIENT_ID;
if (!token || !clientId) {
  throw new Error('DISCORD_TOKEN and DISCORD_CLIENT_ID are required. Copy .env.example to .env.');
}

const prefix = process.env.BOT_PREFIX?.trim() || '!fluxa';
const messageContentEnabled = process.env.ENABLE_MESSAGE_CONTENT === 'true';
const docsRoot = process.env.DOCS_PATH
  ? resolve(process.env.DOCS_PATH)
  : undefined;
const docsBaseUrl = process.env.DOCS_BASE_URL || 'https://fluxamedia.github.io/fluxa-web';
const defaultLocale = process.env.DOCS_DEFAULT_LOCALE?.trim().toLowerCase() || 'en';
const ownerId = process.env.DISCORD_OWNER_ID?.trim();
const docs = new DocsIndex(docsRoot, docsBaseUrl, defaultLocale);

const commands = [
  new SlashCommandBuilder()
    .setName('fluxa')
    .setDescription('Search the Fluxa documentation.')
    .addStringOption(option => option
      .setName('question')
      .setDescription('Your Fluxa question')
      .setRequired(true)
      .setMaxLength(1000)),
  new SlashCommandBuilder()
    .setName('fluxa-reload')
    .setDescription('Reload the Fluxa documentation index.'),
  new SlashCommandBuilder()
    .setName('fluxa-stats')
    .setDescription('Show documentation index status.'),
].map(command => command.toJSON());

const intents = [GatewayIntentBits.Guilds];
if (messageContentEnabled) {
  intents.push(GatewayIntentBits.GuildMessages, GatewayIntentBits.MessageContent);
} else {
  console.log('[discord] Message content intent disabled; slash commands remain available.');
}

const client = new Client({ intents });

function isMaintainer(userId: string, interaction?: ChatInputCommandInteraction): boolean {
  if (ownerId && userId === ownerId) return true;
  return Boolean(interaction?.memberPermissions?.has(PermissionFlagsBits.ManageGuild));
}

function answerText(result: SearchResult): string {
  const source = result.kind === 'faq' ? `**${result.pageTitle}**` : `**${result.pageTitle} → ${result.title}**`;
  const maximum = 1800;
  const content = result.content.length > maximum
    ? `${result.content.slice(0, maximum - 1).trimEnd()}…`
    : result.content;
  return `${source}\n\n${content}`;
}

function answerEmbed(query: string, result: SearchResult): EmbedBuilder {
  return new EmbedBuilder()
    .setColor(0x7c5cff)
    .setTitle(result.title)
    .setURL(result.url)
    .setDescription(answerText(result))
    .setFooter({ text: `Fluxa Docs · Search: ${query.slice(0, 80)}` });
}

function localeCode(discordLocale: string | undefined): string | undefined {
  const code = discordLocale?.split('-')[0]?.toLowerCase();
  return code && /^[a-z]{2,3}$/.test(code) ? code : undefined;
}

async function replyWithSearch(
  target: ChatInputCommandInteraction | Message,
  query: string,
  preferredLocale?: string,
): Promise<void> {
  const results = docs.search(query, 3, preferredLocale);
  if (results.length === 0) {
    const message = [
      "I couldn't find a close answer in the Fluxa documentation.",
      `Try a shorter search: \`${prefix} addon setup\`, \`${prefix} playback problem\`, \`${prefix} account\``,
      `[Open the documentation](${docsBaseUrl}/docs)`,
    ].join('\n');
    if (target instanceof ChatInputCommandInteraction) await target.editReply(message);
    else await target.reply(message);
    return;
  }

  const primary = results[0];
  const embed = answerEmbed(query, primary);
  if (results.length > 1) {
    embed.addFields({
      name: 'Related documentation',
      value: results.slice(1).map(result => `[${result.title}](${result.url})`).join(' · ').slice(0, 1024),
    });
  }
  if (target instanceof ChatInputCommandInteraction) await target.editReply({ embeds: [embed] });
  else await target.reply({ embeds: [embed] });
}

async function registerCommands(): Promise<void> {
  const rest = new REST({ version: '10' }).setToken(token!);
  const route = process.env.DISCORD_GUILD_ID
    ? Routes.applicationGuildCommands(clientId!, process.env.DISCORD_GUILD_ID)
    : Routes.applicationCommands(clientId!);
  await rest.put(route, { body: commands });
  console.log(`[discord] Registered ${commands.length} slash commands.`);
}

function isReloadCommand(command: string): boolean {
  return command === 'reload' || command === 'yenile';
}

async function handleInteraction(interaction: ChatInputCommandInteraction): Promise<void> {
  if (!interaction.isChatInputCommand()) return;
  if (interaction.commandName === 'fluxa') {
    await interaction.deferReply();
    await replyWithSearch(
      interaction,
      interaction.options.getString('question', true),
      localeCode(interaction.locale),
    );
    return;
  }

  if (!isMaintainer(interaction.user.id, interaction)) {
    await interaction.reply({ content: 'This command is only available to bot maintainers.', ephemeral: true });
    return;
  }
  if (interaction.commandName === 'fluxa-reload') {
    await interaction.deferReply({ ephemeral: true });
    await docs.load();
    await interaction.editReply(`Documentation reloaded: **${docs.stats.records}** answer sections.`);
  } else if (interaction.commandName === 'fluxa-stats') {
    const stats = docs.stats;
    await interaction.reply({
      content: `**Fluxa Docs index**\n${stats.records} sections · locales: ${stats.locales} · last loaded: ${stats.loadedAt?.toISOString() ?? 'never'}`,
      ephemeral: true,
    });
  }
}

async function handleMessage(message: Message): Promise<void> {
  if (message.author.bot) return;

  const mention = `<@!?${client.user?.id}>`;
  const mentioned = new RegExp(`^${mention}\\s*`, 'i').test(message.content);
  const prefixMatch = message.content.toLowerCase().startsWith(`${prefix.toLowerCase()} `);
  if (!mentioned && !prefixMatch) return;

  const query = mentioned
    ? message.content.replace(new RegExp(`^${mention}\\s*`, 'i'), '').trim()
    : message.content.slice(prefix.length).trim();
  if (!query) {
    await message.reply(`Please ask a question. Example: \`${prefix} How do I add an addon to Fluxa?\``);
    return;
  }
  const canMaintain = ownerId === message.author.id || Boolean(
    message.member?.permissions.has(PermissionFlagsBits.ManageGuild),
  );
  if (isReloadCommand(query.toLowerCase()) && canMaintain) {
    await docs.load();
    await message.reply(`Documentation reloaded: **${docs.stats.records}** answer sections.`);
    return;
  }
  await replyWithSearch(message, query);
}

client.once(Events.ClientReady, async ready => {
  console.log(`[discord] Logged in as ${ready.user.tag}.`);
  await docs.load();
  await registerCommands();
});
client.on(Events.InteractionCreate, interaction => {
  void handleInteraction(interaction as ChatInputCommandInteraction).catch(error => console.error('[discord] Interaction error', error));
});
client.on(Events.MessageCreate, message => {
  void handleMessage(message).catch(error => console.error('[discord] Message error', error));
});

await client.login(token);
