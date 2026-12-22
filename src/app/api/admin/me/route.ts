import { NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth/session-user";
import { isSuperAdmin } from "@/lib/auth/super-admin";

export async function GET() {
  const session = await getSessionUser();
  if (!session.ok) return NextResponse.json({ isSuperAdmin: false });
  return NextResponse.json({ isSuperAdmin: isSuperAdmin(session.user) });
}
