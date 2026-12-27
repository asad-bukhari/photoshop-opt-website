import { authConfigured, getProAccess } from '@/lib/auth/server';
import { isLocalNavigationOrigin } from '@/lib/auth/navigation';

export const dynamic = 'force-dynamic';

export async function GET(request: Request) {
  let status = 503;
  try {
    if (isLocalNavigationOrigin(new URL(request.url).origin) && authConfigured()) {
      status = (await getProAccess({ disableRefresh: true })).status;
    }
  } catch {
    status = 503;
  }
  return new Response(null, { status, headers: { 'Cache-Control': 'private, no-store' } });
}
