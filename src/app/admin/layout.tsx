import Link from "next/link";

const adminNav = [
  { label: "Dashboard", href: "/admin" },
  { label: "AI Threat & Anomaly", href: "/admin/ai-threat" },
  { label: "FL Health Sandbox", href: "/admin/federated-learning" },
  { label: "Sovereign Data Vault", href: "/admin/data-vault" },
  { label: "AI Policy Engine", href: "/admin/policy-engine" },
  { label: "National Cyber Health Index", href: "/admin/nchi" },
  { label: "Synthetic Data Lab", href: "/admin/synthetic-data-lab" },
  { label: "Adversarial Simulator", href: "/admin/adversarial" },
  { label: "Human-in-the-Loop", href: "/admin/human-command" },
  { label: "Incident Center", href: "/admin/incidents" },
  { label: "Playbook Automation", href: "/admin/playbooks" },
  { label: "Content & Insight", href: "/admin/content" },
];

const featureHighlights = [
  {
    icon: "⚙️",
    title: "AI Threat & Anomaly Dashboard",
    detail:
      "eBPF telemetry, streaming ML, dan OPA menghadirkan heatmap ancaman nasional berikut metrik MTTD/MTTR real-time.",
  },
  {
    icon: "🏥",
    title: "Federated Learning Health Sandbox",
    detail:
      "Koordinator FL nasional (FedML/Flower) mengagregasi model antar RS dengan secure aggregation, DP ε, dan audit log.",
  },
  {
    icon: "🔐",
    title: "Sovereign Data Vault",
    detail:
      "Lapisan enkripsi ganda FHE + AES-256, KMS domestik, dan immutable log memastikan kepatuhan residensi data.",
  },
  {
    icon: "🤖",
    title: "AI Policy Engine",
    detail:
      "XAI menegakkan kebijakan digital otomatis dan menjelaskan keputusan seperti blokir akses lintas batas NKRI.",
  },
  {
    icon: "📈",
    title: "National Cyber Health Index",
    detail:
      "Skor 0–100 gabungan infrastruktur, literasi, keamanan, dan integrasi AI dengan peta interaktif Indonesia.",
  },
  {
    icon: "🧬",
    title: "Synthetic Data Lab",
    detail:
      "DP-GAN, DP-SGD, dan slider privacy vs utility menyajikan data sintetis aman untuk riset medis/pertahanan.",
  },
  {
    icon: "🕵️‍♂️",
    title: "Adversarial Attack Simulator",
    detail:
      "FGSM/PGD menguji ketahanan AI klinis, lengkap dengan deteksi, pemulihan, dan visualisasi explainable.",
  },
  {
    icon: "🧑‍💻",
    title: "Human-in-the-Loop Command",
    detail:
      "RLHF dan policy tracing memadukan rekomendasi AI dengan persetujuan akhir manusia untuk tata kelola adaptif.",
  },
];

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="relative flex min-h-screen bg-slate-950 text-slate-100">
      <aside className="hidden w-80 border-r border-white/10 bg-slate-950/60 px-6 py-8 lg:flex lg:flex-col lg:gap-6">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-sky-300">
            Admin Panel
          </p>
          <h1 className="mt-2 text-xl font-semibold text-white">
            Command Center
          </h1>
          <p className="mt-2 text-xs text-slate-400">
            Monitoring & orkestrasi operasional
          </p>
        </div>
        <nav className="mt-4 flex flex-col gap-2 text-sm">
          {adminNav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-xl px-4 py-3 font-medium text-slate-300 transition hover:bg-sky-500/15 hover:text-white"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="mt-6 rounded-3xl border border-white/10 bg-slate-950/70 p-4">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-sky-200">
            Fitur-Fitur Utama
          </p>
          <div className="mt-4 flex flex-col gap-3 text-xs text-slate-300">
            {featureHighlights.map((feature) => (
              <div key={feature.title} className="rounded-2xl border border-white/10 bg-slate-900/70 p-3">
                <p className="text-sm font-semibold text-white">
                  <span className="mr-2 text-base">{feature.icon}</span>
                  {feature.title}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-slate-300">
                  {feature.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </aside>
      <div className="flex flex-1 flex-col">
        <header className="flex h-16 items-center justify-between border-b border-white/10 bg-slate-950/70 px-6 backdrop-blur">
          <div>
            <h2 className="text-lg font-semibold text-white">Program Kedaulatan Digital</h2>
            <p className="text-xs text-slate-400">Admin panel dengan AI Ops Copilot</p>
          </div>
          <div className="flex items-center gap-3 text-xs text-slate-300">
            <span className="rounded-full bg-emerald-500/20 px-3 py-1 font-semibold text-emerald-200">
              Sistem Stabil
            </span>
            <span>Versi 0.1.0</span>
          </div>
        </header>
        <main className="flex-1 overflow-y-auto bg-slate-950/60">{children}</main>
      </div>
    </div>
  );
}
