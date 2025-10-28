const kpiCards = [
  {
    title: "Incidents Open",
    value: 18,
    delta: "-22% vs last week",
    tone: "emerald",
  },
  {
    title: "Average MTTD",
    value: "4m 21s",
    delta: "-18%",
    tone: "emerald",
  },
  {
    title: "Containment MTTR",
    value: "27m",
    delta: "-9%",
    tone: "emerald",
  },
  {
    title: "FL Adoption",
    value: "12 RS",
    delta: "+2 onboarded",
    tone: "sky",
  },
];

const incidents = [
  {
    id: "INC-8721",
    type: "Ransomware",
    sector: "RS Pendidikan",
    status: "Containment",
    detected: "06:42",
    eta: "2h",
  },
  {
    id: "INC-8718",
    type: "Phishing",
    sector: "Lab Biofarma",
    status: "Eradication",
    detected: "04:19",
    eta: "45m",
  },
  {
    id: "INC-8716",
    type: "Data Leak",
    sector: "Kemenkes",
    status: "Investigasi",
    detected: "02:05",
    eta: "Pending",
  },
  {
    id: "INC-8712",
    type: "OT Disruption",
    sector: "RS Rujukan",
    status: "Recovery",
    detected: "Kemarin",
    eta: "4h",
  },
];

const flRounds = [
  {
    round: "#128",
    goal: "Deteksi sepsis",
    participants: 10,
    progress: 76,
    status: "Running",
  },
  {
    round: "#127",
    goal: "Prediksi beban ICU",
    participants: 8,
    progress: 100,
    status: "Completed",
  },
  {
    round: "#126",
    goal: "Anomali radiologi",
    participants: 6,
    progress: 48,
    status: "Paused",
  },
];

const aiSuggestions = [
  "Ringkas status insiden ransomware terbaru",
  "Susun rekomendasi kebijakan untuk RS dengan MTTD > 10 menit",
  "Analisis round federated learning #128 dan identifikasi peserta bermasalah",
];

const playbookProgress = [
  {
    name: "Ransomware Rapid Response",
    completion: 82,
    owner: "BSSN",
  },
  {
    name: "Data Leak Notification",
    completion: 64,
    owner: "Kemenkes",
  },
  {
    name: "OT Resilience Testing",
    completion: 53,
    owner: "Kemenhan",
  },
];

export default function AdminDashboard() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-10">
      <section>
        <h1 className="text-3xl font-semibold text-white">Dashboard Admin</h1>
        <p className="mt-2 text-sm text-slate-300">
          Monitor KPI nasional, orkestrasi insiden, dan kolaborasi federated learning dengan dukungan AI Ops Copilot.
        </p>
      </section>
      <section className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {kpiCards.map((card) => (
          <div
            key={card.title}
            className="rounded-3xl border border-white/10 bg-slate-900/70 p-5"
          >
            <p className="text-xs uppercase tracking-[0.3em] text-slate-400">{card.title}</p>
            <p className="mt-3 text-3xl font-semibold text-white">{card.value}</p>
            <p
              className={`mt-2 text-xs font-medium ${
                card.tone === "emerald"
                  ? "text-emerald-300"
                  : card.tone === "sky"
                    ? "text-sky-300"
                    : "text-slate-300"
              }`}
            >
              {card.delta}
            </p>
          </div>
        ))}
      </section>
      <section className="mt-10 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="rounded-3xl border border-white/10 bg-slate-900/70 p-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-semibold text-white">Incident Snapshot</h2>
              <p className="mt-1 text-xs text-slate-400">Pembaharuan 5 menit terakhir</p>
            </div>
            <span className="rounded-full bg-red-500/20 px-3 py-1 text-xs font-semibold text-red-200">
              3 Critical
            </span>
          </div>
          <div className="mt-4 overflow-hidden rounded-2xl border border-white/10">
            <table className="min-w-full text-sm">
              <thead className="bg-slate-950/80 text-left text-xs uppercase tracking-[0.2em] text-slate-400">
                <tr>
                  <th className="px-4 py-3">ID</th>
                  <th className="px-4 py-3">Jenis</th>
                  <th className="px-4 py-3">Sektor</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3">Deteksi</th>
                  <th className="px-4 py-3">ETA</th>
                </tr>
              </thead>
              <tbody>
                {incidents.map((item) => (
                  <tr key={item.id} className="border-t border-white/5 text-slate-200">
                    <td className="px-4 py-3 font-semibold text-sky-200">{item.id}</td>
                    <td className="px-4 py-3">{item.type}</td>
                    <td className="px-4 py-3">{item.sector}</td>
                    <td className="px-4 py-3">
                      <span className="rounded-full bg-slate-800/80 px-3 py-1 text-xs font-semibold text-slate-200">
                        {item.status}
                      </span>
                    </td>
                    <td className="px-4 py-3">{item.detected}</td>
                    <td className="px-4 py-3">{item.eta}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <div className="flex flex-col gap-6">
          <div className="rounded-3xl border border-white/10 bg-slate-900/70 p-6">
            <h2 className="text-xl font-semibold text-white">AI Ops Copilot</h2>
            <p className="mt-2 text-sm text-slate-300">
              AI generatif membantu merangkum insiden, menyarankan kontrol, dan menyiapkan komunikasi publik. Semua di-trace dengan audit trail.
            </p>
            <div className="mt-4 space-y-3 text-sm text-slate-200">
              <div className="rounded-2xl border border-sky-500/30 bg-slate-950/60 p-4">
                <p className="text-xs uppercase tracking-[0.3em] text-sky-300">Copilot</p>
                <p className="mt-2 text-sm text-slate-200">
                  “Ransomware INC-8721 sudah terkendali 68%. Rekomendasi: jalankan playbook backup validation dan siapkan briefing media dalam 30 menit.”
                </p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-slate-950/40 p-4">
                <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Anda</p>
                <p className="mt-2 text-sm text-slate-200">
                  “Ringkas keterlibatan RS pendidikan dan siapkan poin komunikasi untuk Kemenkes.”
                </p>
              </div>
            </div>
            <div className="mt-4 flex flex-wrap gap-2 text-xs">
              {aiSuggestions.map((suggestion) => (
                <span
                  key={suggestion}
                  className="rounded-full border border-white/10 px-3 py-1 text-slate-300"
                >
                  {suggestion}
                </span>
              ))}
            </div>
            <div className="mt-4 rounded-2xl border border-white/10 bg-slate-950/60 p-3">
              <p className="text-[10px] uppercase tracking-[0.3em] text-slate-500">
                Audit Trail
              </p>
              <p className="mt-2 text-xs text-slate-300">
                Input dan output AI dicatat, model terbaru: SovereignLLM-7B v2.3 • Bias & hallucinasi dikontrol dengan guardrail ruleset.
              </p>
            </div>
          </div>
          <div className="rounded-3xl border border-white/10 bg-slate-900/70 p-6">
            <h2 className="text-xl font-semibold text-white">Playbook Progress</h2>
            <div className="mt-4 space-y-4">
              {playbookProgress.map((playbook) => (
                <div key={playbook.name}>
                  <div className="flex items-center justify-between text-sm">
                    <p className="font-medium text-slate-200">{playbook.name}</p>
                    <span className="text-xs text-slate-400">{playbook.owner}</span>
                  </div>
                  <div className="mt-2 h-2 rounded-full bg-slate-800">
                    <div
                      className="h-2 rounded-full bg-sky-500"
                      style={{ width: `${playbook.completion}%` }}
                    />
                  </div>
                  <p className="mt-1 text-xs text-slate-400">{playbook.completion}% selesai</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      <section className="mt-10 rounded-3xl border border-white/10 bg-slate-900/70 p-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
          <div>
            <h2 className="text-xl font-semibold text-white">Federated Learning Rounds</h2>
            <p className="mt-2 text-sm text-slate-300">
              Monitor status training, partisipan aktif, dan otomatisasi publish ke model registry.
            </p>
          </div>
          <span className="rounded-full bg-sky-500/20 px-3 py-1 text-xs font-semibold text-sky-200">
            Guardrail DP aktif
          </span>
        </div>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {flRounds.map((round) => (
            <div
              key={round.round}
              className="rounded-2xl border border-white/10 bg-slate-950/60 p-5"
            >
              <p className="text-xs uppercase tracking-[0.3em] text-slate-400">{round.round}</p>
              <p className="mt-3 text-sm font-semibold text-white">{round.goal}</p>
              <p className="mt-2 text-xs text-slate-400">{round.participants} peserta</p>
              <div className="mt-3 h-2 rounded-full bg-slate-800">
                <div
                  className={`h-2 rounded-full ${
                    round.status === "Completed"
                      ? "bg-emerald-400"
                      : round.status === "Paused"
                        ? "bg-amber-400"
                        : "bg-sky-500"
                  }`}
                  style={{ width: `${round.progress}%` }}
                />
              </div>
              <p className="mt-2 text-xs text-slate-400">Status: {round.status}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
