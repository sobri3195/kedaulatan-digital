const flows = [
  {
    title: "Pelaporan Insiden One-Stop",
    description:
      "Form adaptif dengan dukungan STIX/TAXII, auto-classify severity, dan integrasi playbook MITRE/NIST untuk respon cepat.",
    steps: [
      "Deteksi otomatis dari sensor EDR/eBPF/syslog atau input manual",
      "Normalisasi data ke format STIX 2.1 dan push ke TAXII collection nasional",
      "Trigger playbook (isolate, notify, restore) dengan assignment per peran",
    ],
  },
  {
    title: "Federated Learning Workspace",
    description:
      "Orkestrasi round training antar RS dengan secure aggregation, pemantauan metrik, dan pengaturan epsilon DP per dataset.",
    steps: [
      "Konfigurasi klien RS & jadwal round",
      "Monitoring loss/accuracy, fairness, dan drift",
      "Publikasi model ke registry beserta model card",
    ],
  },
  {
    title: "Compliance Center",
    description:
      "Wizard DPIA, data map, dan review akses membantu RS memenuhi kewajiban regulasi dengan bukti siap audit.",
    steps: [
      "Inventaris aset & kategori data",
      "Evaluasi risiko + rekomendasi kontrol",
      "Generate laporan DPIA dan jadwal review akses",
    ],
  },
];

const telemetry = [
  {
    name: "Endpoint Sensor",
    detail: "Agent EDR/eBPF mengirim telemetri hash, proses, dan network metadata (tanpa PHI).",
  },
  {
    name: "SIEM Feed",
    detail: "Korelasi log syslog, firewall, IDS ke elastic stack nasional dengan playbook auto-triase.",
  },
  {
    name: "Clinical Ops",
    detail: "Integrasi FHIR/HL7 read-only untuk indikator operasional seperti downtime klinis dan keterlambatan layanan.",
  },
  {
    name: "Evidence Vault",
    detail: "Arsip bukti forensik terenkripsi, disegel oleh hash chain dan storage WORM.",
  },
];

export default function PortalRsKesehatan() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-20">
      <h1 className="text-3xl font-semibold text-white md:text-4xl">
        RS & Instansi Kesehatan
      </h1>
      <p className="mt-4 max-w-3xl text-lg text-slate-300">
        Portal menghadirkan workflow terpadu untuk tim keamanan dan operasional RS: mulai dari deteksi insiden, kolaborasi federated learning, hingga pemenuhan kepatuhan regulasi.
      </p>
      <section className="mt-12 grid gap-6 md:grid-cols-3">
        {flows.map((flow) => (
          <div
            key={flow.title}
            className="rounded-3xl border border-white/10 bg-slate-900/60 p-6"
          >
            <h2 className="text-lg font-semibold text-white">{flow.title}</h2>
            <p className="mt-3 text-sm text-slate-300">{flow.description}</p>
            <ol className="mt-4 space-y-3 text-sm text-slate-200">
              {flow.steps.map((step, idx) => (
                <li key={step} className="flex items-start gap-3">
                  <span className="mt-1 text-xs font-semibold text-sky-300">{idx + 1}.</span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </div>
        ))}
      </section>
      <section className="mt-16 grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="rounded-3xl border border-white/10 bg-slate-900/60 p-6">
          <h2 className="text-2xl font-semibold text-white">Integrasi Telemetri Aman</h2>
          <p className="mt-3 text-sm text-slate-300">
            Portal hanya memproses metadata dan sinyal keamanan non-PHI. Data pasien tetap berada di lingkungan RS, memastikan kepatuhan UU PDP.
          </p>
          <ul className="mt-6 space-y-4 text-sm text-slate-200">
            {telemetry.map((item) => (
              <li key={item.name} className="rounded-2xl border border-white/10 bg-slate-950/60 p-4">
                <p className="text-sm font-semibold text-white">{item.name}</p>
                <p className="mt-2 text-xs text-slate-300">{item.detail}</p>
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-3xl border border-white/10 bg-slate-900/60 p-6">
          <h2 className="text-2xl font-semibold text-white">Synthetic Data Studio</h2>
          <p className="mt-3 text-sm text-slate-300">
            RS dapat membuat dataset sintetis dengan differential privacy untuk pengujian model dan kolaborasi dengan peneliti tanpa mengekspos PHI.
          </p>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <div className="rounded-2xl border border-white/10 bg-slate-950/60 p-4">
              <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Mode</p>
              <p className="mt-2 text-lg font-semibold text-white">DP GAN</p>
              <p className="mt-2 text-xs text-slate-300">ε dapat diatur per proyek, kualitas divalidasi terhadap data asli.</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-slate-950/60 p-4">
              <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Validasi</p>
              <p className="mt-2 text-lg font-semibold text-white">Utility Score 0.87</p>
              <p className="mt-2 text-xs text-slate-300">Bias dan fairness diuji otomatis sebelum dataset dirilis.</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-slate-950/60 p-4">
              <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Distribusi</p>
              <p className="mt-2 text-lg font-semibold text-white">Secure Link</p>
              <p className="mt-2 text-xs text-slate-300">Link expiring dengan otorisasi berbasis peran dan logging WORM.</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-slate-950/60 p-4">
              <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Audit</p>
              <p className="mt-2 text-lg font-semibold text-white">Trail Lengkap</p>
              <p className="mt-2 text-xs text-slate-300">Setiap akses dataset direkam dan dapat di-review auditor eksternal.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
