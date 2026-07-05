import { NextResponse } from 'next/server';
import { getDB, saveDB, type Review } from '@/lib/db';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const agencyId = searchParams.get('agencyId');
    const clientId = searchParams.get('clientId');

    const db = getDB();
    let reviews = db.reviews;

    if (agencyId) reviews = reviews.filter(r => r.agencyId === agencyId);
    if (clientId) reviews = reviews.filter(r => r.clientId === clientId);

    return NextResponse.json({ reviews });
  } catch (error) {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { orderId, clientId, clientName, agencyId, agencyName, rating, comment } = body;

    if (!orderId || !clientId || !agencyId || !rating) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    const db = getDB();

    // Check if review already exists for this order
    const existing = db.reviews.find(r => r.orderId === orderId && r.clientId === clientId);
    if (existing) {
      return NextResponse.json({ error: 'Review already submitted for this order' }, { status: 400 });
    }

    const newReview: Review = {
      id: `review-${Date.now()}`,
      orderId,
      clientId,
      clientName: clientName || 'Client',
      agencyId,
      agencyName: agencyName || 'Agency',
      rating: Math.min(5, Math.max(1, rating)),
      comment: comment || '',
      createdAt: new Date().toISOString(),
    };

    db.reviews.push(newReview);
    saveDB(db);

    return NextResponse.json({ review: newReview }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
