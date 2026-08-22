import { NextResponse } from 'next/server';

export async function GET() {
  return NextResponse.json({ destinations: [] });
}

export async function POST() {
  return NextResponse.json({ message: 'Destination created' }, { status: 201 });
}
