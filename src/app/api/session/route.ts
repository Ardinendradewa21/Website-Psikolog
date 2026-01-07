import { NextResponse } from 'next/server';
import { auth } from '@/auth';

export async function GET() {
  try {
    const session = await auth();
    if (!session?.user) return NextResponse.json({ user: null });
    // `role` may be a custom field attached to the user; guard with a runtime check to satisfy TS
    const role = (session.user as any)?.role ?? null;
    return NextResponse.json({ user: { id: (session.user as any).id, name: (session.user as any).name ?? null, role } });
  } catch (err) {
    // eslint-disable-next-line no-console
    console.error('Session API error', err);
    return NextResponse.json({ user: null }, { status: 500 });
  }
}
