import { redirect } from "next/navigation";
import Image from "next/image";
import { getSession } from "@/lib/session";
import LoginForm from "./LoginForm";

export const dynamic = "force-dynamic";

export default async function LoginPage() {
  const session = await getSession();
  if (session.role === "ADMIN") {
    redirect("/admin/dashboard");
  }

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center px-6">
      <div className="bg-white rounded-xl shadow-lg p-8 w-full max-w-md">
        <div className="text-center mb-8">
          <Image
            src="/logo.jpeg"
            alt="Logo Dian Smart Courses"
            width={64}
            height={64}
            className="rounded-full object-cover mx-auto mb-4"
          />
          <h1 className="text-2xl font-bold text-slate-800">Admin Dian Smart Courses</h1>
          <p className="text-slate-600 mt-1">Masuk untuk mengelola pendaftaran</p>
        </div>
        <LoginForm />
      </div>
    </div>
  );
}
