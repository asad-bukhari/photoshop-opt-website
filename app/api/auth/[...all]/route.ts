import { createAuth } from '@/lib/auth/server';

export const dynamic = 'force-dynamic';

function failure(status: number) {
  return new Response(null, { status, headers: { 'Cache-Control': 'private, no-store', 'Referrer-Policy': 'no-referrer' } });
}

async function handle(request: Request) {
  const path = new URL(request.url).pathname;
  const post = request.method === 'POST';
  if (post ? !['/api/auth/sign-in/social', '/api/auth/sign-out'].includes(path)
    : path !== '/api/auth/callback/google') return failure(404);

  try {
    const context = createAuth();
    if (!context) return failure(503);
    const { auth, origin } = context;
    if (new URL(request.url).origin !== origin || (post && request.headers.get('origin') !== origin)) return failure(403);
    const input = post ? new Request(origin + path, {
      method: 'POST',
      headers: {
        origin,
        cookie: request.headers.get('cookie') ?? '',
        'content-type': 'application/json'
      },
      body: JSON.stringify(path.endsWith('/social')
        ? { provider: 'google', callbackURL: '/account', errorCallbackURL: '/sign-in' }
        : {})
    }) : request;
    const response = await auth.handler(input);
    if (!post && response.headers.get('location')?.startsWith(origin + '/sign-in')) {
      response.headers.set('location', origin + '/sign-in?error=1');
    }
    response.headers.set('Cache-Control', 'private, no-store');
    response.headers.set('Referrer-Policy', 'no-referrer');
    return response;
  } catch {
    return failure(503);
  }
}

export { handle as GET, handle as POST };
