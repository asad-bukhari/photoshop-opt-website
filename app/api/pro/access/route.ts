import { getProAccess } from '@/lib/auth/server';

export const dynamic = 'force-dynamic';

export async function GET() {
  const { status } = await getProAccess();
  return new Response(null, { status, headers: { 'Cache-Control': 'private, no-store' } });
}
