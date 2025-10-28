const datasets = [
  {
    name: "Sepsis Alert Synthetic",
    description:
      "Dataset sintetis berdasar federated learning 10 RS dengan DP ε=1.2, mencakup vital sign & lab marker.",
    access: "Memerlukan Data Use Agreement + persetujuan Komite Etik Nasional",
  },
  {
    name: "Threat Telemetry Aggregated",
    description:
      "Anonymized telemetry event untuk deteksi anomali OT/IT kesehatan, mencakup MITRE ATT&CK mapping.",
    access: "Akses sandbox setelah verifikasi organisasi dan rencana penelitian",
  },
  {
    name: "Incident Response Playbook Benchmark",
    description:
      "Dataset hasil after-action report terstruktur untuk melatih model rekomendasi playbook IR.",
    access: "Publik (CC-BY) tanpa data sensitif",
  },
];

const sandboxFeatures = [
  {
    title: "Notebook Hosted",
    detail: "JupyterLab terisolasi dengan GPU opsional, integrasi ke MinIO & MLflow, serta secrets manajemen via Vault.",
  },
  {
    title: "Challenge Board",
    detail: "Kompetisi federated learning (mis. deteksi sepsis, prediksi beban ICU) dengan leaderboard real-time.",
  },
  {
    title: "API Sandbox",
    detail: "Endpoint REST/GraphQL read-only untuk query dataset anonim, rate limit adaptif, dan logging berbasis DUA.",
  },
  {
    title: "Model Registry",
    detail: "Versioning, bias audit, robustness test, dan otomatisasi model card untuk setiap submission.",
  },
];

const governance = [
  "Review komite etik & legal sebelum dataset tersedia di sandbox",
  "Pemantauan akses real-time dengan alert jika pola di luar perimeter",
  "Seluruh notebook di-scan terhadap exfiltration pattern secara otomatis",
];

export default function PortalRisetInovasi() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-20">
      <h1 className="text-3xl font-semibold text-white md:text-4xl">
        Riset & Inovasi
      </h1>
      <p className="mt-4 max-w-3xl text-lg text-slate-300">
        Akselerasi penelitian kedaulatan digital melalui sandbox data sintetis, kompetisi federated learning, dan infrastruktur notebook aman tanpa menyalahi privasi pasien.
      </p>
      <section className="mt-12 grid gap-6 md:grid-cols-3">
        {datasets.map((dataset) => (
          <div
            key={dataset.name}
            className="rounded-3xl border border-white/10 bg-slate-900/60 p-6"
          >
            <h2 className="text-lg font-semibold text-white">{dataset.name}</h2>
            <p className="mt-3 text-sm text-slate-300">{dataset.description}</p>
            <p className="mt-4 text-xs text-slate-400">{dataset.access}</p>
          </div>
        ))}
      </section>
      <section className="mt-16 grid gap-6 md:grid-cols-2">
        {sandboxFeatures.map((feature) => (
          <div
            key={feature.title}
            className="rounded-3xl border border-white/10 bg-slate-900/60 p-6"
          >
            <h3 className="text-lg font-semibold text-white">{feature.title}</h3>
            <p className="mt-3 text-sm text-slate-300">{feature.detail}</p>
          </div>
        ))}
      </section>
      <section className="mt-16 rounded-3xl border border-white/10 bg-slate-900/60 p-6">
        <h2 className="text-2xl font-semibold text-white">Tata Kelola Sandbox</h2>
        <ul className="mt-4 space-y-3 text-sm text-slate-200">
          {governance.map((item) => (
            <li key={item} className="flex items-start gap-3">
              <span className="mt-2 h-2.5 w-2.5 rounded-full bg-violet-400" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
