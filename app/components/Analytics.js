const FEATURES = [
  {
    title: "Real-Time Analytics",
    desc: "Track learner progress, engagement, and ROI in one command center dashboard.",
  },
  {
    title: "Live Mentorship",
    desc: "1:1 sessions with 500+ practitioners across AI/ML, Data Science, Product, and Leadership.",
  },
  {
    title: "Cohort-Based Learning",
    desc: "Structured cohorts drive accountability and peer learning, with completion rates above 94%.",
  },
  {
    title: "Fully Customizable",
    desc: "Programs tailored to your organization's skill gaps, industry context, and strategic goals.",
  },
];

export default function Analytics() {
  return (
    <section id="analytics" className="section bg-brand-900 text-white">
      <div className="container-xl grid grid-cols-1 gap-12 md:grid-cols-2 md:items-center">
        <div>
          <span className="inline-block rounded-full bg-white/10 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-brand-100">
            Why Enterprises Choose Us
          </span>
          <h2 className="mt-4 text-3xl font-extrabold md:text-4xl">
            The Operating System for Ambitious Learning Organizations
          </h2>
          <p className="mt-4 text-brand-100/80">
            From curriculum design to analytics, we handle the full lifecycle of
            enterprise upskilling so your L&amp;D team can focus on outcomes, not
            logistics.
          </p>
          <a href="#contact" className="btn-primary mt-8 inline-flex bg-white text-brand-700 hover:bg-brand-50">
            Book a Demo
          </a>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {FEATURES.map((f) => (
            <div key={f.title} className="rounded-2xl bg-white/5 p-6 backdrop-blur">
              <h3 className="mb-2 font-bold">{f.title}</h3>
              <p className="text-sm text-brand-100/70">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
