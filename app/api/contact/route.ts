import { NextResponse } from 'next/server';
import { validateContact } from '@/lib/contact';
import { saveMessage } from '@/lib/messages';

export const dynamic = 'force-dynamic';

export async function POST(request: Request) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON body.' }, { status: 400 });
  }

  const input = (body ?? {}) as Record<string, unknown>;
  const result = validateContact({
    name: input.name,
    email: input.email,
    subject: input.subject,
    message: input.message
  });

  if (!result.ok) {
    return NextResponse.json({ error: result.error }, { status: 400 });
  }

  try {
    await saveMessage(result.record);
    return NextResponse.json(
      {
        ok: true,
        message: 'Thanks! Your inquiry has been received by Aditya.',
        id: result.record.id
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: 'Could not save message. Please try again.' },
      { status: 500 }
    );
  }
}
