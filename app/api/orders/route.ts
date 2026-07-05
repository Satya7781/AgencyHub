import { NextResponse } from 'next/server';
import { getDB, saveDB, type Order } from '@/lib/db';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get('userId');
    const role = searchParams.get('role');

    const db = getDB();
    let orders = db.orders;

    if (userId && role === 'client') {
      orders = orders.filter(o => o.clientId === userId);
    } else if (userId && role === 'agency') {
      orders = orders.filter(o => o.agencyId === userId);
    }

    return NextResponse.json({ orders });
  } catch (error) {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { serviceId, clientId, clientName, agencyId, agencyName, serviceTitle, price, requirements } = body;

    if (!serviceId || !clientId || !agencyId) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    const db = getDB();
    const newOrder: Order = {
      id: `order-${Date.now()}`,
      serviceId,
      serviceTitle: serviceTitle || 'Service Order',
      clientId,
      clientName: clientName || 'Client',
      agencyId,
      agencyName: agencyName || 'Agency',
      status: 'Active',
      price: price || 'TBD',
      requirements: requirements || '',
      deliverables: [],
      milestones: [
        { title: 'Project kickoff', status: 'Pending', dueDate: new Date(Date.now() + 86400000 * 7).toISOString().split('T')[0] },
        { title: 'Mid-project review', status: 'Pending', dueDate: new Date(Date.now() + 86400000 * 21).toISOString().split('T')[0] },
        { title: 'Final delivery', status: 'Pending', dueDate: new Date(Date.now() + 86400000 * 35).toISOString().split('T')[0] },
      ],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    db.orders.push(newOrder);
    saveDB(db);

    return NextResponse.json({ order: newOrder }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
