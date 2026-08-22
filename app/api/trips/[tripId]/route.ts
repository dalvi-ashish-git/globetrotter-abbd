import { NextResponse } from 'next/server';

export async function GET() {
  return NextResponse.json({ trip: null });
}

export async function PATCH() {
  return NextResponse.json({ message: 'Trip updated' });
}

export async function DELETE() {
  return NextResponse.json({ message: 'Trip deleted' });
}
