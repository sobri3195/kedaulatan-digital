const datasetRequests = [
  {
    id: "REQ-3012",
    dataset: "Sepsis Alert Synthetic",
    requester: "Universitas Indonesia",
    purpose: "Evaluasi model explainable AI",
    status: "Approved",
    expiry: "14 hari",
  },
  {
    id: "REQ-3008",
    dataset: "Threat Telemetry Aggregated",
    requester: "Startup CyberHealth",
    purpose: "Membangun deteksi anomali",
    status: "Review",
    expiry: "-",
  },
  {
    id: "REQ-3005",
    dataset: "Incident Response Benchmark",
    requester: "Politeknik Siber",
    purpose: "Pelatihan IR",
    status: "Delivered",
    expiry: "7 hari",
  },
];

const notebooks = [
  {
    name: "Notebook #A162",
    owner: "UI",
    status: "Running",
    runtime: "GPU 1x",
    lastActive: "12m lalu",
  },
  {
    name: "Notebook #A154",
    owner: "ITB",
    status: "Idle",
    runtime: "CPU",
    lastActive: "2h lalu",
  },
  {
    name: "Notebook #A149",
    owner: "Startup CyberHealth",
    status: "Terminated",
    runtime: "GPU 2x",
    lastActive: "Kemarin",
  },
];

const aiHelpers = [
  "Evaluasi apakah permintaan dataset memenuhi DUA dan prinsip minimisasi",
  "Ringkas hasil challenge board terakhir beserta juara",
  "Rancang eksperimen synthetic data baru dengan epsilon 0.6",
];

const challengeBoard = [
  {
    title: "FL Challenge • Deteksi Sepsis",
    participants: 24,
    prize: "Rp150 juta",
    status: "Berjalan",
  },
  {
    title: "Synthetic Data Quality Hackathon",
    participants: 18,
    prize: "Rp80 juta",
    status: "Prapendaftaran",
  },
  {
    title: "Incident Narrative Generator",
    participants: 12,
    prize: "Rp50 juta",
    status: "Selesai",
  },
];

export default function AdminSandbox() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-10">
      <h1 className="text-3xl font-semibold text-white">Sandbox & Data Access</h1>
      <p className="mt-2 text-sm text-slate-300">
        Kelola permintaan dataset sintetis, notebook terisolasi, dan challenge board untuk inovasi kedaulatan digital.
      </p>
      <section className="mt-8 rounded-3xl border border-white/10 bg-slate-900/70 p-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="text-xl font-semibold text-white">Permintaan Dataset</h2>
            <p className="mt-1 text-xs text-slate-400">Audit guardrail DP & DUA otomatis</p>
          </div>
          <div className="flex flex-wrap gap-2 text-xs">
            <span className="rounded-full bg-sky-500/20 px-3 py-1 text-sky-200">DP Validated</span>
            <span className="rounded-full border border-white/10 px-3 py-1 text-slate-300">Generate DUA AI</span>
          </div>
        </div>
        <div className="mt-4 overflow-hidden rounded-2xl border border-white/10">
          <table className="min-w-full text-sm">
            <thead className="bg-slate-950/80 text-left text-xs uppercase tracking-[0.2em] text-slate-400">
              <tr>
                <th className="px-4 py-3">ID</th>
                <th className="px-4 py-3">Dataset</th>
                <th className="px-4 py-3">Pemohon</th>
                <th className="px-4 py-3">Tujuan</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Kedaluwarsa</th>
              </tr>
            </thead>
            <tbody>
              {datasetRequests.map((row) => (
                <tr key={row.id} className="border-t border-white/5 text-slate-200">
                  <td className="px-4 py-3 font-semibold text-sky-200">{row.id}</td>
                  <td className="px-4 py-3">{row.dataset}</td>
                  <td className="px-4 py-3">{row.requester}</td>
                  <td className="px-4 py-3 text-xs text-slate-300">{row.purpose}</td>
                  <td className="px-4 py-3">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${
                        row.status === "Approved"
                          ? "bg-emerald-500/20 text-emerald-200"
                          : row.status === "Review"
                            ? "bg-amber-500/20 text-amber-200"
                            : "bg-sky-500/20 text-sky-200"
                      }`}
                    >
                      {row.status}
                    </span>
                  </td>
                  <td className="px-4 py-3">{row.expiry}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
      <section className="mt-10 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="rounded-3xl border border-white/10 bg-slate-900/70 p-6">
          <h2 className="text-xl font-semibold text-white">Notebook Hosted</h2>
          <div className="mt-4 space-y-4">
            {notebooks.map((notebook) => (
              <div
                key={notebook.name}
                className="rounded-2xl border border-white/10 bg-slate-950/60 p-4"
              >
                <div className="flex items-center justify-between text-sm">
                  <p className="font-medium text-slate-200">{notebook.name}</p>
                  <span className="text-xs text-slate-400">{notebook.owner}</span>
                </div>
                <div className="mt-2 flex items-center gap-4 text-xs text-slate-400">
                  <span>Status: {notebook.status}</span>
                  <span>Runtime: {notebook.runtime}</span>
                  <span>Aktif: {notebook.lastActive}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="flex flex-col gap-6">
          <div className="rounded-3xl border border-white/10 bg-slate-900/70 p-6">
            <h2 className="text-xl font-semibold text-white">AI Sandbox Copilot</h2>
            <div className="mt-4 space-y-3 text-xs text-slate-200">
              {aiHelpers.map((helper) => (
                <div key={helper} className="rounded-2xl border border-white/10 bg-slate-950/60 p-4">
                  {helper}
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-3xl border border-white/10 bg-slate-900/70 p-6">
            <h2 className="text-xl font-semibold text-white">Challenge Board</h2>
            <div className="mt-4 space-y-4 text-sm text-slate-200">
              {challengeBoard.map((challenge) => (
                <div key={challenge.title} className="rounded-2xl border border-white/10 bg-slate-950/60 p-4">
                  <p className="font-medium text-white">{challenge.title}</p>
                  <p className="mt-1 text-xs text-slate-400">
                    Peserta: {challenge.participants} • Hadiah: {challenge.prize}
                  </p>
                  <p className="mt-1 text-xs text-slate-400">Status: {challenge.status}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
