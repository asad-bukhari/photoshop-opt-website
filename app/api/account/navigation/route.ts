import { authConfigured, getProAccess } from '@/lib/auth/server';
import { isAccountOrigin } from '@/lib/auth/origin';

export const dynamic = 'force-dynamic';

export async function GET(request: Request) {
  let status = 503;
  try {
    const origin = new URL(request.url).origin;
    if (isAccountOrigin(origin) && authConfigured(origin)) {
      status = (await getProAccess({ disableRefresh: true })).status;
    }
  } catch {
    status = 503;
  }
  return new Response(null, { status, headers: { 'Cache-Control': 'private, no-store' } });
}
