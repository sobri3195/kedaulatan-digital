const playbooks = [
  {
    name: "Ransomware Rapid Response",
    version: "v3.2",
    owner: "BSSN",
    steps: 14,
    completion: 82,
    lastReview: "7 hari lalu",
  },
  {
    name: "Data Leak Notification",
    version: "v1.9",
    owner: "Kemenkes",
    steps: 9,
    completion: 64,
    lastReview: "12 hari lalu",
  },
  {
    name: "OT Resilience",
    version: "v2.4",
    owner: "Kemenhan",
    steps: 11,
    completion: 53,
    lastReview: "2 hari lalu",
  },
];

const generatorPrompts = [
  "Generate playbook untuk 'Supply Chain Compromise' dengan fokus farmasi",
  "Optimalkan playbook incident komunikasi publik untuk bahasa Inggris",
  "Buat ringkasan pasca-insiden untuk INC-8721",
];

const automationFlow = [
  "AI Copilot mengumpulkan log dari portal",
  "Skor kepatuhan playbook terhadap standar NIST",
  "Notifikasi dikirim ke owner jika SLA melewati 70%",
];

export default function AdminPlaybooks() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-10">
      <h1 className="text-3xl font-semibold text-white">Playbook Automation</h1>
      <p className="mt-2 text-sm text-slate-300">
        Kelola playbook respons insiden, generator otomatis berbasis AI, dan monitor kepatuhan terhadap standar nasional.
      </p>
      <section className="mt-8 grid gap-6 md:grid-cols-3">
        {playbooks.map((playbook) => (
          <div
            key={playbook.name}
            className="rounded-3xl border border-white/10 bg-slate-900/70 p-6"
          >
            <p className="text-xs uppercase tracking-[0.3em] text-slate-400">{playbook.version}</p>
            <p className="mt-3 text-sm font-semibold text-white">{playbook.name}</p>
            <p className="mt-2 text-xs text-slate-400">Owner: {playbook.owner}</p>
            <p className="mt-1 text-xs text-slate-400">Langkah: {playbook.steps}</p>
            <div className="mt-3 h-2 rounded-full bg-slate-800">
              <div
                className="h-2 rounded-full bg-sky-500"
                style={{ width: `${playbook.completion}%` }}
              />
            </div>
            <p className="mt-1 text-xs text-slate-400">Kesiapan: {playbook.completion}%</p>
            <p className="mt-2 text-xs text-slate-400">Review terakhir: {playbook.lastReview}</p>
          </div>
        ))}
      </section>
      <section className="mt-10 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="rounded-3xl border border-white/10 bg-slate-900/70 p-6">
          <h2 className="text-xl font-semibold text-white">AI Playbook Generator</h2>
          <p className="mt-2 text-sm text-slate-300">
            Gunakan AI untuk membuat, memutakhirkan, dan menterjemahkan playbook. Audit trail tersimpan otomatis.
          </p>
          <div className="mt-4 space-y-3 text-xs text-slate-200">
            {generatorPrompts.map((prompt) => (
              <div key={prompt} className="rounded-2xl border border-white/10 bg-slate-950/60 p-4">
                {prompt}
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-3xl border border-white/10 bg-slate-900/70 p-6">
          <h2 className="text-xl font-semibold text-white">Automasi Workflow</h2>
          <ul className="mt-4 space-y-3 text-sm text-slate-200">
            {automationFlow.map((item) => (
              <li key={item} className="flex items-start gap-3">
                <span className="mt-2 h-2.5 w-2.5 rounded-full bg-emerald-400" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
