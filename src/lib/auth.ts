import "server-only";
import { redirect } from "next/navigation";
import { getSession } from "./session";

/** Baca session, redirect ke /admin/login jika bukan admin. Untuk server components. */
export async function requireAdmin(): Promise<void> {
  const session = await getSession();
  if (session.role !== "ADMIN") {
    redirect("/admin/login");
  }
}

/** Untuk route handlers: balas 401 alih-alih redirect. */
export async function isAdmin(): Promise<boolean> {
  const session = await getSession();
  return session.role === "ADMIN";
}
