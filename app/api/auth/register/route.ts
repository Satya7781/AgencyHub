import { NextResponse } from 'next/server';
import { getDB, saveDB, type User } from '@/lib/db';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { email, password, role, name, agencyName, description, location } = body;

    if (!email || !password || !role || !name) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    const db = getDB();

    // Check if user already exists
    const exists = db.users.find((u) => u.email.toLowerCase() === email.toLowerCase());
    if (exists) {
      return NextResponse.json({ error: 'User with this email already exists' }, { status: 400 });
    }

    const id = `${role}-${Date.now()}`;
    const newUser: User = {
      id,
      email: email.toLowerCase(),
      password,
      role,
      name,
    };

    if (role === 'agency') {
      newUser.agencyName = agencyName || `${name}'s Agency`;
      newUser.description = description || 'No description provided yet.';
      newUser.location = location || 'Remote';
      newUser.badge = 'Pending Review';
      newUser.rating = 5.0;
      newUser.projects = 0;
      newUser.startingAt = '$1,000';
      newUser.status = 'Pending';
    }

    db.users.push(newUser);
    saveDB(db);

    // Remove password from response
    const { password: _, ...userWithoutPassword } = newUser;

    return NextResponse.json({ user: userWithoutPassword }, { status: 201 });
  } catch (error) {
    console.error('Registration API Error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
