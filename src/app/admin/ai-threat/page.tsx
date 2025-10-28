"use client";

import { useMemo, useState } from "react";
const realtimeMetrics = [
  { label: "MTTD Prioritas-1", value: "4m 05s", trend: "⬇ 21%" },
  { label: "MTTR Containment", value: "26m", trend: "⬇ 11%" },
  { label: "Serangan Terdeteksi 24h", value: "1.842", trend: "⬆ 14%" },
  { label: "Anomali OPA Diblock", value: "312", trend: "⬆ 6%" },
];

const anomalyFeed = [
  {
    time: "08:12:34",
    vector: "Credential Stuffing",
    sector: "RS Pendidikan Bandung",
    policy: "OPA-CL1",
    action: "Block",
  },
  {
    time: "08:05:18",
    vector: "Phishing",
    sector: "Kemenkes",
    policy: "OPA-NOTIFY",
    action: "Alert",
  },
  {
    time: "07:52:03",
    vector: "Ransomware",
    sector: "RSUD Makassar",
    policy: "OPA-ISOLATE",
    action: "Isolation",
  },
  {
    time: "07:35:41",
    vector: "Brute Force",
    sector: "Kementerian Energi",
    policy: "OPA-CL1",
    action: "Block",
  },
];

const telemetrySources = [
  "eBPF agent di cluster Kubernetes RS",
  "Firewall telemetry sektor energi",
  "Syslog CSIRT kementerian",
  "Sensor OT fasilitas vital",
];

const policyFindings = [
  {
    title: "Outbound ke IP asing",
    detail:
      "Permintaan data radiologi ke IP 203.14.xx.xx (Singapura) ditolak sesuai Pasal 5 UU PDP.",
    severity: "Critical",
  },
  {
    title: "Eksfiltrasi database pemesanan",
    detail:
      "Volume query tidak normal (x14 baseline) mengakses tabel reservasi ICU, diarahkan untuk review manual.",
    severity: "High",
  },
  {
    title: "Anomali protokol HL7",
    detail:
      "Pattern pesan HL7 tidak standar dari RS daerah memicu sandbox, diverifikasi aman dalam 12 menit.",
    severity: "Medium",
  },
];

const attackDemos = [
  {
    title: "Demo 1 — Ransomware Radiologi",
    synopsis:
      "Serangan enkripsi pada cluster PACS RS pendidikan dengan upaya eksfiltrasi gambar MRI.",
    aiSupport: [
      "Model streaming ML mendeteksi lonjakan write abnormal dan menurunkan MTTD ke 2m 11s.",
      "OPA menjalankan kebijakan OPA-ISOLATE untuk memutus subnet dan mengunci akses storage.",
      "AI Copilot menyiapkan briefing eksekutif dan rekomendasi pemulihan backup immutable.",
    ],
  },
  {
    title: "Demo 2 — Spear Phishing Kementerian",
    synopsis:
      "Upaya kompromi kredensial pejabat dengan email tiruan permintaan data kesehatan nasional.",
    aiSupport: [
      "Model NLP mendeteksi pola bahasa anomali dan menandai reputasi domain rendah.",
      "OPA memblokir request data lintas batas dan merekam alasan Pasal 5 UU PDP.",
      "AI Copilot menghasilkan template edukasi literasi digital untuk pegawai target.",
    ],
  },
  {
    title: "Demo 3 — Brute Force IoT RS",
    synopsis:
      "Percobaan brute force pada perangkat IoT monitoring pasien di RS rujukan wilayah timur.",
    aiSupport: [
      "eBPF telemetry menandai lonjakan koneksi ke port OT dan mengaktifkan throttling otomatis.",
      "AI Policy Engine menerapkan segmentasi dinamis dan logging ke sovereign data vault.",
      "Human-in-the-loop menyetujui rekomendasi AI untuk patch prioritas dan notifikasi vendor.",
    ],
  },
];

type SimulationStep = {
  time: string;
  detection: string;
  action: string;
  aiOutput: string;
};

type SimulationScenario = {
  id: string;
  summary: string;
  steps: SimulationStep[];
};

const simulationScenarios: SimulationScenario[] = [
  {
    id: "Ransomware Radiologi",
    summary: "Serangan enkripsi pada sistem PACS RS pendidikan yang memicu isolasi jaringan otomatis.",
    steps: [
      {
        time: "T+00:00",
        detection: "Lonjakan menulis file terenkripsi terdeteksi dari eBPF telemetry.",
        action: "AI menurunkan MTTD, OPA mengaktifkan kebijakan isolate-subnet.",
        aiOutput: "Saran: validasi backup immutable, siapkan briefing manajemen dalam 30 menit.",
      },
      {
        time: "T+07:30",
        detection: "C2 beacon dicegah dan signature diperbarui ke seluruh RS terkait.",
        action: "Portal mengirim alert lintas lembaga dan memulai playbook pemulihan.",
        aiOutput: "Copilot menyiapkan template komunikasi publik dan update KPI ke dashboard.",
      },
      {
        time: "T+18:45",
        detection: "Integrity check menyatakan pemulihan mencapai 85%.",
        action: "Human-in-the-loop memberikan konfirmasi akhir untuk membuka akses klinis.",
        aiOutput: "Rekomendasi: lakukan tabel-top review esok hari dan unggah lesson learned ke CMS.",
      },
    ],
  },
  {
    id: "Spear Phishing Kementerian",
    summary: "Email phishing bertarget terhadap pejabat kementerian untuk memperoleh data kesehatan nasional.",
    steps: [
      {
        time: "T+00:00",
        detection: "Model NLP mendeteksi pola bahasa high-risk dan domain baru yang belum terdaftar.",
        action: "AI policy menahan permintaan data keluar dan mewajibkan verifikasi MFA tambahan.",
        aiOutput: "Notifikasi: blokir sementara akun, kirim edukasi literasi digital ke penerima.",
      },
      {
        time: "T+05:10",
        detection: "Analisis reputasi domain mengonfirmasi sumber luar negeri.",
        action: "Portal menandai pelanggaran Pasal 5 UU PDP, mengirim laporan ke BSSN dan humas.",
        aiOutput: "Copilot menyusun draft tanggapan resmi dan daftar kontrol pencegahan lanjutan.",
      },
      {
        time: "T+14:00",
        detection: "Tidak ada aktivitas lateral setelah mitigasi; akun dipulihkan dengan rotasi kredensial.",
        action: "Human-in-the-loop menyetujui rilis imbauan internal dan update readiness index.",
        aiOutput: "Rekomendasi: jalankan simulasi phishing triwulan dan ukur dampak literasi digital.",
      },
    ],
  },
  {
    id: "Brute Force IoT RS",
    summary: "Percobaan brute force pada perangkat IoT monitoring pasien di RS rujukan wilayah timur.",
    steps: [
      {
        time: "T+00:00",
        detection: "eBPF telemetry mendeteksi lonjakan koneksi ke port OT dari IP anonim.",
        action: "OPA menerapkan segmentasi dinamis dan throttle koneksi dalam 90 detik.",
        aiOutput: "Saran: paksa rotasi kredensial perangkat dan jalankan pemeriksaan firmware.",
      },
      {
        time: "T+06:20",
        detection: "AI menganalisis pola login gagal dan mencocokkan dengan indikator intel nasional.",
        action: "Portal memicu notifikasi vendor perangkat dan mencatat log ke sovereign data vault.",
        aiOutput: "Copilot menyiapkan ticket SOAR untuk patching dan audit akses fisik.",
      },
      {
        time: "T+16:00",
        detection: "Semua perangkat kembali stabil; tidak ada bukti eksfiltrasi.",
        action: "Tim IR menyetujui rencana preventif, RLHF mencatat feedback untuk model.",
        aiOutput: "Rekomendasi: jadwalkan sesi tabletop khusus OT dan update SOP segmentasi.",
      },
    ],
  },
];

function SimulationPanel() {
  const [scenarioId, setScenarioId] = useState(simulationScenarios[0].id);
  const [stepIndex, setStepIndex] = useState(0);
  const scenario = useMemo(
    () => simulationScenarios.find((item) => item.id === scenarioId) ?? simulationScenarios[0],
    [scenarioId],
  );

  const step = scenario.steps[stepIndex];

  const handleNext = () => {
    setStepIndex((prev) => (prev + 1) % scenario.steps.length);
  };

  const handlePrev = () => {
    setStepIndex((prev) => (prev - 1 + scenario.steps.length) % scenario.steps.length);
  };

  const handleSelect = (id: string) => {
    setScenarioId(id);
    setStepIndex(0);
  };

  return (
    <aside className="rounded-3xl border border-sky-500/30 bg-slate-950/70 p-5">
      <p className="text-xs font-semibold uppercase tracking-[0.3em] text-sky-200">
        Simulasi Keterlibatan AI
      </p>
      <p className="mt-3 text-sm text-slate-300">
        Pilih skenario untuk menampilkan alur deteksi dan respon otomatis. Simulasi menunjukkan kolaborasi AI dan kebijakan tanpa elemen gamifikasi.
      </p>
      <div className="mt-4 flex flex-wrap gap-2 text-xs">
        {simulationScenarios.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => handleSelect(item.id)}
            className={`rounded-full px-3 py-1 font-semibold transition ${
              item.id === scenarioId ? "bg-sky-500 text-slate-950" : "border border-white/15 text-slate-200"
            }`}
          >
            {item.id}
          </button>
        ))}
      </div>
      <div className="mt-5 rounded-2xl border border-white/10 bg-slate-900/70 p-4">
        <p className="text-sm font-semibold text-white">Ringkasan</p>
        <p className="mt-2 text-xs text-slate-300">{scenario.summary}</p>
      </div>
      <div className="mt-4 space-y-3 rounded-2xl border border-white/10 bg-slate-900/70 p-4">
        <div className="flex items-center justify-between text-xs text-slate-400">
          <span>{step.time}</span>
          <span>
            Langkah {stepIndex + 1} / {scenario.steps.length}
          </span>
        </div>
        <div className="space-y-2 text-sm text-slate-200">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Deteksi</p>
            <p className="mt-1 text-sm text-slate-200">{step.detection}</p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Aksi Sistem</p>
            <p className="mt-1 text-sm text-slate-200">{step.action}</p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-sky-400">Output AI</p>
            <p className="mt-1 text-sm text-slate-200">{step.aiOutput}</p>
          </div>
        </div>
      </div>
      <div className="mt-5 flex items-center justify-between text-sm">
        <button
          type="button"
          onClick={handlePrev}
          className="rounded-full border border-white/15 px-4 py-2 text-slate-200 transition hover:border-sky-400"
        >
          Langkah Sebelumnya
        </button>
        <button
          type="button"
          onClick={handleNext}
          className="rounded-full bg-sky-500 px-4 py-2 font-semibold text-slate-950 transition hover:bg-sky-400"
        >
          Langkah Berikutnya
        </button>
      </div>
    </aside>
  );
}

export default function AdminAiThreat() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-10">
      <h1 className="text-3xl font-semibold text-white">AI Threat & Anomaly Detection</h1>
      <p className="mt-2 text-sm text-slate-300">
        Visualisasi ancaman nasional berbasis eBPF telemetry dan streaming machine learning dengan kebijakan OPA yang menegakkan deteksi real-time.
      </p>
      <section className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {realtimeMetrics.map((metric) => (
          <div
            key={metric.label}
            className="rounded-3xl border border-white/10 bg-slate-900/70 p-5"
          >
            <p className="text-xs uppercase tracking-[0.3em] text-slate-400">{metric.label}</p>
            <p className="mt-3 text-3xl font-semibold text-white">{metric.value}</p>
            <p className="mt-2 text-xs font-medium text-emerald-300">{metric.trend}</p>
          </div>
        ))}
      </section>
      <section className="mt-10 grid gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2 min-w-0">
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="rounded-3xl border border-white/10 bg-slate-900/70 p-6">
              <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div>
                  <h2 className="text-xl font-semibold text-white">Peta Panas Ancaman Nasional</h2>
                  <p className="mt-2 text-sm text-slate-300">
                    Layer interaktif menampilkan densitas serangan per provinsi dan sektor kritikal. Warna semakin terang menandakan eskalasi prioritas.
                  </p>
                </div>
                <span className="rounded-full bg-sky-500/20 px-3 py-1 text-xs font-semibold text-sky-200">
                  Streaming 5 detik
                </span>
              </div>
              <div className="mt-6 h-64 rounded-3xl bg-gradient-to-br from-red-500/40 via-orange-400/30 to-sky-500/30 p-6">
                <div className="grid h-full w-full grid-cols-4 grid-rows-3 gap-2 opacity-80">
                  {Array.from({ length: 12 }).map((_, index) => (
                    <div
                      key={index}
                      className="rounded-xl"
                      style={{
                        background:
                          index % 3 === 0
                            ? "rgba(248,113,113,0.55)"
                            : index % 3 === 1
                              ? "rgba(251,191,36,0.4)"
                              : "rgba(56,189,248,0.45)",
                      }}
                    />
                  ))}
                </div>
              </div>
              <p className="mt-4 text-xs text-slate-400">
                Data bersumber dari RS, kementerian, dan sektor energi/transport anonim. Layer dapat difilter berdasar MITRE ATT&CK dan CIF score.
              </p>
            </div>
            <div className="flex flex-col gap-6 min-w-0">
              <div className="rounded-3xl border border-white/10 bg-slate-900/70 p-6">
                <h2 className="text-xl font-semibold text-white">Feed Anomali OPA</h2>
                <div className="mt-4 overflow-hidden rounded-2xl border border-white/10">
                  <table className="min-w-full text-xs">
                    <thead className="bg-slate-950/80 text-left uppercase tracking-[0.2em] text-slate-400">
                      <tr>
                        <th className="px-4 py-3">Waktu</th>
                        <th className="px-4 py-3">Vektor</th>
                        <th className="px-4 py-3">Sektor</th>
                        <th className="px-4 py-3">Policy</th>
                        <th className="px-4 py-3">Aksi</th>
                      </tr>
                    </thead>
                    <tbody>
                      {anomalyFeed.map((row) => (
                        <tr key={row.time} className="border-t border-white/5 text-slate-200">
                          <td className="px-4 py-3 font-semibold text-sky-200">{row.time}</td>
                          <td className="px-4 py-3">{row.vector}</td>
                          <td className="px-4 py-3 text-xs text-slate-400">{row.sector}</td>
                          <td className="px-4 py-3">{row.policy}</td>
                          <td className="px-4 py-3">
                            <span className="rounded-full bg-slate-800/80 px-3 py-1 text-[10px] font-semibold text-slate-200">
                              {row.action}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
              <div className="rounded-3xl border border-white/10 bg-slate-900/70 p-6">
                <h2 className="text-xl font-semibold text-white">Sumber Telemetri</h2>
                <ul className="mt-4 space-y-3 text-sm text-slate-200">
                  {telemetrySources.map((source) => (
                    <li key={source} className="flex items-start gap-3">
                      <span className="mt-2 h-2.5 w-2.5 rounded-full bg-emerald-400" />
                      <span>{source}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
          <div className="rounded-3xl border border-white/10 bg-slate-900/70 p-6">
            <h2 className="text-xl font-semibold text-white">Temuan Kebijakan</h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {policyFindings.map((finding) => (
                <div key={finding.title} className="rounded-2xl border border-white/10 bg-slate-950/60 p-4">
                  <p className="text-xs uppercase tracking-[0.3em] text-slate-400">{finding.severity}</p>
                  <p className="mt-3 text-sm font-semibold text-white">{finding.title}</p>
                  <p className="mt-2 text-xs text-slate-300">{finding.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="lg:col-span-1 min-w-0">
          <SimulationPanel />
        </div>
      </section>
      <section className="mt-10 rounded-3xl border border-white/10 bg-slate-900/70 p-6">
        <h2 className="text-xl font-semibold text-white">Ringkasan Demo Serangan</h2>
        <p className="mt-2 text-sm text-slate-300">
          Gunakan kartu berikut sebagai naskah demonstrasi untuk menjelaskan kolaborasi AI, kebijakan, dan tim manusia dalam tiga skenario prioritas.
        </p>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {attackDemos.map((demo) => (
            <div key={demo.title} className="rounded-2xl border border-white/10 bg-slate-950/60 p-4">
              <p className="text-sm font-semibold text-white">{demo.title}</p>
              <p className="mt-2 text-xs text-slate-400">{demo.synopsis}</p>
              <ul className="mt-3 space-y-2 text-xs text-slate-200">
                {demo.aiSupport.map((support) => (
                  <li key={support} className="flex items-start gap-2">
                    <span className="mt-1 h-1.5 w-1.5 rounded-full bg-sky-400" />
                    <span>{support}</span>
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
