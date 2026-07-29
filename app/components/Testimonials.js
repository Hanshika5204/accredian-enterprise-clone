const TESTIMONIALS = [
  {
    quote:
      "Accredian Enterprise transformed how we think about talent development. Within 6 months, our data engineering team's velocity improved significantly.",
    name: "L&D Leader",
    company: "Fintech Enterprise",
  },
  {
    quote:
      "The combination of top-tier academic curriculum and live mentorship is unlike anything else in the market. Our engineers now lead ML projects independently.",
    name: "CHRO",
    company: "Global Manufacturing Co.",
  },
  {
    quote:
      "We onboarded hundreds of managers across multiple geographies simultaneously. The enterprise dashboard made tracking progress effortless.",
    name: "VP, People & Culture",
    company: "SaaS Scale-up",
  },
];

function TestimonialCard({ quote, name, company }) {
  return (
    <figure className="flex h-full flex-col justify-between rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
      <blockquote className="text-slate-700">&ldquo;{quote}&rdquo;</blockquote>
      <figcaption className="mt-6 text-sm">
        <div className="font-semibold text-slate-900">{name}</div>
        <div className="text-slate-500">{company}</div>
      </figcaption>
    </figure>
  );
}

export default function Testimonials() {
  return (
    <section id="testimonials" className="section bg-slate-50/60">
      <div className="container-xl">
        <div className="mb-12 max-w-2xl">
          <span className="eyebrow">What Our Clients Are Saying</span>
          <h2 className="mt-4 text-3xl font-extrabold text-slate-900 md:text-4xl">
            Trusted by L&amp;D Leaders and CHROs
          </h2>
        </div>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((t) => (
            <TestimonialCard key={t.name} {...t} />
          ))}
        </div>
      </div>
    </section>
  );
}
