import { NextResponse } from 'next/server';
import { addScore, getTop } from '@/lib/leaderboard';

export const GET = () => NextResponse.json({ entries: getTop() });

export async function POST(req) {
  const body = await req.json().catch(() => null);
  const entry = body && addScore(body);
  if (!entry) return NextResponse.json({ error: 'Invalid score' }, { status: 400 });
  return NextResponse.json({ entry, entries: getTop() }, { status: 201 });
}
