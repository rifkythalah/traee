import Image from "next/image";
import Link from "next/link";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { LockKeyhole, Recycle } from "lucide-react";

import { loginAction } from "@/app/login/actions";
import { SESSION_COOKIE } from "@/lib/auth";

type LoginPageProps = {
  searchParams: Promise<{ error?: string }>;
};

const loginIllustrationUrl =
  "https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=clean%20flat%20vector%20illustration%20of%20an%20indonesian%20woman%20holding%20reusable%20bag%2C%20soft%20green%20leaf%20background%2C%20minimal%20login%20page%20illustration%2C%20editorial%20style%2C%20green%20palette&image_size=portrait_4_3";

export default async function LoginPage({ searchParams }: LoginPageProps) {
  const cookieStore = await cookies();
  const role = cookieStore.get(SESSION_COOKIE)?.value;

  if (role === "admin") {
    redirect("/admin");
  }

  if (role === "masyarakat") {
    redirect("/");
  }

  const params = await searchParams;
  const hasError = params.error === "1";

  return (
    <div className="-mt-28 min-h-screen bg-[#f5f5f5] px-6 py-10 md:px-10 lg:px-16 lg:py-12">
      <div className="mx-auto grid min-h-[calc(100vh-2rem)] max-w-7xl items-center gap-10 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="max-w-md">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600">
            <Recycle className="h-7 w-7" />
          </div>

          <h1 className="mt-8 text-4xl font-semibold text-slate-900">Login</h1>
          <p className="mt-3 text-base text-slate-500">Masuk untuk mengakses akun Anda.</p>

          <form action={loginAction} className="mt-10 grid gap-5">
            <label className="grid gap-2">
              <span className="text-sm font-medium text-slate-600">Username</span>
              <input name="username" className="rounded-2xl border border-slate-200 bg-slate-100 px-4 py-3 text-slate-900 outline-none transition focus:border-emerald-500 focus:bg-white" placeholder="Masukkan username" />
            </label>

            <label className="grid gap-2">
              <span className="text-sm font-medium text-slate-600">Password</span>
              <input name="password" type="password" className="rounded-2xl border border-emerald-500 bg-white px-4 py-3 text-slate-900 outline-none transition focus:border-emerald-600" placeholder="Masukkan password" />
            </label>

            <div className="flex justify-end">
              <button type="button" className="text-sm font-medium text-emerald-600 transition hover:text-emerald-700">
                Forgot Password
              </button>
            </div>

            {hasError ? <div className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-600">Username atau password tidak sesuai.</div> : null}

            <button className="mt-2 inline-flex items-center justify-center gap-2 rounded-2xl bg-emerald-600 px-5 py-3 font-medium text-white transition hover:bg-emerald-700">
              <LockKeyhole className="h-4 w-4" />
              Login
            </button>
          </form>
        </div>

        <div className="flex items-center justify-center">
          <div className="relative w-full max-w-2xl">
            <div className="absolute inset-x-10 bottom-6 h-24 rounded-full bg-emerald-100 blur-3xl" />
            <Image src={loginIllustrationUrl} alt="Ilustrasi halaman login RecycleHub" width={1400} height={1200} priority className="relative z-10 h-auto w-full object-contain" />
          </div>
        </div>
      </div>
    </div>
  );
}
