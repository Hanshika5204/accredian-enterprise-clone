import LeadForm from "./LeadForm";

export default function Contact() {
  return (
    <section id="contact" className="section">
      <div className="container-xl grid grid-cols-1 gap-10 rounded-3xl border border-slate-100 bg-white p-6 shadow-xl md:grid-cols-2 md:p-12">
        <div>
          <span className="eyebrow">Get Started</span>
          <h2 className="mt-4 text-3xl font-extrabold text-slate-900 md:text-4xl">
            Get Expert Guidance for Your Team&rsquo;s Success!
          </h2>
          <p className="mt-4 text-slate-600">
            Share a few details about your organization and one of our enterprise
            learning consultants will reach out to design a program tailored to
            your goals.
          </p>
          <ul className="mt-6 space-y-3 text-sm text-slate-600">
            <li className="flex items-center gap-2">
              <span className="text-brand-500">✔</span> No commitment, free consultation
            </li>
            <li className="flex items-center gap-2">
              <span className="text-brand-500">✔</span> Custom curriculum recommendations
            </li>
            <li className="flex items-center gap-2">
              <span className="text-brand-500">✔</span> Response within 24 hours
            </li>
          </ul>
        </div>
        <div>
          <LeadForm />
        </div>
      </div>
    </section>
  );
}
