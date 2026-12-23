import { NextResponse, connection } from 'next/server';
import { getConfig, resetConfig, setConfig } from '@/lib/settings';

const send = (body, status = 200) => NextResponse.json(body, { status });

export async function GET() {
  await connection();
  return send({ config: getConfig(), now: Date.now() });
}

export async function POST(req) {
  const result = setConfig(await req.json().catch(() => null));
  return send(result, result.errors ? 400 : 200);
}

export const DELETE = () => send({ config: resetConfig() });
