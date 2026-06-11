import { NextResponse } from "next/server";
import { ADMIN_COOKIE_NAME, createAdminAuthToken, isValidAdminLogin } from "../../../admin/auth";

export async function POST(request: Request) {
  const body = (await request.json()) as { username?: string; password?: string };
  const username = body.username?.trim() || "";
  const password = body.password || "";

  if (!isValidAdminLogin(username, password)) {
    return NextResponse.json({ success: false, error: "Invalid admin credentials." }, { status: 401 });
  }

  const response = NextResponse.json({ success: true });
  response.cookies.set({
    name: ADMIN_COOKIE_NAME,
    value: createAdminAuthToken(),
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/admin",
  });

  return response;
}
