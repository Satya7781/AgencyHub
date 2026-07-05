import { NextResponse } from 'next/server';
import { getDB, saveDB } from '@/lib/db';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { agencyId, status } = body;

    if (!agencyId || !status) {
      return NextResponse.json({ error: 'Missing agencyId or status' }, { status: 400 });
    }

    if (!['Approved', 'Pending', 'Suspended'].includes(status)) {
      return NextResponse.json({ error: 'Invalid status value' }, { status: 400 });
    }

    const db = getDB();
    const agency = db.users.find(u => u.id === agencyId && u.role === 'agency');

    if (!agency) {
      return NextResponse.json({ error: 'Agency not found' }, { status: 404 });
    }

    agency.status = status;
    
    // Update badge based on validation status
    if (status === 'Approved') {
      agency.badge = 'Verified Agency';
    } else if (status === 'Suspended') {
      agency.badge = 'Suspended';
    } else {
      agency.badge = 'Pending Review';
    }

    saveDB(db);

    // Remove password before returning
    const { password: _, ...agencyWithoutPassword } = agency;

    return NextResponse.json({ agency: agencyWithoutPassword });
  } catch (error) {
    console.error('Agency Verification API Error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
export async function GET() {
  try {
    const db = getDB();
    const agencies = db.users
      .filter((u) => u.role === 'agency')
      .map(({ password: _, ...user }) => user);

    return NextResponse.json({ agencies });
  } catch (error) {
    console.error('GET Agencies API Error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
