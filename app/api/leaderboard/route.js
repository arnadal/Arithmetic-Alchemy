import { NextResponse, connection } from 'next/server';
import { addScore, getTop } from '@/lib/leaderboard';

export async function GET() {
  await connection(); // never prerender the board at build time
  return NextResponse.json({ entries: getTop() });
}

export async function POST(req) {
  const body = await req.json().catch(() => null);
  const best = getTop()[0]?.potions ?? 0; // read before saving, to spot a new record
  const entry = body && addScore(body);
  if (!entry) return NextResponse.json({ error: 'Invalid score' }, { status: 400 });
  return NextResponse.json({ entry, entries: getTop(), record: entry.potions > best }, { status: 201 });
}
