import { NextResponse } from 'next/server';
import { getUserByEmail, comparePin } from '@/lib/auth';
import { signToken } from '@/lib/auth';
import { setSessionCookie } from '@/lib/cookies';

export async function POST(request: Request) {
  const body = await request.json();
  const { email, pin } = body;

  if (!email || !pin || pin.length !== 6) {
    return NextResponse.json({ error: 'Invalid sign-in payload' }, { status: 400 });
  }

  const user = await getUserByEmail(email);
  if (!user) {
    return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 });
  }

  const valid = await comparePin(pin, user.pinHash);
  if (!valid) {
    return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 });
  }

  const token = signToken(user.id);
  const response = NextResponse.json({ ok: true });
  setSessionCookie(token);
  return response;
}
