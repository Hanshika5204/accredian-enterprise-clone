const STATS = [
  { value: "500+", label: "Enterprise partners" },
  { value: "10,000+", label: "Professionals trained" },
  { value: "94%", label: "Cohort completion rate" },
  { value: "500+", label: "Industry mentors" },
];

function StatCard({ value, label }) {
  return (
    <div className="flex flex-col items-center gap-2 rounded-2xl border border-slate-100 bg-white p-6 text-center shadow-sm">
      <span className="text-3xl font-extrabold text-brand-600 md:text-4xl">{value}</span>
      <span className="text-sm text-slate-500">{label}</span>
    </div>
  );
}

export default function Stats() {
  return (
    <section className="section pt-0">
      <div className="container-xl">
        <div className="mb-10 text-center">
          <span className="eyebrow">The Numbers Behind Our Success</span>
        </div>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
          {STATS.map((stat) => (
            <StatCard key={stat.label} {...stat} />
          ))}
        </div>
      </div>
    </section>
  );
}
