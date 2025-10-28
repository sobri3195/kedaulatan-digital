import Link from "next/link";

const personas = [
  {
    title: "Publik & Media",
    description:
      "Memahami konsep kedaulatan digital, memantau metrik serangan, dan mengakses materi komunikasi resmi.",
    outcomes: ["Hero metrik real-time", "Artikel insight", "Press kit"],
  },
  {
    title: "Pemerintah & Regulator",
    description:
      "Koordinasi kebijakan, pemantauan KPI nasional, dan respons cepat lintas lembaga.",
    outcomes: ["Dashboard eksekutif", "Early warning", "Policy library"],
  },
  {
    title: "RS & Laboratorium",
    description:
      "Pelaporan insiden, orkestrasi playbook, federated learning, dan kepatuhan DPIA.",
    outcomes: ["Lapor insiden STIX/TAXII", "FL workspace", "Compliance center"],
  },
  {
    title: "Industri/Startup/Univ",
    description:
      "Eksperimen sandbox data sintetis, benchmark model, dan challenge federated learning.",
    outcomes: ["Sandbox API", "Notebook hosted", "Challenge board"],
  },
  {
    title: "Investor & Donor",
    description:
      "Transparansi progres, roadmap digital, dan dampak nyata program nasional.",
    outcomes: ["Laporan KPI", "Peta proyek", "Roadmap 12 bulan"],
  },
];

const informationArchitecture = [
  {
    name: "Beranda",
    focus: "Hero metrik serangan real-time, ringkasan pilar program, CTA lapor dan portal.",
  },
  {
    name: "Kedaulatan Digital 101",
    focus: "Definisi, pilar Data–Infrastruktur–SDM–AI, infografik interaktif dan video singkat.",
  },
  {
    name: "Program & Roadmap",
    focus: "Blueprint 12 bulan, KPI nasional, peta proyek per instansi dengan filter sektor.",
  },
  {
    name: "Pusat Kebijakan",
    focus: "UU/PP/Permen, standar teknis, template DPIA, model card AI, pencarian semantik.",
  },
  {
    name: "Artikel & Insight",
    focus: "Analisis, studi kasus RS, SEO schema.org (FAQ/Article), newsletter.",
  },
  {
    name: "Event & Pelatihan",
    focus: "Kalender webinar, sertifikasi literasi digital/IR, integrasi streaming dan RSVP.",
  },
  {
    name: "Pusat Media",
    focus: "Siaran pers, press kit, logo, kontak humas, permintaan wawancara.",
  },
  {
    name: "FAQ + Chatbot",
    focus: "Asisten AI untuk regulasi dan prosedur tanpa akses PHI, fallback human escalation.",
  },
  {
    name: "Riset & Referensi",
    focus: "Ringkasan publikasi tentang ransomware kesehatan, FL, DP, tautan dataset.",
  },
];

const portalFeatures = [
  {
    segment: "Dashboard Eksekutif",
    description:
      "Heatmap insiden nasional anonim, KPI MTTD/MTTR, kepatuhan lokalisasi data, dan early warning sektor kritikal.",
    capabilities: [
      "Notifikasi prioritas multi-channel",
      "Integrasi intelijen ancaman",
      "Status audit RS terkini",
    ],
  },
  {
    segment: "RS & Instansi Kesehatan",
    description:
      "Pelaporan insiden terpadu, orkestrasi playbook otomatis, dan ruang kerja federated learning dengan differential privacy.",
    capabilities: [
      "Sinkronisasi sensor EDR/eBPF",
      "Synthetic data studio",
      "Compliance center dengan DPIA wizard",
    ],
  },
  {
    segment: "Peneliti/Startup/Universitas",
    description:
      "Sandbox riset aman dengan data agregat anonim, notebook terkelola, dan challenge board federated learning.",
    capabilities: [
      "Katalog dataset sintetis",
      "Notebook Jupyter terisolasi",
      "Leaderboard kompetisi FL",
    ],
  },
  {
    segment: "Red Team & Incident Response",
    description:
      "Simulasi tabletop ransomware, pengujian adversarial untuk model radiologi, dan generator playbook pemulihan otomatis.",
    capabilities: [
      "Scenario builder dinamis",
      "Adversarial testing suite",
      "After-action report otomatis",
    ],
  },
];

const integrations = [
  "SSO SAML/OIDC dengan MFA/FIDO2 dan provision role otomatis",
  "STIX/TAXII untuk berbagi intelijen ancaman dengan CSIRT/BSSN",
  "FHIR/HL7 read-only untuk metrik operasional non-PHI",
  "Webhook ServiceNow, Jira, SIEM, dan SOAR",
  "Manajemen kunci via HSM/KMS, audit log WORM",
];

const security = [
  "Residensi data di sovereign cloud/on-prem Indonesia dengan backup immutable 3-2-1",
  "Enkripsi TLS 1.3 dan AES-256-GCM dengan envelope encryption KMS",
  "Zero Trust dengan OPA policy engine, just-in-time access, dan continuous risk scoring",
  "Privacy tech: Federated Learning, Differential Privacy, dan FHE terbatas",
  "Supply-chain security: SBOM, signed build (Sigstore), verifikasi dependensi berkelanjutan",
  "Log forensik tamper-evident berbasis hash chain dengan retensi sesuai regulasi",
];

const experience = [
  "Multibahasa (ID/EN) dengan switcher instan",
  "WCAG 2.2 AA, dukungan keyboard dan contrast-aware",
  "PWA offline untuk SOP respons insiden",
  "Form cerdas dengan auto-classify insiden dan saran prioritas",
  "Notifikasi email, SMS, WhatsApp Business, dan in-app alerts",
  "Target performa LCP < 2.5s, TTFB < 0.8s dengan edge caching",
];

const analytics = [
  "Observability OTel + Grafana untuk uptime, error budget, dan trace",
  "MTTD prioritas-1 < 5 menit",
  "MTTR containment awal < 30 menit",
  "Adopsi Federated Learning ≥ 10 RS aktif",
  "80% kueri sensitif memanfaatkan Differential Privacy",
  "Incident closure rate dan SLA playbook terpantau real-time",
  "Readiness score per RS dengan benchmarking regional",
];

const cms = [
  "Headless CMS (Strapi/Sanity) dengan workflow draft–review–publish",
  "Konten terstruktur: kebijakan, SOP, studi kasus, model card, event",
  "SEO teknis: sitemap otomatis, schema Article/FAQ/Event, canonical",
  "Asset template kebijakan sebagai linkable resources",
  "Integrasi chatbot konten terpilih melalui API CMS",
];

const tech = [
  { layer: "Frontend", stack: "Next.js, React, Tailwind, shadcn/ui, i18n" },
  { layer: "Backend/API", stack: "NestJS atau Go microservices, REST/GraphQL, gRPC internal" },
  { layer: "Data & ML", stack: "PostgreSQL, MinIO (S3), Kafka, MLflow, Flower/FedML" },
  { layer: "Keamanan", stack: "Keycloak, OPA, HashiCorp Vault, Wazuh/Elastic SIEM" },
  { layer: "Infrastruktur", stack: "Kubernetes sovereign cloud/on-prem, ArgoCD, Istio mTLS" },
];

const roadmap = [
  {
    phase: "MVP",
    timeframe: "0 – 3 bulan",
    scope:
      "Beranda, Kedaulatan 101, Policy Library, Artikel, Event, Form Lapor Insiden, dashboard eksekutif dasar, SSO + MFA",
    dependencies: "Integrasi feed serangan, setup CMS & IdP",
  },
  {
    phase: "Phase 2",
    timeframe: "4 – 8 bulan",
    scope:
      "FL Workspace, Synthetic Data Studio, Compliance Center, API publik, Sandbox riset",
    dependencies: "Infrastruktur FL, tata kelola data, perjanjian DUA",
  },
  {
    phase: "Phase 3",
    timeframe: "9 – 12 bulan",
    scope:
      "Adversarial Testing, Tabletop Simulator, integrasi TAXII penuh, model registry & audit lanjutan",
    dependencies: "Kemitraan Red Team, orkestrasi SOAR, sertifikasi compliance",
  },
];

const governance = [
  "DPIA wajib untuk setiap fitur baru dengan consent log terpusat",
  "Data Processing Agreement lintas lembaga dan RACI formal",
  "Bug bounty dan Vulnerability Disclosure Program dengan SLA triase",
  "Redaction otomatis dan policy tagging (secret/public) untuk konten sensitif",
  "Pelatihan keamanan berkala dan audit kepatuhan tahunan",
];

const references = [
  {
    title: "Tren Ransomware Kesehatan ASEAN 2024",
    source: "PubMed/PMC",
    focus:
      "Analisis pola serangan terhadap RS, rekomendasi segmentasi jaringan, dan pembelajaran dari insiden regional.",
  },
  {
    title: "Federated Learning untuk Deteksi Sepsis",
    source: "Nature Digital Medicine",
    focus:
      "Kinerja FL multi-rumah sakit dengan proteksi DP, relevan untuk penggunaan FL Workspace.",
  },
  {
    title: "Differential Privacy dalam Data Kesehatan",
    source: "IEEE Security & Privacy",
    focus:
      "Panduan praktis pemilihan epsilon dan dampak terhadap utilitas data untuk Synthetic Data Studio.",
  },
  {
    title: "Adversarial Testing pada AI Radiologi",
    source: "arXiv",
    focus:
      "Teknik adversarial example dan mitigasi yang diadopsi dalam modul Red Team.",
  },
];

function SectionTitle({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="max-w-4xl">
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-sky-400">
        {eyebrow}
      </p>
      <h2 className="mt-4 text-3xl font-semibold text-slate-50 md:text-4xl">
        {title}
      </h2>
      {description ? (
        <p className="mt-3 text-lg text-slate-300">{description}</p>
      ) : null}
    </div>
  );
}

export default function Home() {
  return (
    <div className="relative isolate overflow-hidden">
      <section className="relative z-10 mx-auto flex max-w-6xl flex-col gap-10 px-6 pb-24 pt-20 md:pt-28">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
          <div>
            <p className="inline-flex items-center rounded-full bg-slate-800/80 px-4 py-1 text-xs font-medium text-sky-200 ring-1 ring-white/10">
              Blueprint Nasional • 2025 – 2026
            </p>
            <h1 className="mt-6 text-4xl font-semibold leading-tight text-white md:text-5xl">
              Platform terpadu untuk kedaulatan digital dan ketahanan siber sektor kesehatan Indonesia.
            </h1>
            <p className="mt-6 max-w-2xl text-lg text-slate-300">
              Situs publik memberikan transparansi dan edukasi, sementara portal aman mempercepat koordinasi pemerintah, rumah sakit, peneliti, dan mitra industri demi respons insiden yang gesit dan terlindungi privasi.
            </p>
            <div className="mt-8 flex flex-wrap gap-4 text-sm font-medium">
              <Link
                href="/kedaulatan-digital"
                className="rounded-full bg-sky-500 px-5 py-2 text-slate-950 transition hover:bg-sky-400"
              >
                Lihat Kedaulatan 101
              </Link>
              <Link
                href="/portal"
                className="rounded-full border border-white/15 px-5 py-2 text-slate-100 transition hover:border-sky-400 hover:text-white"
              >
                Eksplor Portal Aman
              </Link>
            </div>
          </div>
          <div className="grid gap-4 rounded-3xl border border-white/10 bg-slate-900/50 p-6 backdrop-blur">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-300">Serangan terdeteksi (24 jam)</p>
                <p className="mt-1 text-3xl font-semibold text-white">1.482</p>
              </div>
              <span className="rounded-full bg-red-500/20 px-3 py-1 text-xs font-semibold text-red-300">
                +14% vs kemarin
              </span>
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-300">MTTD Nasional</p>
                <p className="mt-1 text-3xl font-semibold text-white">4m 36s</p>
              </div>
              <span className="rounded-full bg-emerald-500/20 px-3 py-1 text-xs font-semibold text-emerald-200">
                Target tercapai
              </span>
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-300">RS aktif Federated Learning</p>
                <p className="mt-1 text-3xl font-semibold text-white">12</p>
              </div>
              <span className="rounded-full bg-sky-500/20 px-3 py-1 text-xs font-semibold text-sky-200">
                +2 minggu ini
              </span>
            </div>
          </div>
        </div>
      </section>
      <section id="persona" className="relative z-10 mx-auto max-w-6xl px-6 pb-20">
        <SectionTitle
          eyebrow="Persona"
          title="Sasaran utama dan nilai yang diberikan"
          description="Blueprint memastikan setiap pemangku kepentingan mendapatkan alur kerja, metrik, dan konten yang relevan."
        />
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {personas.map((persona) => (
            <div
              key={persona.title}
              className="group flex flex-col gap-4 rounded-3xl border border-white/10 bg-slate-900/50 p-6 transition hover:border-sky-400/40 hover:bg-slate-900/70"
            >
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-semibold text-white">{persona.title}</h3>
                <span className="text-sm text-sky-200 opacity-0 transition group-hover:opacity-100">
                  Fokus
                </span>
              </div>
              <p className="text-sm leading-relaxed text-slate-300">
                {persona.description}
              </p>
              <ul className="flex flex-wrap gap-2 text-xs text-slate-200">
                {persona.outcomes.map((outcome) => (
                  <li
                    key={outcome}
                    className="rounded-full bg-slate-800/60 px-3 py-1"
                  >
                    {outcome}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
      <section id="public" className="relative z-10 mx-auto max-w-6xl px-6 pb-20">
        <SectionTitle
          eyebrow="Public Site"
          title="Arsitektur informasi untuk situs publik"
          description="Halaman inti menyajikan edukasi, transparansi capaian, serta engagement dengan media dan masyarakat."
        />
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {informationArchitecture.map((entry) => (
            <div
              key={entry.name}
              className="rounded-3xl border border-white/10 bg-slate-900/50 p-6 backdrop-blur transition hover:border-sky-400/40 hover:bg-slate-900/70"
            >
              <h3 className="text-lg font-semibold text-white">{entry.name}</h3>
              <p className="mt-3 text-sm text-slate-300">{entry.focus}</p>
            </div>
          ))}
        </div>
      </section>
      <section id="portal" className="relative z-10 mx-auto max-w-6xl px-6 pb-20">
        <SectionTitle
          eyebrow="Secure Portal"
          title="Layanan portal aman berbasis peran"
          description="Pengalaman khusus memastikan data sensitif terlindungi sekaligus mempercepat respons insiden dan kolaborasi riset."
        />
        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {portalFeatures.map((feature) => (
            <div
              key={feature.segment}
              className="flex h-full flex-col gap-4 rounded-3xl border border-white/10 bg-slate-900/50 p-6 transition hover:border-sky-400/40 hover:bg-slate-900/70"
            >
              <h3 className="text-xl font-semibold text-white">{feature.segment}</h3>
              <p className="text-sm text-slate-300">{feature.description}</p>
              <ul className="mt-2 space-y-2 text-sm text-slate-200">
                {feature.capabilities.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="mt-1 h-2 w-2 rounded-full bg-sky-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
      <section id="integrasi" className="relative z-10 mx-auto max-w-6xl px-6 pb-20">
        <div className="grid gap-10 md:grid-cols-2">
          <div>
            <SectionTitle
              eyebrow="Integrasi & API"
              title="Ekosistem terbuka dan terstandarisasi"
              description="Portal menjadi hub koordinasi terintegrasi dengan sistem pemerintah dan rumah sakit."
            />
            <ul className="mt-8 space-y-3 text-sm text-slate-200">
              {integrations.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-2 h-2.5 w-2.5 rounded-full bg-cyan-400" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-3xl border border-white/10 bg-slate-900/50 p-6">
            <SectionTitle
              eyebrow="Keamanan"
              title="Kedaulatan data dan proteksi by design"
            />
            <ul className="mt-6 space-y-3 text-sm text-slate-200">
              {security.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-2 h-2.5 w-2.5 rounded-full bg-emerald-400" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
      <section className="relative z-10 mx-auto max-w-6xl px-6 pb-20">
        <div className="grid gap-10 lg:grid-cols-2">
          <div className="rounded-3xl border border-white/10 bg-slate-900/50 p-6">
            <SectionTitle
              eyebrow="Pengalaman"
              title="User experience kelas dunia"
            />
            <ul className="mt-6 space-y-3 text-sm text-slate-200">
              {experience.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-2 h-2.5 w-2.5 rounded-full bg-violet-400" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-3xl border border-white/10 bg-slate-900/50 p-6">
            <SectionTitle
              eyebrow="Analytics & KPI"
              title="Dampak terukur dan transparan"
            />
            <ul className="mt-6 space-y-3 text-sm text-slate-200">
              {analytics.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-2 h-2.5 w-2.5 rounded-full bg-amber-400" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
      <section className="relative z-10 mx-auto max-w-6xl px-6 pb-20">
        <div className="grid gap-10 md:grid-cols-[1.1fr_0.9fr]">
          <div className="rounded-3xl border border-white/10 bg-slate-900/50 p-6">
            <SectionTitle eyebrow="CMS" title="Manajemen konten presisi" />
            <ul className="mt-6 space-y-3 text-sm text-slate-200">
              {cms.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-2 h-2.5 w-2.5 rounded-full bg-sky-300" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-3xl border border-white/10 bg-slate-900/50 p-6">
            <SectionTitle eyebrow="Teknologi" title="Tumpukan teknologi yang direkomendasikan" />
            <dl className="mt-6 space-y-4 text-sm text-slate-200">
              {tech.map((item) => (
                <div key={item.layer} className="flex flex-col gap-1">
                  <dt className="text-xs uppercase tracking-[0.2em] text-slate-400">
                    {item.layer}
                  </dt>
                  <dd className="text-sm text-white">{item.stack}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>
      <section id="roadmap" className="relative z-10 mx-auto max-w-6xl px-6 pb-20">
        <SectionTitle
          eyebrow="Roadmap"
          title="Jalur implementasi 12 bulan"
          description="Rencana bertahap untuk memastikan value dirilis cepat sambil menjaga keamanan dan tata kelola."
        />
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {roadmap.map((item) => (
            <div
              key={item.phase}
              className="flex h-full flex-col gap-4 rounded-3xl border border-white/10 bg-slate-900/50 p-6"
            >
              <div className="flex items-center justify-between gap-4">
                <span className="rounded-full bg-sky-500/20 px-3 py-1 text-xs font-semibold text-sky-200">
                  {item.timeframe}
                </span>
                <p className="text-sm font-semibold text-white">{item.phase}</p>
              </div>
              <p className="text-sm text-slate-300">{item.scope}</p>
              <p className="text-xs text-slate-400">
                Ketergantungan: <span className="text-slate-200">{item.dependencies}</span>
              </p>
            </div>
          ))}
        </div>
      </section>
      <section className="relative z-10 mx-auto max-w-6xl px-6 pb-20">
        <div className="grid gap-10 md:grid-cols-2">
          <div className="rounded-3xl border border-white/10 bg-slate-900/50 p-6">
            <SectionTitle eyebrow="Tata Kelola" title="Guardrail dan kepatuhan" />
            <ul className="mt-6 space-y-3 text-sm text-slate-200">
              {governance.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-2 h-2.5 w-2.5 rounded-full bg-rose-400" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-3xl border border-white/10 bg-slate-900/50 p-6">
            <SectionTitle
              eyebrow="Riset & Referensi"
              title="Fondasi ilmiah dan best practice"
            />
            <div className="mt-6 space-y-4">
              {references.map((reference) => (
                <div key={reference.title} className="rounded-2xl border border-white/10 bg-slate-950/60 p-4">
                  <h3 className="text-sm font-semibold text-white">
                    {reference.title}
                  </h3>
                  <p className="mt-1 text-xs uppercase tracking-[0.2em] text-slate-400">
                    {reference.source}
                  </p>
                  <p className="mt-2 text-sm text-slate-300">{reference.focus}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
