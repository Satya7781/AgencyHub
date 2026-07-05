import { NextResponse } from 'next/server';
import { getDB, saveDB, type Service } from '@/lib/db';

export async function GET() {
  try {
    const db = getDB();
    
    // Join agency details to the services so the client knows agency verification status
    const servicesWithAgencies = db.services.map(service => {
      const agency = db.users.find(u => u.id === service.agencyId);
      return {
        ...service,
        agencyStatus: agency?.status || 'Pending',
        agencyBadge: agency?.badge || 'Pending Review',
        agencyRating: agency?.rating || 5.0,
        agencyLocation: agency?.location || 'Remote',
      };
    });

    return NextResponse.json({ services: servicesWithAgencies });
  } catch (error) {
    console.error('GET Services API Error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { agencyId, title, description, price, category, deliveryTime } = body;

    if (!agencyId || !title || !description || !price || !category || !deliveryTime) {
      return NextResponse.json({ error: 'Missing required service fields' }, { status: 400 });
    }

    const db = getDB();
    const agency = db.users.find(u => u.id === agencyId && u.role === 'agency');

    if (!agency) {
      return NextResponse.json({ error: 'Valid agency not found' }, { status: 404 });
    }

    const newService: Service = {
      id: `service-${Date.now()}`,
      agencyId,
      agencyName: agency.agencyName || agency.name,
      title,
      description,
      price,
      category,
      deliveryTime,
    };

    db.services.push(newService);
    saveDB(db);

    return NextResponse.json({ service: newService }, { status: 201 });
  } catch (error) {
    console.error('POST Services API Error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
