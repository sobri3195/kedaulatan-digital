const simulatorScenarios = [
  {
    name: "Ransomware RS Rujukan",
    details:
      "Skenario tabletop multi-hari dengan inject eskalasi ke Kemenkes, tekanan media, dan koordinasi pemulihan layanan vital.",
    phases: ["Recon & Initial Access", "Lateral Movement", "Impact & Negotiation"],
  },
  {
    name: "Supply Chain Manipulation",
    details:
      "Pengujian adversarial terhadap update software perangkat medis dengan validasi signature dan rollback.",
    phases: ["Build Pipeline Compromise", "Detection", "Remediation"],
  },
  {
    name: "AI Model Drift Attack",
    details:
      "Red-team adversarial example pada model radiologi dengan modul mitigasi otomatis dan audit timeline.",
    phases: ["Data Poisoning", "Model Evaluation", "Hardening"],
  },
];

const responsePlaybooks = [
  {
    title: "Ransomware Containment",
    steps: [
      "Isolasi subnet terindikasi",
      "Aktifkan backup immutable",
      "Koordinasi komunikasi pasien & publik",
    ],
  },
  {
    title: "Data Exfiltration",
    steps: [
      "Trace log forensik",
      "Aktifkan takedown request",
      "Update regulator & pemangku kepentingan",
    ],
  },
  {
    title: "Model Integrity",
    steps: [
      "Rollback versi model",
      "Trigger re-training federated",
      "Publikasi model card revisi",
    ],
  },
];

const automation = [
  "Generator playbook otomatis berdasar jenis serangan & sektor terdampak",
  "Integrasi ke SOAR (ServiceNow, Jira, Wazuh) untuk assignment dan tracking",
  "After-action report otomatis lengkap dengan lesson learned & rekomendasi kebijakan",
];

export default function PortalRedTeamIR() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-20">
      <h1 className="text-3xl font-semibold text-white md:text-4xl">Red Team & Incident Response</h1>
      <p className="mt-4 max-w-3xl text-lg text-slate-300">
        Modul ini membantu tim keamanan menguji kesiapsiagaan, meningkatkan koordinasi, dan mempercepat pemulihan melalui simulasi realistis dan playbook otomatis.
      </p>
      <section className="mt-12 grid gap-6 md:grid-cols-3">
        {simulatorScenarios.map((scenario) => (
          <div
            key={scenario.name}
            className="rounded-3xl border border-white/10 bg-slate-900/60 p-6"
          >
            <h2 className="text-lg font-semibold text-white">{scenario.name}</h2>
            <p className="mt-3 text-sm text-slate-300">{scenario.details}</p>
            <div className="mt-4 flex flex-wrap gap-2 text-xs text-slate-200">
              {scenario.phases.map((phase) => (
                <span key={phase} className="rounded-full bg-slate-800/60 px-3 py-1">
                  {phase}
                </span>
              ))}
            </div>
          </div>
        ))}
      </section>
      <section className="mt-16 grid gap-6 md:grid-cols-3">
        {responsePlaybooks.map((playbook) => (
          <div
            key={playbook.title}
            className="rounded-3xl border border-white/10 bg-slate-900/60 p-6"
          >
            <h3 className="text-lg font-semibold text-white">{playbook.title}</h3>
            <ol className="mt-4 space-y-3 text-sm text-slate-200">
              {playbook.steps.map((step, idx) => (
                <li key={step} className="flex items-start gap-3">
                  <span className="mt-1 text-xs font-semibold text-emerald-300">{idx + 1}.</span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </div>
        ))}
      </section>
      <section className="mt-16 rounded-3xl border border-white/10 bg-slate-900/60 p-6">
        <h2 className="text-2xl font-semibold text-white">Automasi & Pelaporan</h2>
        <ul className="mt-4 space-y-3 text-sm text-slate-200">
          {automation.map((item) => (
            <li key={item} className="flex items-start gap-3">
              <span className="mt-2 h-2.5 w-2.5 rounded-full bg-orange-400" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
