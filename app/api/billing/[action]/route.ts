import { createAuth } from '@/lib/auth/server';
import { billingLink } from '@/lib/billing/paddle';
import { sandbox } from '@/lib/billing/config';
import { getCloudflareContext } from '@opennextjs/cloudflare';

const headers = { 'Cache-Control': 'private, no-store', 'Referrer-Policy': 'no-referrer' };

export async function POST(request: Request, context: { params: Promise<{ action: string }> }) {
  const { action } = await context.params;
  if (!['monthly', 'annual', 'portal'].includes(action)) return new Response(null, { status: 404, headers });
  try {
    const auth = createAuth();
    if (!auth) return new Response(null, { status: 503, headers });
    if (new URL(request.url).origin !== auth.origin || request.headers.get('origin') !== auth.origin) return new Response(null, { status: 403, headers });
    const { env } = getCloudflareContext();
    if (!sandbox(env)) return new Response(null, { status: 503, headers });
    const session = await auth.auth.api.getSession({ headers: request.headers });
    if (!session?.user.emailVerified) return new Response(null, { status: 401, headers });
    const url = await billingLink(env, session.user, action);
    if (url) return new Response(null, { status: 303, headers: { ...headers, Location: url } });
  } catch {
    return unavailable();
  }
  return unavailable();
}

function unavailable() {
  return new Response(null, { status: 303, headers: { ...headers, Location: '/account?billing=unavailable' } });
}
