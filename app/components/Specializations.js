const SPECIALIZATIONS = [
  {
    title: "Product & Innovation Hub",
    desc: "Product thinking, discovery, and roadmapping for teams building the next generation of products.",
    icon: "🧭",
  },
  {
    title: "Gen-AI Mastery",
    desc: "Applied generative AI, prompt engineering, and LLM-powered workflows for modern teams.",
    icon: "✨",
  },
  {
    title: "Tech & Data Insights",
    desc: "Data science, analytics, and engineering fundamentals mapped to real business problems.",
    icon: "📊",
  },
  {
    title: "Leadership Elevation",
    desc: "Management and leadership programs for first-time managers through senior leaders.",
    icon: "🚀",
  },
  {
    title: "Digital Enterprise",
    desc: "Digital transformation, cloud, and modern operating models for large organizations.",
    icon: "🏢",
  },
  {
    title: "Operations Excellence",
    desc: "Process, operations, and efficiency programs tailored to your industry context.",
    icon: "⚙️",
  },
];

function SpecializationCard({ title, desc, icon }) {
  return (
    <div className="group rounded-2xl border border-slate-100 p-6 transition hover:-translate-y-1 hover:border-brand-200 hover:shadow-lg">
      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-2xl">
        {icon}
      </div>
      <h3 className="mb-2 text-lg font-bold text-slate-900">{title}</h3>
      <p className="text-sm leading-relaxed text-slate-600">{desc}</p>
    </div>
  );
}

export default function Specializations() {
  return (
    <section id="specializations" className="section bg-slate-50/60">
      <div className="container-xl">
        <div className="mb-12 max-w-2xl">
          <span className="eyebrow">Domain Specializations</span>
          <h2 className="mt-4 text-3xl font-extrabold text-slate-900 md:text-4xl">
            Next-Gen Expertise for Your Enterprise
          </h2>
          <p className="mt-4 text-slate-600">
            Every program is co-designed with academic and industry partners so your
            teams learn skills that map directly to business outcomes.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SPECIALIZATIONS.map((item) => (
            <SpecializationCard key={item.title} {...item} />
          ))}
        </div>
      </div>
    </section>
  );
}
