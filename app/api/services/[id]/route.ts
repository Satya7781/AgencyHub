import { NextResponse } from 'next/server';
import { getDB, saveDB } from '@/lib/db';

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();
    const { title, description, price, category, deliveryTime } = body;

    const db = getDB();
    const serviceIndex = db.services.findIndex(s => s.id === id);

    if (serviceIndex === -1) {
      return NextResponse.json({ error: 'Service not found' }, { status: 404 });
    }

    // Update service fields
    const service = db.services[serviceIndex];
    if (title) service.title = title;
    if (description) service.description = description;
    if (price) service.price = price;
    if (category) service.category = category;
    if (deliveryTime) service.deliveryTime = deliveryTime;

    saveDB(db);

    return NextResponse.json({ service });
  } catch (error) {
    console.error('PUT Service API Error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const db = getDB();
    const initialLength = db.services.length;
    db.services = db.services.filter(s => s.id !== id);

    if (db.services.length === initialLength) {
      return NextResponse.json({ error: 'Service not found' }, { status: 404 });
    }

    saveDB(db);

    return NextResponse.json({ message: 'Service deleted successfully' });
  } catch (error) {
    console.error('DELETE Service API Error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
