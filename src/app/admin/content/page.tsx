const contentQueue = [
  {
    title: "Panduan Lokalisasi Data untuk RS",
    type: "Artikel Kebijakan",
    status: "Review Legal",
    owner: "Sekretariat",
    eta: "2 hari",
  },
  {
    title: "Studi Kasus Federated Learning",
    type: "Insight",
    status: "Draft",
    owner: "Tim Riset",
    eta: "5 hari",
  },
  {
    title: "Press Release Incident INC-8721",
    type: "Media",
    status: "Siap Publikasi",
    owner: "Humas",
    eta: "Hari ini",
  },
];

const aiAssists = [
  "Ringkas studi kasus baru untuk halaman Insight",
  "Generate FAQ otomatis berdasarkan insiden terakhir",
  "Ciptakan outline infografik pilar kedaulatan digital",
];

const seoMetrics = [
  {
    label: "Artikel terbit bulan ini",
    value: 12,
    delta: "+4",
  },
  {
    label: "CTR rata-rata",
    value: "6.2%",
    delta: "+1.1%",
  },
  {
    label: "Keyword top 10",
    value: 18,
    delta: "+5",
  },
];

export default function AdminContent() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-10">
      <h1 className="text-3xl font-semibold text-white">Content & Insight</h1>
      <p className="mt-2 text-sm text-slate-300">
        Kelola pipeline konten publik, insight strategis, dan optimasi SEO dengan dukungan AI writer.
      </p>
      <section className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {seoMetrics.map((metric) => (
          <div
            key={metric.label}
            className="rounded-3xl border border-white/10 bg-slate-900/70 p-5"
          >
            <p className="text-xs uppercase tracking-[0.3em] text-slate-400">{metric.label}</p>
            <p className="mt-3 text-3xl font-semibold text-white">{metric.value}</p>
            <p className="mt-2 text-xs font-medium text-emerald-300">{metric.delta} vs bulan lalu</p>
          </div>
        ))}
      </section>
      <section className="mt-10 rounded-3xl border border-white/10 bg-slate-900/70 p-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="text-xl font-semibold text-white">Pipeline Konten</h2>
            <p className="mt-1 text-xs text-slate-400">Headless CMS dengan workflow draft→review→publish</p>
          </div>
          <div className="flex flex-wrap gap-2 text-xs">
            <span className="rounded-full bg-sky-500/20 px-3 py-1 text-sky-200">SEO Schema OK</span>
            <span className="rounded-full border border-white/10 px-3 py-1 text-slate-300">Generate Ringkasan AI</span>
          </div>
        </div>
        <div className="mt-4 overflow-hidden rounded-2xl border border-white/10">
          <table className="min-w-full text-sm">
            <thead className="bg-slate-950/80 text-left text-xs uppercase tracking-[0.2em] text-slate-400">
              <tr>
                <th className="px-4 py-3">Judul</th>
                <th className="px-4 py-3">Tipe</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Owner</th>
                <th className="px-4 py-3">ETA</th>
              </tr>
            </thead>
            <tbody>
              {contentQueue.map((item) => (
                <tr key={item.title} className="border-t border-white/5 text-slate-200">
                  <td className="px-4 py-3 font-semibold text-white">{item.title}</td>
                  <td className="px-4 py-3 text-xs text-slate-400">{item.type}</td>
                  <td className="px-4 py-3">
                    <span className="rounded-full bg-slate-800/80 px-3 py-1 text-xs font-semibold text-slate-200">
                      {item.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-xs text-slate-400">{item.owner}</td>
                  <td className="px-4 py-3">{item.eta}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
      <section className="mt-10 rounded-3xl border border-white/10 bg-slate-900/70 p-6">
        <h2 className="text-xl font-semibold text-white">AI Content Writer</h2>
        <p className="mt-2 text-sm text-slate-300">
          AI menghasilkan draft artikel, FAQ, dan outline infografik berdasarkan sumber tepercaya dan dataset portal.
        </p>
        <div className="mt-4 space-y-3 text-xs text-slate-200">
          {aiAssists.map((assist) => (
            <div key={assist} className="rounded-2xl border border-white/10 bg-slate-950/60 p-4">
              {assist}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
