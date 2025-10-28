const rounds = [
  {
    id: "Round #128",
    objective: "Deteksi sepsis",
    sites: 10,
    dp: "ε = 1.0",
    status: "Running",
    accuracy: "0.87",
  },
  {
    id: "Round #127",
    objective: "Prediksi beban ICU",
    sites: 8,
    dp: "ε = 0.8",
    status: "Completed",
    accuracy: "0.91",
  },
  {
    id: "Round #126",
    objective: "Anomali radiologi",
    sites: 6,
    dp: "ε = 1.2",
    status: "Paused",
    accuracy: "0.73",
  },
];

const performance = [
  {
    metric: "Loss",
    history: [0.58, 0.44, 0.39, 0.33],
  },
  {
    metric: "Accuracy",
    history: [0.71, 0.79, 0.84, 0.87],
  },
  {
    metric: "Bias Gap",
    history: [0.12, 0.09, 0.07, 0.05],
  },
];

const aiActions = [
  "Audit fairness round #128 dan rekomendasikan re-weighting",
  "Susun notulen otomatis untuk rapat FL mingguan",
  "Evaluasi dampak epsilon 1.0 terhadap utility score",
];

const checklist = [
  "Validasi dataset RS sebelum join round",
  "Pastikan secure aggregation aktif",
  "Model card otomatis diperbarui setelah round",
  "Publish ke registry dan informasikan DP value",
];

export default function AdminFederatedLearning() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-10">
      <h1 className="text-3xl font-semibold text-white">Federated Learning Control</h1>
      <p className="mt-2 text-sm text-slate-300">
        Pantau training terdistribusi, differential privacy, dan publikasi model card secara otomatis.
      </p>
      <section className="mt-8 grid gap-6 md:grid-cols-3">
        {rounds.map((round) => (
          <div
            key={round.id}
            className="rounded-3xl border border-white/10 bg-slate-900/70 p-6"
          >
            <p className="text-xs uppercase tracking-[0.3em] text-slate-400">{round.id}</p>
            <p className="mt-3 text-sm font-semibold text-white">{round.objective}</p>
            <p className="mt-2 text-xs text-slate-400">Peserta: {round.sites}</p>
            <p className="mt-1 text-xs text-slate-400">DP: {round.dp}</p>
            <p className="mt-1 text-xs text-slate-400">Akurasi: {round.accuracy}</p>
            <span
              className={`mt-4 inline-flex rounded-full px-3 py-1 text-xs font-semibold ${
                round.status === "Completed"
                  ? "bg-emerald-500/20 text-emerald-200"
                  : round.status === "Paused"
                    ? "bg-amber-500/20 text-amber-200"
                    : "bg-sky-500/20 text-sky-200"
              }`}
            >
              {round.status}
            </span>
          </div>
        ))}
      </section>
      <section className="mt-10 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="rounded-3xl border border-white/10 bg-slate-900/70 p-6">
          <h2 className="text-xl font-semibold text-white">Performa Round #128</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {performance.map((item) => (
              <div key={item.metric} className="rounded-2xl border border-white/10 bg-slate-950/60 p-4">
                <p className="text-xs uppercase tracking-[0.3em] text-slate-400">{item.metric}</p>
                <div className="mt-3 flex items-end gap-1">
                  {item.history.map((value, index) => (
                    <span
                      key={index}
                      className="flex-1 rounded-sm bg-sky-500"
                      style={{ height: `${(value + 0.1) * 60}px` }}
                    />
                  ))}
                </div>
                <p className="mt-2 text-xs text-slate-400">
                  Terbaru: {item.history[item.history.length - 1]}
                </p>
              </div>
            ))}
          </div>
        </div>
        <div className="flex flex-col gap-6">
          <div className="rounded-3xl border border-white/10 bg-slate-900/70 p-6">
            <h2 className="text-xl font-semibold text-white">AI Copilot Tasks</h2>
            <div className="mt-4 space-y-3 text-xs text-slate-200">
              {aiActions.map((action) => (
                <div key={action} className="rounded-2xl border border-white/10 bg-slate-950/60 p-4">
                  {action}
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-3xl border border-white/10 bg-slate-900/70 p-6">
            <h2 className="text-xl font-semibold text-white">Checklist Operasional</h2>
            <ul className="mt-4 space-y-3 text-sm text-slate-200">
              {checklist.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-2 h-2.5 w-2.5 rounded-full bg-emerald-400" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
