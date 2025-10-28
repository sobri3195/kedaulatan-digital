const incidentSummary = [
  { label: "Total minggu ini", value: 42, tone: "sky" },
  { label: "Critical", value: 6, tone: "red" },
  { label: "Resolved", value: "88%", tone: "emerald" },
  { label: "Rata-rata SLA", value: "3h 12m", tone: "emerald" },
];

const incidentTable = [
  {
    id: "INC-8721",
    title: "Ransomware encrypting PACS",
    sector: "RS Pendidikan",
    severity: "Critical",
    status: "Containment",
    owner: "BSSN",
  },
  {
    id: "INC-8719",
    title: "Phishing credential leak",
    sector: "RSUD Makassar",
    severity: "High",
    status: "Eradication",
    owner: "RSUD",
  },
  {
    id: "INC-8716",
    title: "Unauthorized HL7 data export",
    sector: "Kemenkes",
    severity: "High",
    status: "Investigasi",
    owner: "Kemenkes",
  },
  {
    id: "INC-8714",
    title: "OT network anomaly",
    sector: "RS Rujukan Jawa Timur",
    severity: "Medium",
    status: "Monitoring",
    owner: "RS",
  },
];

const timeline = [
  "06:42 • Alert ransomware dikirim ke Command Center",
  "06:49 • Isolasi subnet dan snapshot VM dimulai",
  "07:05 • Copilot siapkan draft komunikasi publik",
  "07:23 • Playbook backup validation dijalankan",
  "08:01 • Status containment 68%",
];

const aiInsights = [
  "Gunakan Copilot untuk menilai kebutuhan eskalasi ke Kemenhan berdasarkan severitas",
  "Rangkum insiden dengan template komunikasi humas dalam 3 poin",
  "Analisis root cause otentikasi multi-factor yang gagal",
];

export default function AdminIncidents() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-10">
      <h1 className="text-3xl font-semibold text-white">Incident Center</h1>
      <p className="mt-2 text-sm text-slate-300">
        Kelola pipeline insiden end-to-end, lihat status terkini, dan manfaatkan AI Copilot untuk rekomendasi tindakan.
      </p>
      <section className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {incidentSummary.map((item) => (
          <div
            key={item.label}
            className="rounded-3xl border border-white/10 bg-slate-900/70 p-5"
          >
            <p className="text-xs uppercase tracking-[0.3em] text-slate-400">{item.label}</p>
            <p className="mt-3 text-3xl font-semibold text-white">{item.value}</p>
            <p
              className={`mt-2 text-xs font-medium ${
                item.tone === "emerald"
                  ? "text-emerald-300"
                  : item.tone === "red"
                    ? "text-red-300"
                    : "text-sky-300"
              }`}
            >
              Status OK
            </p>
          </div>
        ))}
      </section>
      <section className="mt-10 rounded-3xl border border-white/10 bg-slate-900/70 p-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="text-xl font-semibold text-white">Daftar Insiden Aktif</h2>
            <p className="mt-1 text-xs text-slate-400">Filter: Sektor kesehatan • 24 jam terakhir</p>
          </div>
          <div className="flex flex-wrap gap-2 text-xs">
            <span className="rounded-full bg-sky-500/20 px-3 py-1 text-sky-200">
              Semua Severitas
            </span>
            <span className="rounded-full border border-white/10 px-3 py-1 text-slate-300">
              STIX Export
            </span>
            <span className="rounded-full border border-white/10 px-3 py-1 text-slate-300">
              Generate Laporan AI
            </span>
          </div>
        </div>
        <div className="mt-4 overflow-hidden rounded-2xl border border-white/10">
          <table className="min-w-full text-sm">
            <thead className="bg-slate-950/80 text-left text-xs uppercase tracking-[0.2em] text-slate-400">
              <tr>
                <th className="px-4 py-3">ID</th>
                <th className="px-4 py-3">Judul</th>
                <th className="px-4 py-3">Sektor</th>
                <th className="px-4 py-3">Severitas</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Owner</th>
              </tr>
            </thead>
            <tbody>
              {incidentTable.map((row) => (
                <tr key={row.id} className="border-t border-white/5 text-slate-200">
                  <td className="px-4 py-3 font-semibold text-sky-200">{row.id}</td>
                  <td className="px-4 py-3">{row.title}</td>
                  <td className="px-4 py-3">{row.sector}</td>
                  <td className="px-4 py-3">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${
                        row.severity === "Critical"
                          ? "bg-red-500/20 text-red-200"
                          : row.severity === "High"
                            ? "bg-orange-500/20 text-orange-200"
                            : "bg-amber-500/20 text-amber-200"
                      }`}
                    >
                      {row.severity}
                    </span>
                  </td>
                  <td className="px-4 py-3">{row.status}</td>
                  <td className="px-4 py-3 text-xs text-slate-400">{row.owner}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
      <section className="mt-10 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="rounded-3xl border border-white/10 bg-slate-900/70 p-6">
          <h2 className="text-xl font-semibold text-white">Timeline Insiden Prioritas</h2>
          <ul className="mt-4 space-y-3 text-sm text-slate-200">
            {timeline.map((item) => (
              <li key={item} className="flex items-start gap-3">
                <span className="mt-2 h-2.5 w-2.5 rounded-full bg-red-400" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-3xl border border-white/10 bg-slate-900/70 p-6">
          <h2 className="text-xl font-semibold text-white">AI Copilot Insight</h2>
          <p className="mt-2 text-sm text-slate-300">
            Copilot memanfaatkan SovereignLLM dengan guardrail untuk membantu investigasi cepat tanpa mengakses PHI.
          </p>
          <div className="mt-4 space-y-3 text-xs text-slate-200">
            {aiInsights.map((insight) => (
              <div key={insight} className="rounded-2xl border border-white/10 bg-slate-950/60 p-4">
                {insight}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
