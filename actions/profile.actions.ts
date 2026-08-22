"use server";

import { revalidatePath } from "next/cache";
import { db } from "@/lib/db";
import { auth } from "@/lib/auth";
import { profileSchema } from "@/lib/validations/profile.schema";

// --- Get current user's profile ---
export async function getProfile() {
  const session = await auth();
  if (!session?.user?.id) throw new Error("Unauthorized");

  const user = await db.user.findUnique({
    where: { id: session.user.id },
    select: {
      id: true,
      name: true,
      email: true,
      bio: true,
      travelStyle: true,
      image: true,
    },
  });

  if (!user) throw new Error("User not found");
  return user;
}

// --- Update profile (bound to <form action={updateProfile}>) ---
export async function updateProfile(formData: FormData) {
  const session = await auth();
  if (!session?.user?.id) throw new Error("Unauthorized");

  const parsed = profileSchema.safeParse({
    name: formData.get("name"),
    travelStyle: formData.get("travelStyle"),
    bio: formData.get("bio"),
  });

  if (!parsed.success) {
    throw new Error(parsed.error.errors.map((e) => e.message).join(", "));
  }

  await db.user.update({
    where: { id: session.user.id },
    data: parsed.data,
  });

  revalidatePath("/profile");
}

// --- Get user's preplanned (upcoming) trips ---
export async function getPreplannedTrips() {
  const session = await auth();
  if (!session?.user?.id) throw new Error("Unauthorized");

  return db.trip.findMany({
    where: {
      userId: session.user.id,
      startDate: { gte: new Date() },
    },
    orderBy: { startDate: "asc" },
    select: { id: true, name: true, coverImage: true },
  });
}

// --- Get user's previous (completed) trips ---
export async function getPreviousTrips() {
  const session = await auth();
  if (!session?.user?.id) throw new Error("Unauthorized");

  return db.trip.findMany({
    where: {
      userId: session.user.id,
      endDate: { lt: new Date() },
    },
    orderBy: { endDate: "desc" },
    select: { id: true, name: true, coverImage: true },
  });
}