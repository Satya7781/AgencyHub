import { NextResponse } from 'next/server';
import { getDB, saveDB } from '@/lib/db';

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const db = getDB();
    const order = db.orders.find(o => o.id === id);
    if (!order) return NextResponse.json({ error: 'Order not found' }, { status: 404 });
    return NextResponse.json({ order });
  } catch (error) {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();
    const { status, deliverables, milestones, requirements } = body;

    const db = getDB();
    const orderIndex = db.orders.findIndex(o => o.id === id);
    if (orderIndex === -1) return NextResponse.json({ error: 'Order not found' }, { status: 404 });

    const order = db.orders[orderIndex];
    if (status) order.status = status;
    if (deliverables) order.deliverables = deliverables;
    if (milestones) order.milestones = milestones;
    if (requirements) order.requirements = requirements;
    order.updatedAt = new Date().toISOString();

    saveDB(db);
    return NextResponse.json({ order });
  } catch (error) {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
