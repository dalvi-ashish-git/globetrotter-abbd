import { NextResponse } from 'next/server';

export async function GET() {
  return NextResponse.json({ trips: [] });
}

export async function POST() {
  return NextResponse.json({ message: 'Trip created' }, { status: 201 });
}
