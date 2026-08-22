import { NextResponse } from 'next/server';

export async function GET() {
  return NextResponse.json({ activities: [] });
}

export async function POST() {
  return NextResponse.json({ message: 'Activity created' }, { status: 201 });
}
