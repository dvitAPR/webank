import { NextResponse } from 'next/server';
import { createUser, getUserByEmail, getUserByUsername } from '@/lib/auth';
import { signToken } from '@/lib/auth';
import { setSessionCookie } from '@/lib/cookies';

export async function POST(request: Request) {
  const body = await request.json();
  const { username, email, pin } = body;

  if (!username || !email || !pin || pin.length !== 6) {
    return NextResponse.json({ error: 'Invalid signup payload' }, { status: 400 });
  }

  const existingEmail = await getUserByEmail(email);
  if (existingEmail) {
    return NextResponse.json({ error: 'Email already in use' }, { status: 409 });
  }

  const existingUsername = await getUserByUsername(username);
  if (existingUsername) {
    return NextResponse.json({ error: 'Username already in use' }, { status: 409 });
  }

  const user = await createUser({ username, email, pin });
  const token = signToken(user.id);
  const response = NextResponse.json({ ok: true });
  setSessionCookie(token);
  return response;
}
