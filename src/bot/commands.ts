const text = (name: string, description: string) => ({ type: 3, name, description, autocomplete: true, max_length: 200 });

export const COMMANDS = [
  { name: 'help', description: 'Find an answer in the Fluxa wiki', options: [text('topic', 'For example usenet, debrid or subtitles')] },
  { name: 'uptime', description: 'See if a service is up right now', options: [text('service', 'For example trakt or cinemeta')] },
].map(command => ({ ...command, contexts: [0, 1, 2], integration_types: [0, 1] }));
