"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";

import { getLoginRole, SESSION_COOKIE } from "@/lib/auth";

export async function loginAction(formData: FormData) {
  const username = String(formData.get("username") ?? "");
  const password = String(formData.get("password") ?? "");
  const role = getLoginRole(username, password);

  if (!role) {
    redirect("/login?error=1");
  }

  const cookieStore = await cookies();

  cookieStore.set(SESSION_COOKIE, role, {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
  });

  redirect(role === "admin" ? "/admin" : "/");
}

export async function logoutAction() {
  const cookieStore = await cookies();

  cookieStore.delete(SESSION_COOKIE);

  redirect("/login");
}
