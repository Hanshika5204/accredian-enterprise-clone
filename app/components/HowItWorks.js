const STEPS = [
  {
    step: "01",
    title: "Discover",
    desc: "Our consultants map skill gaps, business goals, and organizational requirements.",
  },
  {
    step: "02",
    title: "Co-design",
    desc: "We co-create a custom learning journey with academic and industry partners.",
  },
  {
    step: "03",
    title: "Onboard",
    desc: "Teams get platform access, orientation, and are matched with dedicated mentors.",
  },
  {
    step: "04",
    title: "Measure",
    desc: "Real-time analytics and monthly reviews keep learning outcomes and ROI measurable.",
  },
];

export default function HowItWorks() {
  return (
    <section id="process" className="section">
      <div className="container-xl">
        <div className="mb-12 max-w-2xl">
          <span className="eyebrow">How It Works</span>
          <h2 className="mt-4 text-3xl font-extrabold text-slate-900 md:text-4xl">
            From Skill Gaps to Measurable ROI
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          {STEPS.map((item, idx) => (
            <div key={item.step} className="relative">
              <div className="mb-4 text-4xl font-extrabold text-brand-100">{item.step}</div>
              <h3 className="mb-2 text-lg font-bold text-slate-900">{item.title}</h3>
              <p className="text-sm leading-relaxed text-slate-600">{item.desc}</p>
              {idx < STEPS.length - 1 && (
                <div className="mt-6 hidden h-px w-full bg-slate-200 md:block" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
