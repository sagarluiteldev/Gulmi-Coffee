import { NextResponse } from "next/server";
import { isEmail, readStringField } from "@/lib/validators";

export async function POST(request: Request) {
  const payload = (await request.json().catch(() => null)) as Record<string, unknown> | null;

  if (!payload) {
    return NextResponse.json({ message: "Invalid request body." }, { status: 400 });
  }

  const email = readStringField(payload, "email");

  if (!isEmail(email)) {
    return NextResponse.json({ message: "Please enter a valid email address." }, { status: 422 });
  }

  return NextResponse.json({
    message: "You're on the Gulmi Coffee list.",
    subscribed: true,
  });
}
