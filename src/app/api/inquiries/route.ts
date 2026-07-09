import { NextResponse } from "next/server";
import { isEmail, readStringField } from "@/lib/validators";

export async function POST(request: Request) {
  const payload = (await request.json().catch(() => null)) as Record<string, unknown> | null;

  if (!payload) {
    return NextResponse.json({ message: "Invalid request body." }, { status: 400 });
  }

  const name = readStringField(payload, "name");
  const email = readStringField(payload, "email");
  const message = readStringField(payload, "message");

  if (name.length < 2) {
    return NextResponse.json({ message: "Please include your name." }, { status: 422 });
  }

  if (!isEmail(email)) {
    return NextResponse.json({ message: "Please enter a valid email address." }, { status: 422 });
  }

  if (message.length < 10) {
    return NextResponse.json({ message: "Please include a short message." }, { status: 422 });
  }

  return NextResponse.json({
    message: "Thanks. Gulmi Coffee will respond shortly.",
    received: true,
  });
}
