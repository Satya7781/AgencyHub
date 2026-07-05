import { NextResponse } from 'next/server';
import { getDB, saveDB, type Request as JobRequest, type Bid } from '@/lib/db';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const clientId = searchParams.get('clientId');
    const status = searchParams.get('status');

    const db = getDB();
    let requests = db.requests;

    if (clientId) requests = requests.filter(r => r.clientId === clientId);
    if (status) requests = requests.filter(r => r.status === status);

    return NextResponse.json({ requests });
  } catch (error) {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { clientId, clientName, title, description, budget, deadline, category } = body;

    if (!clientId || !title || !budget || !category) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    const db = getDB();
    const newRequest: JobRequest = {
      id: `req-${Date.now()}`,
      clientId,
      clientName: clientName || 'Client',
      title,
      description: description || '',
      budget,
      deadline: deadline || '',
      category,
      status: 'Open',
      bids: [],
      createdAt: new Date().toISOString(),
    };

    db.requests.push(newRequest);
    saveDB(db);

    return NextResponse.json({ request: newRequest }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

// POST a bid on a request: /api/requests?action=bid
export async function PATCH(request: Request) {
  try {
    const body = await request.json();
    const { requestId, agencyId, agencyName, price, proposal, deliveryTime } = body;

    const db = getDB();
    const req = db.requests.find(r => r.id === requestId);
    if (!req) return NextResponse.json({ error: 'Request not found' }, { status: 404 });

    const bid: Bid = {
      id: `bid-${Date.now()}`,
      requestId,
      agencyId,
      agencyName,
      price,
      proposal,
      deliveryTime,
      status: 'Pending',
      createdAt: new Date().toISOString(),
    };

    req.bids.push(bid);
    saveDB(db);

    return NextResponse.json({ bid }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
