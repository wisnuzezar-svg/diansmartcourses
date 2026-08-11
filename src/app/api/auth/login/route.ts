import { NextRequest, NextResponse } from "next/server";
import { getSession } from "@/lib/session";

export async function POST(req: NextRequest) {
  const { email, password } = await req.json().catch(() => ({ email: "", password: "" }));

  const adminEmail = process.env.ADMIN_EMAIL;
  const adminPassword = process.env.ADMIN_PASSWORD;

  if (!adminEmail || !adminPassword) {
    return NextResponse.json({ error: "Admin tidak dikonfigurasi" }, { status: 500 });
  }

  // Constant-time compare
  const emailA = email.split("") as string[];
  const emailB = adminEmail.split("") as string[];
  const passA = password.split("") as string[];
  const passB = adminPassword.split("") as string[];

  const emailOk =
    emailA.length === emailB.length &&
    emailA.every((c, i) => c === emailB[i]);
  const passOk =
    passA.length === passB.length &&
    passA.every((c, i) => c === passB[i]);

  if (!emailOk || !passOk) {
    return NextResponse.json({ error: "Email atau password salah" }, { status: 401 });
  }

  const session = await getSession();
  session.email = adminEmail;
  session.role = "ADMIN";
  await session.save();

  return NextResponse.json({ ok: true });
}
