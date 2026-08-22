import { NextResponse } from "next/server";
import { registerUser } from "@/actions/auth.actions";
import type { RegisterInput } from "@/lib/validations/auth.schema";

export async function POST(request: Request) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { success: false, error: "Invalid request body." },
      { status: 400 }
    );
  }

  const result = await registerUser(body as RegisterInput);

  if (!result.success) {
    return NextResponse.json(result, { status: 400 });
  }

  return NextResponse.json({ success: true }, { status: 201 });
}