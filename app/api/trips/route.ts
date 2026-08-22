import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { getCurrentUser } from "@/lib/permissions";

export async function GET() {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const trips = await db.trip.findMany({
    where: { userId: user.id, isArchived: false },
    orderBy: { updatedAt: "desc" },
    select: {
      id: true,
      name: true,
      description: true,
      startDate: true,
      endDate: true,
      coverImage: true,
      status: true,
      visibility: true,
      currency: true,
      totalEstimatedCost: true,
      createdAt: true,
      updatedAt: true,
    },
  });

  return NextResponse.json({ trips });
}

export async function POST(request: Request) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const data = body as {
    name?: string;
    description?: string;
    startDate?: string;
    endDate?: string;
    currency?: string;
  };

  if (!data.name || typeof data.name !== "string" || !data.name.trim()) {
    return NextResponse.json({ error: "Trip name is required." }, { status: 400 });
  }

  const trip = await db.trip.create({
    data: {
      name: data.name.trim(),
      description: data.description?.trim() || null,
      startDate: data.startDate ? new Date(data.startDate) : null,
      endDate: data.endDate ? new Date(data.endDate) : null,
      currency: data.currency ?? "USD",
      userId: user.id,
    },
  });

  return NextResponse.json({ trip }, { status: 201 });
}