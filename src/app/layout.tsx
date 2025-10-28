import type { Metadata } from "next";
import Link from "next/link";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Kedaulatan Digital & Ketahanan Siber Indonesia",
  description:
    "Portal nasional untuk kedaulatan digital dan ketahanan siber Indonesia, mencakup informasi publik, koordinasi pemerintah, serta kolaborasi riset dan industri.",
  metadataBase: new URL("https://kedaulatan.digital"),
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: "/icon.svg",
    shortcut: ["/icon.svg"],
    apple: "/icon.svg",
  },
  openGraph: {
    title: "Kedaulatan Digital & Ketahanan Siber Indonesia",
    description:
      "Blueprint nasional untuk kedaulatan digital dan ketahanan siber: program publik, portal aman, dan kolaborasi lintas sektor.",
    url: "https://kedaulatan.digital",
    siteName: "Kedaulatan Digital Indonesia",
    locale: "id_ID",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Kedaulatan Digital & Ketahanan Siber Indonesia",
    description:
      "Informasi publik, portal aman, dan kolaborasi data untuk ketahanan siber kesehatan Indonesia.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const navItems = [
    { label: "Beranda", href: "/" },
    { label: "Kedaulatan 101", href: "/kedaulatan-digital" },
    { label: "Program & Roadmap", href: "/program-roadmap" },
    { label: "Pusat Kebijakan", href: "/pusat-kebijakan" },
    { label: "Artikel", href: "/artikel" },
    { label: "Event", href: "/event-pelatihan" },
    { label: "Media", href: "/pusat-media" },
    { label: "FAQ", href: "/faq" },
    { label: "Riset", href: "/riset-dan-referensi" },
    { label: "Admin", href: "/admin" },
  ];

  return (
    <html lang="id" className="scroll-smooth">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-slate-950 text-slate-100`}
      >
        <div className="relative isolate min-h-screen bg-gradient-to-b from-slate-950 via-slate-950 to-slate-950">
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            <div className="absolute left-1/2 top-[-120px] h-[540px] w-[540px] -translate-x-1/2 rounded-full bg-sky-500/15 blur-[200px]" />
            <div className="absolute bottom-[-160px] right-[-20%] h-[420px] w-[420px] rounded-full bg-cyan-400/10 blur-[200px]" />
          </div>
          <header className="relative z-20 border-b border-white/10 bg-slate-950/80 backdrop-blur">
            <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-6">
              <Link href="/" className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-sky-500/20 text-lg font-semibold text-sky-300">
                  KD
                </span>
                <div>
                  <p className="text-xs uppercase tracking-[0.3em] text-sky-300">
                    Indonesia Sovereign Cyber Program
                  </p>
                  <p className="text-lg font-semibold text-white">
                    Kedaulatan Digital & Ketahanan Siber
                  </p>
                </div>
              </Link>
              <nav className="hidden items-center gap-6 text-sm md:flex">
                {navItems.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="rounded-full px-3 py-1.5 font-medium text-slate-200 transition hover:bg-sky-500/20 hover:text-white"
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>
              <div className="flex items-center gap-3">
                <Link
                  href="/portal"
                  className="rounded-full border border-sky-400/60 px-4 py-2 text-sm font-semibold text-sky-200 transition hover:border-sky-300 hover:text-white"
                >
                  Masuk Portal
                </Link>
                <Link
                  href="/portal/lapor-insiden"
                  className="rounded-full bg-sky-500 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-sky-400"
                >
                  Lapor Insiden
                </Link>
              </div>
            </div>
          </header>
          <main className="relative z-10 pb-24">{children}</main>
          <footer className="relative z-10 border-t border-white/10 bg-slate-950/80">
            <div className="mx-auto max-w-6xl px-6 py-12 text-sm text-slate-300">
              <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <p className="text-base font-semibold text-white">
                  Siap wujudkan kedaulatan digital Indonesia.
                </p>
                <div className="flex flex-wrap gap-3">
                  <Link
                    href="mailto:sekretariat@kedaulatan.digital"
                    className="rounded-full border border-white/15 px-4 py-2 text-sm font-semibold text-white transition hover:border-sky-400"
                  >
                    Hubungi Sekretariat
                  </Link>
                  <Link
                    href="/portal/lapor-insiden"
                    className="rounded-full bg-sky-500 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-sky-400"
                  >
                    Lapor Insiden Sekarang
                  </Link>
                </div>
              </div>
              <div className="mt-6 flex flex-col gap-2 text-xs text-slate-400 md:flex-row md:items-center md:justify-between">
                <p>© {new Date().getFullYear()} Program Kedaulatan Digital Indonesia.</p>
                <p>Residensi data: Sovereign Cloud &amp; DC On-Premise Nasional.</p>
              </div>
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}
