import type { Metadata } from "next";
import { cookies } from "next/headers";
import { Instrument_Sans, Syne } from "next/font/google";

import { MasyarakatProvider } from "@/components/masyarakat-provider";
import { SiteHeader } from "@/components/site-header";
import { SESSION_COOKIE } from "@/lib/auth";
import type { UserRole } from "@/lib/types";

import "./globals.css";

const instrumentSans = Instrument_Sans({
  variable: "--font-body",
  subsets: ["latin"],
});

const syne = Syne({
  variable: "--font-brand",
  subsets: ["latin"],
  weight: ["500", "700"],
});

export const metadata: Metadata = {
  title: "RecycleHub",
  description:
    "Aplikasi pengumpulan barang bekas berbasis web untuk masyarakat dan admin.",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const cookieStore = await cookies();
  const sessionRole =
    (cookieStore.get(SESSION_COOKIE)?.value as UserRole | undefined) ?? null;

  return (
    <html
      lang="id"
      data-scroll-behavior="smooth"
      className={`${instrumentSans.variable} ${syne.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-background text-foreground">
        <MasyarakatProvider initialRole={sessionRole}>
          <div className="tokopedia-shell relative min-h-screen overflow-hidden">
            <SiteHeader />
            <main className="relative pt-28 lg:pt-24">{children}</main>
          </div>
        </MasyarakatProvider>
      </body>
    </html>
  );
}
