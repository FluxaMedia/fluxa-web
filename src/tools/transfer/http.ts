export const sleep = (ms: number, signal?: AbortSignal) =>
  new Promise<void>((resolve, reject) => {
    const stop = () => {
      clearTimeout(timer);
      reject(new DOMException('Stopped', 'AbortError'));
    };
    const timer = setTimeout(() => {
      signal?.removeEventListener('abort', stop);
      resolve();
    }, ms);
    if (signal?.aborted) stop();
    else signal?.addEventListener('abort', stop, { once: true });
  });

export const stopped = (err: unknown) => (err as Error)?.name === 'AbortError';

const REASONS: Record<number, string> = {
  401: 'the sign-in is no longer valid. Disconnect and connect it again',
  403: 'access was refused',
  420: 'your account there has reached its item limit',
  423: 'your account there is locked',
  429: 'too many requests. Wait a few minutes and try again',
};

export async function request(service: string, url: string, init: RequestInit = {}) {
  const reading = !init.method || init.method === 'GET';
  for (let attempt = 0; ; attempt++) {
    let res: Response;
    try {
      res = await fetch(url, init);
    } catch (err) {
      if (stopped(err)) throw err;
      throw new Error(`${service} could not be reached. Check your connection and try again.`);
    }
    if (res.ok) return res.status === 204 ? null : res.json();
    const retry = res.status === 429 || (reading && res.status >= 500);
    if (!retry || attempt === 3) throw new Error(`${service}: ${REASONS[res.status] ?? `the request failed (${res.status})`}.`);
    await sleep((Number(res.headers.get('retry-after')) || 5 * (attempt + 1)) * 1000, init.signal ?? undefined);
  }
}

export type Account = { name: string; token: string; profile?: number };
export type DeviceCode = { code: string; userCode: string; url: string; interval: number; expiresAt: number; nonce?: string };

export async function startDevice(service: string, url: string, form: Record<string, string>): Promise<DeviceCode> {
  const reply = await request(service, url, { method: 'POST', body: new URLSearchParams(form) });
  return {
    code: reply.device_code,
    userCode: reply.user_code,
    url: reply.verification_uri_complete ?? reply.verification_uri ?? reply.verification_url,
    interval: reply.interval || 5,
    expiresAt: Date.now() + reply.expires_in * 1000,
  };
}

export async function waitForDevice(url: string, form: Record<string, string>, device: DeviceCode, signal: AbortSignal): Promise<string> {
  let interval = device.interval;
  while (Date.now() < device.expiresAt) {
    await sleep(interval * 1000, signal);
    const res = await fetch(url, { method: 'POST', body: new URLSearchParams(form), signal }).catch(err => {
      if (stopped(err)) throw err;
      return null;
    });
    if (!res || res.status >= 500) continue;
    const reply = await res.json().catch(() => ({}));
    if (res.ok && reply.access_token) return reply.access_token;
    if (res.status === 429 || reply.error === 'slow_down') interval += 5;
    else if (res.status !== 400 || (reply.error && reply.error !== 'authorization_pending')) {
      throw new Error('The sign-in was declined or the code is no longer valid. Try again.');
    }
  }
  throw new Error('The code expired. Try again.');
}
