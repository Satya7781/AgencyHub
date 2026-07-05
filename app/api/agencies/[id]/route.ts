import { NextResponse } from 'next/server';
import { getDB, saveDB } from '@/lib/db';

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();
    const { agencyName, description, location, startingAt, name } = body;

    const db = getDB();
    const agency = db.users.find(u => u.id === id && u.role === 'agency');

    if (!agency) {
      return NextResponse.json({ error: 'Agency not found' }, { status: 404 });
    }

    if (name) agency.name = name;
    if (agencyName) agency.agencyName = agencyName;
    if (description) agency.description = description;
    if (location) agency.location = location;
    if (startingAt) agency.startingAt = startingAt;

    saveDB(db);

    const { password: _, ...agencyWithoutPassword } = agency;

    return NextResponse.json({ agency: agencyWithoutPassword });
  } catch (error) {
    console.error('PUT Agency API Error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
