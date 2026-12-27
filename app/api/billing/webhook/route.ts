import { getCloudflareContext } from '@opennextjs/cloudflare';
import { sandbox } from '@/lib/billing/config';
import { configuredAuthOrigin } from '@/lib/auth/origin';
import { applyEvent, parseEvent, validSignature } from '@/lib/billing/events';

export async function POST(request: Request) {
  const { env } = getCloudflareContext();
  const config = sandbox(env);
  if (!env.DB || !config || new URL(request.url).origin !== configuredAuthOrigin(env)) return new Response(null, { status: 503, headers: { 'Cache-Control': 'private, no-store' } });
  const raw = new Uint8Array(await request.arrayBuffer());
  if (!await validSignature(raw, request.headers.get('paddle-signature') ?? '', config.secret)) {
    return new Response(null, { status: 401 });
  }
  let event;
  try {
    event = parseEvent(JSON.parse(new TextDecoder().decode(raw)), config.prices);
  } catch {
    return new Response(null, { status: 400 });
  }
  try {
    if (event) await applyEvent(env.DB, event);
    return new Response(null, { status: 200 });
  } catch {
    return new Response(null, { status: 503 });
  }
}
