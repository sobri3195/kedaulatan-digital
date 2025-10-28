import Link from "next/link";

const portalSections = [
  {
    title: "Dashboard Eksekutif",
    description:
      "Heatmap nasional, KPI MTTD/MTTR, dan peringatan dini lintas sektor untuk pengambil kebijakan.",
    href: "/portal/dashboard",
    highlight: "Prioritas pemerintah",
  },
  {
    title: "RS & Kesehatan",
    description:
      "Pelaporan insiden STIX/TAXII, integrasi sensor, FL workspace, dan compliance center untuk RS & lab.",
    href: "/portal/rs-dan-kesehatan",
    highlight: "Operasional RS",
  },
  {
    title: "Riset & Inovasi",
    description:
      "Sandbox data sintetis, notebook terkelola, dan challenge federated learning untuk komunitas riset.",
    href: "/portal/riset-innovasi",
    highlight: "Kolaborasi data",
  },
  {
    title: "Red Team & IR",
    description:
      "Simulator tabletop, pengujian adversarial, dan generator playbook pemulihan untuk tim respons.",
    href: "/portal/red-team-ir",
    highlight: "Kesiapsiagaan",
  },
];

const assurances = [
  {
    title: "Zero Trust",
    points: [
      "Autentikasi SSO SAML/OIDC + MFA/FIDO2",
      "Just-in-time access dan continuous risk scoring",
      "Policy enforcement OPA di setiap request",
    ],
  },
  {
    title: "Data Sovereignty",
    points: [
      "Residensi data di sovereign cloud & on-prem Indonesia",
      "Enkripsi TLS 1.3 dan AES-256-GCM dengan envelope KMS",
      "Audit log WORM & forensic hash chain",
    ],
  },
  {
    title: "Privacy Engineering",
    points: [
      "Federated Learning dengan secure aggregation",
      "Differential Privacy (ε terukur) untuk kueri sensitif",
      "Opsi Fully Homomorphic Encryption untuk kueri terbatas",
    ],
  },
];

export default function PortalLanding() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-20">
      <section className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
        <div>
          <p className="inline-flex items-center rounded-full bg-slate-800/80 px-4 py-1 text-xs font-medium text-sky-200 ring-1 ring-white/10">
            Secure Portal • Role-Based Access
          </p>
          <h1 className="mt-6 text-4xl font-semibold leading-tight text-white md:text-5xl">
            Portal aman untuk koordinasi nasional dan kolaborasi data kesehatan yang terlindungi.
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-slate-300">
            Platform ini menyediakan dashboard eksekutif real-time, orkestrasi insiden untuk RS, sandbox riset, serta fasilitas red-team terintegrasi guna memperkuat ketahanan siber Indonesia.
          </p>
          <div className="mt-8 flex flex-wrap gap-4 text-sm font-medium">
            <Link
              href="/portal/lapor-insiden"
              className="rounded-full bg-sky-500 px-5 py-2 text-slate-950 transition hover:bg-sky-400"
            >
              Lapor Insiden Sekarang
            </Link>
            <Link
              href="mailto:sekretariat@kedaulatan.digital"
              className="rounded-full border border-white/15 px-5 py-2 text-slate-100 transition hover:border-sky-400 hover:text-white"
            >
              Jadwalkan Demo Portal
            </Link>
          </div>
        </div>
        <div className="grid gap-4 rounded-3xl border border-white/10 bg-slate-900/50 p-6 backdrop-blur">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-300">Kabinet peringatan aktif</p>
              <p className="mt-1 text-3xl font-semibold text-white">6</p>
            </div>
            <span className="rounded-full bg-orange-500/20 px-3 py-1 text-xs font-semibold text-orange-200">
              2 sektor kritikal
            </span>
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-300">Incident SLA terpenuhi</p>
              <p className="mt-1 text-3xl font-semibold text-white">93%</p>
            </div>
            <span className="rounded-full bg-emerald-500/20 px-3 py-1 text-xs font-semibold text-emerald-200">
              +5% QoQ
            </span>
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-300">Permintaan akses disetujui</p>
              <p className="mt-1 text-3xl font-semibold text-white">48</p>
            </div>
            <span className="rounded-full bg-sky-500/20 px-3 py-1 text-xs font-semibold text-sky-200">
              Just-in-time
            </span>
          </div>
        </div>
      </section>
      <section className="mt-16">
        <h2 className="text-2xl font-semibold text-white md:text-3xl">
          Akses berdasarkan peran untuk kebutuhan spesifik
        </h2>
        <p className="mt-3 max-w-3xl text-slate-300">
          Setiap segmen memperoleh dashboard, workflow, dan integrasi yang relevan. Portal mendukung delegasi hak akses granular serta audit trail lengkap di setiap aksi.
        </p>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {portalSections.map((section) => (
            <Link
              key={section.href}
              href={section.href}
              className="flex h-full flex-col gap-4 rounded-3xl border border-white/10 bg-slate-900/50 p-6 transition hover:border-sky-400/40 hover:bg-slate-900/70"
            >
              <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-[0.3em] text-sky-300">
                <span>{section.highlight}</span>
                <span>→</span>
              </div>
              <h3 className="text-xl font-semibold text-white">{section.title}</h3>
              <p className="text-sm text-slate-300">{section.description}</p>
              <span className="mt-auto text-sm font-medium text-sky-300">Pelajari lebih lanjut</span>
            </Link>
          ))}
        </div>
      </section>
      <section className="mt-16">
        <h2 className="text-2xl font-semibold text-white md:text-3xl">
          Assurance keamanan dan privasi kelas nasional
        </h2>
        <div className="mt-8 grid gap-6 lg:grid-cols-3">
          {assurances.map((assurance) => (
            <div
              key={assurance.title}
              className="rounded-3xl border border-white/10 bg-slate-900/50 p-6"
            >
              <h3 className="text-lg font-semibold text-white">{assurance.title}</h3>
              <ul className="mt-4 space-y-3 text-sm text-slate-200">
                {assurance.points.map((point) => (
                  <li key={point} className="flex items-start gap-3">
                    <span className="mt-2 h-2.5 w-2.5 rounded-full bg-emerald-400" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
