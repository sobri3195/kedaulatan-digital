const metrics = [
  {
    title: "MTTD Nasional",
    value: "4m 21s",
    trend: "⬇ 18%",
    detail: "Prioritas-1 (Critical)"
  },
  {
    title: "MTTR Containment",
    value: "27m",
    trend: "⬇ 9%",
    detail: "Rata-rata 30 hari"
  },
  {
    title: "RS Lulus Audit",
    value: "62%",
    trend: "⬆ 4%",
    detail: "Target 80% Q4"
  },
  {
    title: "Adopsi Federated Learning",
    value: "12 RS",
    trend: "⬆ 2",
    detail: "Aktif minggu ini"
  },
];

const heatmapHighlights = [
  "Kenaikan serangan phishing terarah pada 3 RS rujukan COVID-19 (Jawa Barat)",
  "Aktivitas lateral movement terdeteksi di sektor energi berpotensi berdampak pada suplai oksigen RS",
  "Anomali trafik protokol DICOM outbound dari 2 RS pendidikan (Sumatera) diblok otomatis",
];

const governance = [
  {
    title: "Early Warning",
    items: [
      "Threshold dinamis berdasarkan baseline telemetri nasional",
      "Alert prioritas langsung ke Command Center dan WhatsApp BSSN",
      "Integrasi sirene digital ke Kementerian terkait",
    ],
  },
  {
    title: "KPI & Compliance",
    items: [
      "Kepatuhan lokalisasi data (UU PDP) per instansi",
      "Progres audit RS & maturity score per provinsi",
      "Adopsi playbook standar dan rate close incident",
    ],
  },
  {
    title: "Koordinasi Lintas Lembaga",
    items: [
      "Kanban kolaborasi BSSN, Kemenkes, Kemenhan untuk insiden prioritas",
      "Timeline aksi terverifikasi & bukti terekam (WORM)",
      "Integrasi rapat daring + catatan otomatis ke CMS",
    ],
  },
];

export default function PortalDashboard() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-20">
      <section className="flex flex-col gap-6">
        <h1 className="text-3xl font-semibold text-white md:text-4xl">
          Dashboard Eksekutif Nasional
        </h1>
        <p className="max-w-3xl text-lg text-slate-300">
          Monitor ketahanan siber sektor kesehatan secara real-time. Data disajikan secara agregat anonim untuk melindungi privasi, dilengkapi KPI utama, heatmap ancaman, serta koordinasi lintas lembaga.
        </p>
      </section>
      <section className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {metrics.map((metric) => (
          <div
            key={metric.title}
            className="rounded-3xl border border-white/10 bg-slate-900/60 p-5"
          >
            <p className="text-sm text-slate-400">{metric.title}</p>
            <p className="mt-2 text-3xl font-semibold text-white">{metric.value}</p>
            <p className="mt-1 text-xs font-medium text-emerald-300">{metric.trend}</p>
            <p className="mt-4 text-xs text-slate-400">{metric.detail}</p>
          </div>
        ))}
      </section>
      <section className="mt-16 grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="rounded-3xl border border-white/10 bg-slate-900/60 p-6">
          <h2 className="text-2xl font-semibold text-white">Threat & Incident Heatmap</h2>
          <p className="mt-3 text-sm text-slate-300">
            Heatmap menyajikan volume dan severity insiden per provinsi/sektor. Layer data dapat difilter berdasarkan kategori serangan, taksonomi MITRE ATT&CK, atau level kesiapan RS.
          </p>
          <div className="mt-6 space-y-3 text-sm text-slate-200">
            {heatmapHighlights.map((item) => (
              <div key={item} className="flex items-start gap-3">
                <span className="mt-2 h-2.5 w-2.5 rounded-full bg-red-400" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-3xl border border-white/10 bg-slate-900/60 p-6">
          <h2 className="text-2xl font-semibold text-white">Timeline Insiden Prioritas</h2>
          <p className="mt-3 text-sm text-slate-300">
            Setiap insiden prioritas memiliki timeline otomatis: deteksi, containment, pemulihan, dan komunikasi publik. Aksi lintas lembaga terekam dan dapat diekspor sebagai laporan resmi.
          </p>
          <ul className="mt-6 space-y-4 text-sm text-slate-200">
            <li>
              <strong className="text-sky-300">06:42</strong> • Alert ransomware pada RS pendidikan — containment otomatis via isolasi subnet.
            </li>
            <li>
              <strong className="text-sky-300">07:05</strong> • BSSN mengirim advisory ke 12 RS rujukan terkait signature baru.
            </li>
            <li>
              <strong className="text-sky-300">08:12</strong> • Status pemulihan 70%; persetujuan rilis media menunggu Kemenkes.
            </li>
          </ul>
        </div>
      </section>
      <section className="mt-16 grid gap-6 md:grid-cols-3">
        {governance.map((card) => (
          <div
            key={card.title}
            className="rounded-3xl border border-white/10 bg-slate-900/60 p-6"
          >
            <h3 className="text-lg font-semibold text-white">{card.title}</h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-200">
              {card.items.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-2 h-2 w-2 rounded-full bg-sky-400" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>
    </div>
  );
}
