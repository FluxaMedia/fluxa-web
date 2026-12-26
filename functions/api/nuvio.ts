import { NUVIO, json, nuvioServices } from '../../src/tools/uptime/status';

const headers = { 'access-control-allow-origin': '*', 'cache-control': 'public, max-age=30' };

export async function onRequestGet() {
  try {
    return Response.json(nuvioServices(await json(NUVIO)), { headers });
  } catch {
    return Response.json([], { status: 502, headers: { ...headers, 'cache-control': 'no-store' } });
  }
}
