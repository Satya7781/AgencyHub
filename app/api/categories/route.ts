import { NextResponse } from 'next/server';
import { getDB, saveDB, type Category } from '@/lib/db';

export async function GET() {
  try {
    const db = getDB();
    return NextResponse.json({ categories: db.categories });
  } catch (error) {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, description, icon } = body;

    if (!name) return NextResponse.json({ error: 'Name is required' }, { status: 400 });

    const db = getDB();
    const slug = name.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');

    const newCategory: Category = {
      id: `cat-${Date.now()}`,
      name,
      slug,
      description: description || '',
      icon: icon || '📦',
      serviceCount: 0,
      active: true,
    };

    db.categories.push(newCategory);
    saveDB(db);

    return NextResponse.json({ category: newCategory }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function PUT(request: Request) {
  try {
    const body = await request.json();
    const { id, name, description, icon, active } = body;

    const db = getDB();
    const cat = db.categories.find(c => c.id === id);
    if (!cat) return NextResponse.json({ error: 'Category not found' }, { status: 404 });

    if (name) cat.name = name;
    if (description !== undefined) cat.description = description;
    if (icon) cat.icon = icon;
    if (active !== undefined) cat.active = active;

    saveDB(db);
    return NextResponse.json({ category: cat });
  } catch (error) {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (!id) return NextResponse.json({ error: 'ID required' }, { status: 400 });

    const db = getDB();
    db.categories = db.categories.filter(c => c.id !== id);
    saveDB(db);

    return NextResponse.json({ message: 'Category deleted' });
  } catch (error) {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
