import type { Files } from './project';

export const STUDIO_URL: string = import.meta.env.PUBLIC_STUDIO_URL || 'https://web.fluxamedia.pages.dev/studio.html';

export type Token = {
  name: string;
  label: string;
  group: string;
  kind: 'color' | 'length' | 'number' | 'ratio' | 'choice';
  min: number;
  max: number;
  step: number;
  choices: { value: string; label: string }[];
  value: string;
  shown: string;
};
export type Start = { files: Files; tokens: Token[] };

type Handlers = { onReady: (start: Start) => void; onFail: (reason: string) => void };

export class Studio {
  private waiting = new Map<number, (reply: any) => void>();
  private last = 0;

  constructor(private frame: HTMLIFrameElement, private handlers: Handlers) {
    window.addEventListener('message', this.receive);
  }

  private receive = ({ source, data }: MessageEvent) => {
    if (source !== this.frame.contentWindow || data?.from !== 'fluxa-studio') return;
    if (data.ready) this.handlers.onReady({ files: data.files, tokens: data.tokens });
    else if (data.failed) this.handlers.onFail(data.failed);
    else {
      this.waiting.get(data.answer)?.(data);
      this.waiting.delete(data.answer);
    }
  };

  private ask<T>(name: string, payload: object): Promise<T> {
    const id = ++this.last;
    this.frame.contentWindow?.postMessage({ ask: name, id, ...payload }, new URL(STUDIO_URL).origin);
    return new Promise(resolve => this.waiting.set(id, resolve));
  }

  wear = (files: Files) => this.ask<{ problems: string[]; tokens: Token[] }>('skin', { files });
  unpack = (css: string, beside: Files) => this.ask<{ files?: Files; problems?: string[] }>('unpack', { css, beside });
  readTheme = (code: string) => this.ask<{ values: Record<string, string> }>('theme', { code });

  close() {
    window.removeEventListener('message', this.receive);
  }
}
