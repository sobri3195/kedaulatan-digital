const incidentFields = [
  {
    label: "Kategori Insiden",
    description: "Phishing, Ransomware, Data Leak, Service Disruption, Insider Threat",
  },
  {
    label: "Severity",
    description: "Critical, High, Medium, Low dengan panduan otomatis berdasarkan dampak klinis",
  },
  {
    label: "Sektor Terimbas",
    description: "RS, Lab, Farmasi, Supply Chain, Pemerintahan Daerah",
  },
  {
    label: "Timeline",
    description: "Waktu deteksi, containment, pemulihan, dan komunikasi",
  },
  {
    label: "Integrasi",
    description: "Lampiran STIX 2.1, indikator IoC, hash, serta log forensik relevan",
  },
];

const assurances = [
  "Data insiden disimpan terenkripsi dengan key yang dikelola KMS nasional",
  "Hanya metadata non-PHI yang diwajibkan pada form",
  "Review dan triase otomatis oleh BSSN sebelum distribusi lintas lembaga",
  "Audit trail immutable, mendukung bukti kepatuhan regulasi",
];

export default function PortalLaporInsiden() {
  return (
    <div className="mx-auto max-w-4xl px-6 py-20">
      <h1 className="text-3xl font-semibold text-white md:text-4xl">Lapor Insiden Siber</h1>
      <p className="mt-4 text-lg text-slate-300">
        Gunakan formulir ini untuk melaporkan insiden keamanan sektor kesehatan. Setelah dikirim, laporan akan dianalisis otomatis dan diteruskan ke otoritas terkait sesuai prioritas.
      </p>
      <section className="mt-10 space-y-4 rounded-3xl border border-white/10 bg-slate-900/60 p-6">
        {incidentFields.map((field) => (
          <div key={field.label} className="rounded-2xl border border-white/10 bg-slate-950/60 p-4">
            <p className="text-sm font-semibold text-white">{field.label}</p>
            <p className="mt-2 text-xs text-slate-300">{field.description}</p>
          </div>
        ))}
      </section>
      <section className="mt-12 rounded-3xl border border-white/10 bg-slate-900/60 p-6">
        <h2 className="text-2xl font-semibold text-white">Keamanan & Privasi</h2>
        <ul className="mt-4 space-y-3 text-sm text-slate-200">
          {assurances.map((item) => (
            <li key={item} className="flex items-start gap-3">
              <span className="mt-2 h-2.5 w-2.5 rounded-full bg-emerald-400" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </section>
      <section className="mt-12 rounded-3xl border border-white/10 bg-slate-900/60 p-6">
        <h2 className="text-2xl font-semibold text-white">Butuh Bantuan Darurat?</h2>
        <p className="mt-3 text-sm text-slate-300">
          Untuk insiden prioritas-1 yang berdampak pada layanan kritikal pasien, hubungi Command Center 24/7 di +62-21-1234-5678 atau kirim email ke ir@kedaulatan.digital dengan subjek “URGENT”.
        </p>
      </section>
    </div>
  );
}
