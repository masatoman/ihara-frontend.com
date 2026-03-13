import { Resend } from 'resend';
import { NextRequest, NextResponse } from 'next/server';

const resend = new Resend(process.env.RESEND_API_KEY);

const TO_EMAIL = 'hello@ihara-frontend.com';
const FROM_EMAIL = 'noreply@send.ihara-frontend.com';

export async function POST(request: NextRequest) {
  const body = await request.json();
  const { source, ...fields } = body;

  const subject = buildSubject(source, fields);
  const html = buildHtml(source, fields);

  const { error } = await resend.emails.send({
    from: FROM_EMAIL,
    to: TO_EMAIL,
    replyTo: fields.email,
    subject,
    html,
  });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ success: true });
}

function buildSubject(source: string, fields: Record<string, string>): string {
  if (source === 'hair-salon') {
    return `[Hair Salon Elegance] お問い合わせ：${fields.name} 様`;
  }
  if (source === 'tech-solutions') {
    return `[Tech Solutions Inc.] お問い合わせ：${fields.companyName} / ${fields.contactPerson} 様`;
  }
  return `[ihara-frontend.com] お問い合わせ`;
}

function buildHtml(source: string, fields: Record<string, string>): string {
  const rows = Object.entries(fields)
    .map(([key, value]) => `<tr><th style="text-align:left;padding:6px 12px;background:#f3f4f6;">${key}</th><td style="padding:6px 12px;">${value}</td></tr>`)
    .join('');

  return `
    <h2 style="font-family:sans-serif;">お問い合わせ受信（${source}）</h2>
    <table style="border-collapse:collapse;font-family:sans-serif;font-size:14px;">
      ${rows}
    </table>
  `;
}
