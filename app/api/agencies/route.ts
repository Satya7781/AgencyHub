import { NextResponse } from 'next/server';
import { getDB } from '@/lib/db';

export async function GET() {
  try {
    const db = getDB();
    const agencies = db.users
      .filter(u => u.role === 'agency')
      .map(({ password: _, ...user }) => user);

    return NextResponse.json({ agencies });
  } catch (error) {
    console.error('GET Agencies API Error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
