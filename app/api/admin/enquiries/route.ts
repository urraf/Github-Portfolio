import { NextRequest, NextResponse } from 'next/server';
import { ObjectId } from 'mongodb';
import { isAuthenticated } from '@/lib/auth';
import { getDb } from '@/lib/mongodb';

const STATUSES = ['New', 'Replied', 'Won', 'Closed'];
const denied = () => NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

export async function GET() {
  if (!(await isAuthenticated())) return denied();
  const db = await getDb();
  return NextResponse.json(await db.collection('enquiries').find({}).sort({ createdAt: -1 }).limit(500).toArray());
}

export async function PATCH(request: NextRequest) {
  if (!(await isAuthenticated())) return denied();
  const { id, status } = await request.json().catch(() => ({}));
  if (typeof id !== 'string' || !ObjectId.isValid(id) || !STATUSES.includes(status)) return NextResponse.json({ error: 'Bad request' }, { status: 400 });
  const db = await getDb();
  await db.collection('enquiries').updateOne({ _id: new ObjectId(id) }, { $set: { status } });
  return NextResponse.json({ success: true });
}

export async function DELETE(request: NextRequest) {
  if (!(await isAuthenticated())) return denied();
  const id = new URL(request.url).searchParams.get('id') || '';
  if (!ObjectId.isValid(id)) return NextResponse.json({ error: 'Bad request' }, { status: 400 });
  const db = await getDb();
  await db.collection('enquiries').deleteOne({ _id: new ObjectId(id) });
  return NextResponse.json({ success: true });
}
