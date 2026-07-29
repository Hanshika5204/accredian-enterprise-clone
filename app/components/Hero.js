export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-gradient-to-b from-brand-50 via-white to-white">
      <div className="pointer-events-none absolute -top-24 right-0 h-72 w-72 rounded-full bg-brand-100 blur-3xl md:h-96 md:w-96" />
      <div className="container-xl relative section flex flex-col items-start gap-6 pt-20 md:pt-28">
        <span className="eyebrow">India&rsquo;s Most Trusted Enterprise Learning Platform</span>
        <h1 className="max-w-3xl text-4xl font-extrabold leading-tight tracking-tight text-slate-900 md:text-6xl">
          Upskill Your Workforce{" "}
          <span className="bg-gradient-to-r from-brand-500 to-brand-700 bg-clip-text text-transparent">
            at Scale
          </span>
        </h1>
        <p className="max-w-2xl text-base text-slate-600 md:text-lg">
          Partner with IITs, IIMs, and global universities to build custom learning
          journeys for your teams &mdash; backed by live mentorship and real-time
          analytics that turn training into measurable ROI.
        </p>
        <div className="flex flex-col gap-4 sm:flex-row">
          <a href="#contact" className="btn-primary">
            Talk to an Expert
          </a>
          <a href="#specializations" className="btn-secondary">
            Explore Programs
          </a>
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-3 text-sm text-slate-500">
          <span>Trusted by 500+ enterprises</span>
          <span className="hidden h-1 w-1 rounded-full bg-slate-300 sm:inline-block" />
          <span>94% average cohort completion</span>
          <span className="hidden h-1 w-1 rounded-full bg-slate-300 sm:inline-block" />
          <span>500+ industry mentors</span>
        </div>
      </div>
    </section>
  );
}
