const regulations = [
  {
    title: "UU Perlindungan Data Pribadi",
    type: "Undang-Undang",
    summary: "Menetapkan kewajiban pengendali/pemroses data termasuk sektor kesehatan, kewajiban lokalisasi, dan sanksi.",
  },
  {
    title: "PP Manajemen Keamanan Informasi Kesehatan",
    type: "Peraturan Pemerintah",
    summary: "Kerangka standar keamanan, klasifikasi data kesehatan, dan koordinasi insiden wajib lapor.",
  },
  {
    title: "Permenkes Keamanan Sistem Informasi Rumah Sakit",
    type: "Permen",
    summary: "Persyaratan teknis pengelolaan akses, logging, dan pengujian berkala pada aplikasi RS.",
  },
];

const templates = [
  {
    name: "Template DPIA RS",
    detail: "Format asesmen dampak perlindungan data untuk inisiatif digital kesehatan.",
  },
  {
    name: "Policy Tagging Guide",
    detail: "Panduan klasifikasi konten (secret, internal, publik) beserta SOP redaksi otomatis.",
  },
  {
    name: "AI Model Card",
    detail: "Format standar memuat tujuan, dataset, metrik, bias, dan mitigasi.",
  },
];

const standards = [
  "ISO 27001, ISO 27701 untuk tata kelola keamanan dan privasi",
  "NIST Cybersecurity Framework sebagai baseline kontrol",
  "SNI Cloud Kesehatan untuk penyedia layanan lokal",
  "MITRE ATT&CK Mapping untuk pelaporan insiden",
];

export default function PusatKebijakan() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-20">
      <h1 className="text-3xl font-semibold text-white md:text-4xl">Pusat Kebijakan</h1>
      <p className="mt-4 max-w-3xl text-lg text-slate-300">
        Perpustakaan regulasi, standar teknis, dan template kepatuhan untuk mendukung implementasi kedaulatan digital sektor kesehatan.
      </p>
      <section className="mt-12 grid gap-6 md:grid-cols-3">
        {regulations.map((reg) => (
          <div
            key={reg.title}
            className="rounded-3xl border border-white/10 bg-slate-900/60 p-6"
          >
            <p className="text-xs uppercase tracking-[0.3em] text-slate-400">{reg.type}</p>
            <h2 className="mt-3 text-lg font-semibold text-white">{reg.title}</h2>
            <p className="mt-3 text-sm text-slate-300">{reg.summary}</p>
          </div>
        ))}
      </section>
      <section className="mt-16 grid gap-6 md:grid-cols-3">
        {templates.map((template) => (
          <div
            key={template.name}
            className="rounded-3xl border border-white/10 bg-slate-900/60 p-6"
          >
            <h3 className="text-lg font-semibold text-white">{template.name}</h3>
            <p className="mt-3 text-sm text-slate-300">{template.detail}</p>
          </div>
        ))}
      </section>
      <section className="mt-16 rounded-3xl border border-white/10 bg-slate-900/60 p-6">
        <h2 className="text-2xl font-semibold text-white">Standar Teknis</h2>
        <ul className="mt-4 space-y-3 text-sm text-slate-200">
          {standards.map((item) => (
            <li key={item} className="flex items-start gap-3">
              <span className="mt-2 h-2.5 w-2.5 rounded-full bg-sky-400" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
