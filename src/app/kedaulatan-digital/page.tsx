const pillars = [
  {
    title: "Data",
    description:
      "Manajemen data nasional yang aman: lokalisasi, interoperabilitas, dan governance berbasis metadata.",
    focus: [
      "Residensi data di sovereign cloud",
      "Katalog nasional + lineage",
      "Privacy-by-design & differential privacy",
    ],
  },
  {
    title: "Infrastruktur",
    description:
      "Jaringan, pusat data, dan platform cloud yang resilien dengan proteksi multi-layer dan observability.",
    focus: [
      "Zero Trust network",
      "Kubernetes terverifikasi SBOM",
      "Backup immutable & drill berkala",
    ],
  },
  {
    title: "SDM",
    description:
      "Penguatan talenta keamanan dan data melalui sertifikasi, pelatihan, dan komunitas kolaborasi.",
    focus: [
      "Program literasi digital",
      "Sertifikasi Incident Response",
      "Career pathway cyber public health",
    ],
  },
  {
    title: "AI",
    description:
      "Penggunaan AI yang bertanggung jawab dalam pelayanan kesehatan dengan kontrol bias dan audit transparan.",
    focus: [
      "Model card & governance",
      "Federated learning + secure aggregation",
      "Adversarial robustness testing",
    ],
  },
];

const timeline = [
  {
    phase: "Awareness",
    description: "Kampanye edukasi, publikasi artikel, dan materi multimedia untuk masyarakat.",
  },
  {
    phase: "Adoption",
    description: "Implementasi modul portal untuk instansi prioritas, onboarding RS dan laboratorium.",
  },
  {
    phase: "Acceleration",
    description: "Skalakan federated learning, sandbox riset, dan challenge inovasi nasional.",
  },
  {
    phase: "Sustain",
    description: "Audit periodik, pembaruan regulasi, dan kolaborasi internasional terkurasi.",
  },
];

export default function KedaulatanDigital() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-20">
      <h1 className="text-3xl font-semibold text-white md:text-4xl">
        Kedaulatan Digital 101
      </h1>
      <p className="mt-4 max-w-3xl text-lg text-slate-300">
        Memahami fondasi kedaulatan digital Indonesia: definisi, pilar utama, dan pendekatan bertahap menuju ekosistem data dan keamanan yang tangguh.
      </p>
      <section className="mt-12 grid gap-6 md:grid-cols-2">
        {pillars.map((pillar) => (
          <div
            key={pillar.title}
            className="rounded-3xl border border-white/10 bg-slate-900/60 p-6"
          >
            <h2 className="text-xl font-semibold text-white">{pillar.title}</h2>
            <p className="mt-3 text-sm text-slate-300">{pillar.description}</p>
            <ul className="mt-4 space-y-2 text-sm text-slate-200">
              {pillar.focus.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-2 h-2.5 w-2.5 rounded-full bg-sky-400" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>
      <section className="mt-16 rounded-3xl border border-white/10 bg-slate-900/60 p-6">
        <h2 className="text-2xl font-semibold text-white">Road to Digital Sovereignty</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {timeline.map((item) => (
            <div key={item.phase} className="rounded-2xl border border-white/10 bg-slate-950/60 p-5">
              <p className="text-xs uppercase tracking-[0.3em] text-slate-400">{item.phase}</p>
              <p className="mt-3 text-sm text-slate-200">{item.description}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
