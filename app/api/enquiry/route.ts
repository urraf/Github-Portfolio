import { NextRequest, NextResponse } from 'next/server';
import { getDb } from '@/lib/mongodb';
import { notifyEnquiry } from '@/lib/email';
import { readEnquiry } from '@/lib/enquiry';

const WINDOW = 15 * 60_000;
const LIMIT = 5;
const seen = new Map<string, number[]>();

function tooMany(ip: string) {
  const now = Date.now();
  if (seen.size > 5000) seen.clear();
  const recent = (seen.get(ip) || []).filter((t) => now - t < WINDOW);
  if (recent.length >= LIMIT) return true;
  seen.set(ip, [...recent, now]);
  return false;
}

export async function POST(request: NextRequest) {
  const raw = await request.text();
  if (raw.length > 12_000) return NextResponse.json({ message: 'That message is too long.' }, { status: 413 });

  let body: unknown;
  try {
    body = JSON.parse(raw);
  } catch {
    return NextResponse.json({ message: 'Please try again.' }, { status: 400 });
  }

  // People never see this field, so only bots fill it in. They get a normal answer and nothing is saved.
  if (body && typeof body === 'object' && (body as { website?: unknown }).website) return NextResponse.json({ ok: true });

  const { enquiry, problems } = readEnquiry(body);
  if (Object.keys(problems).length) return NextResponse.json({ problems }, { status: 422 });

  const ip = request.headers.get('cf-connecting-ip') || request.headers.get('x-forwarded-for')?.split(',')[0].trim() || 'unknown';
  if (tooMany(ip)) return NextResponse.json({ message: 'Too many messages. Please try again in 15 minutes.' }, { status: 429 });

  try {
    const db = await getDb();
    await db.collection('enquiries').insertOne({ ...enquiry, status: 'New', createdAt: new Date() });
  } catch (error) {
    console.error('Error saving enquiry:', error);
    return NextResponse.json({ message: 'This could not be sent. Please email me instead.' }, { status: 500 });
  }

  // It is already saved, so a failed notification must not look like a failed message.
  await notifyEnquiry(enquiry).catch((error) => console.error('Error notifying about enquiry:', error));
  return NextResponse.json({ ok: true });
}
