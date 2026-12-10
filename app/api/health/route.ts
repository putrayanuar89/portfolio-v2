import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

export async function GET() {
  return NextResponse.json({
    status: 'ok',
    service: 'atpy-portfolio',
    timestamp: new Date().toISOString()
  });
}
