"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "./prisma";
import { isAdmin } from "./auth";
import type { RegistrationStatus } from "@prisma/client";

async function guard(): Promise<void> {
  if (!(await isAdmin())) {
    throw new Error("Unauthorized");
  }
}

export async function updateStatus(id: string, status: RegistrationStatus): Promise<void> {
  await guard();
  await prisma.registration.update({ where: { id }, data: { status } });
  revalidatePath("/admin/dashboard");
}

export async function deleteRegistration(id: string): Promise<void> {
  await guard();
  await prisma.registration.delete({ where: { id } });
  revalidatePath("/admin/dashboard");
}
