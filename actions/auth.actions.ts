"use server";

import { hash } from "bcryptjs";
import { db } from "@/lib/db";
import { registerSchema, type RegisterInput } from "@/lib/validations/auth.schema";

export type RegisterResult =
  | { success: true }
  | { success: false; error: string };

export async function registerUser(input: RegisterInput): Promise<RegisterResult> {
  const parsed = registerSchema.safeParse(input);
  if (!parsed.success) {
    return { success: false, error: "Please check the highlighted fields and try again." };
  }

  const { firstName, lastName, email, phone, city, country, bio, password } = parsed.data;
  const normalizedEmail = email.trim().toLowerCase();

  try {
    const existing = await db.user.findUnique({ where: { email: normalizedEmail } });
    if (existing) {
      return { success: false, error: "An account with this email already exists." };
    }

    const passwordHash = await hash(password, 12);

    await db.user.create({
      data: {
        email: normalizedEmail,
        name: `${firstName.trim()} ${lastName.trim()}`.trim(),
        passwordHash,
        phone: phone?.trim() || null,
        city: city?.trim() || null,
        country: country?.trim() || null,
        bio: bio?.trim() || null,
      },
    });

    return { success: true };
  } catch (error) {
    console.error("[registerUser]", error);
    return { success: false, error: "Something went wrong while creating your account. Please try again." };
  }
}