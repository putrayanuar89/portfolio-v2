import { NextResponse } from 'next/server';
import { validateContact } from '@/lib/contact';
import { getLocale, getMessages } from '@/lib/i18n-server';
import { saveMessage } from '@/lib/messages';

export const dynamic = 'force-dynamic';

export async function POST(request: Request) {
  const locale = await getLocale();
  const messages = getMessages(locale).contact;

  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: messages.errors.json }, { status: 400 });
  }

  const input = (body ?? {}) as Record<string, unknown>;
  const result = validateContact(
    {
      name: input.name,
      email: input.email,
      subject: input.subject,
      message: input.message
    },
    messages.errors.subjectDefault
  );

  if (!result.ok) {
    return NextResponse.json(
      { error: messages.errors[result.error] },
      { status: 400 }
    );
  }

  try {
    await saveMessage(result.record);
    return NextResponse.json(
      {
        ok: true,
        message: messages.success,
        id: result.record.id
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: messages.errors.save },
      { status: 500 }
    );
  }
}
