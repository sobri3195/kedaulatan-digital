const initiatives = [
  {
    name: "Command Center Nasional",
    description: "Integrasi data insiden, heatmap ancaman, dan koordinator lintas kementerian.",
    quarter: "Q1",
  },
  {
    name: "Federated Learning Pilot",
    description: "10 RS onboarding, deployment Flower/FedML, dan monitoring DP.",
    quarter: "Q2",
  },
  {
    name: "Synthetic Data Studio",
    description: "Rilis DP GAN, scoring utility, dan integrasi notebook.",
    quarter: "Q2",
  },
  {
    name: "Compliance Center",
    description: "Wizard DPIA, katalog aset, dan workflow review akses.",
    quarter: "Q3",
  },
  {
    name: "Red Team Simulator",
    description: "Scenario builder ransomware, adversarial testing, dan playbook generator.",
    quarter: "Q4",
  },
  {
    name: "TAXII Full Integration",
    description: "Sinkronisasi intel global, auto share IoC yang tervalidasi.",
    quarter: "Q4",
  },
];

const nationalKpi = [
  { indicator: "MTTD prioritas-1", target: "< 5 menit", baseline: "12 menit" },
  { indicator: "MTTR containment", target: "< 30 menit", baseline: "58 menit" },
  { indicator: "RS aktif FL", target: "≥ 10", baseline: "3" },
  { indicator: "Incident closure SLA", target: "> 90%", baseline: "71%" },
  { indicator: "Adopsi DP untuk kueri sensitif", target: "≥ 80%", baseline: "20%" },
];

const dependencies = [
  "MoU lintas kementerian dan BUMN untuk data sharing",
  "Pengadaan sovereign cloud & DC on-prem yang tersertifikasi",
  "Penetapan standar taksonomi insiden nasional",
  "SOP koordinasi publikasi media dan respon krisis",
];

export default function ProgramRoadmap() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-20">
      <h1 className="text-3xl font-semibold text-white md:text-4xl">Program & Roadmap</h1>
      <p className="mt-4 max-w-3xl text-lg text-slate-300">
        Cetak biru 12 bulan yang memadukan infrastruktur portal, orkestrasi insiden, dan kolaborasi inovasi untuk mewujudkan kedaulatan digital sektor kesehatan.
      </p>
      <section className="mt-12 grid gap-6 md:grid-cols-3">
        {initiatives.map((initiative) => (
          <div
            key={initiative.name}
            className="rounded-3xl border border-white/10 bg-slate-900/60 p-6"
          >
            <p className="text-xs uppercase tracking-[0.3em] text-slate-400">{initiative.quarter}</p>
            <h2 className="mt-3 text-lg font-semibold text-white">{initiative.name}</h2>
            <p className="mt-3 text-sm text-slate-300">{initiative.description}</p>
          </div>
        ))}
      </section>
      <section className="mt-16 rounded-3xl border border-white/10 bg-slate-900/60 p-6">
        <h2 className="text-2xl font-semibold text-white">KPI Nasional</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {nationalKpi.map((item) => (
            <div key={item.indicator} className="rounded-2xl border border-white/10 bg-slate-950/60 p-5">
              <p className="text-xs uppercase tracking-[0.3em] text-slate-400">{item.indicator}</p>
              <p className="mt-3 text-sm text-slate-200">Target: {item.target}</p>
              <p className="mt-1 text-xs text-slate-400">Baseline: {item.baseline}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="mt-16 rounded-3xl border border-white/10 bg-slate-900/60 p-6">
        <h2 className="text-2xl font-semibold text-white">Ketergantungan Strategis</h2>
        <ul className="mt-4 space-y-3 text-sm text-slate-200">
          {dependencies.map((item) => (
            <li key={item} className="flex items-start gap-3">
              <span className="mt-2 h-2.5 w-2.5 rounded-full bg-amber-400" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
