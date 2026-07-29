const FOOTER_LINKS = {
  Programs: ["Product & Innovation", "Gen-AI Mastery", "Tech & Data Insights", "Leadership"],
  Company: ["About", "Careers", "Blog", "Contact"],
  Resources: ["Case Studies", "Webinars", "Partner Universities", "FAQs"],
};

export default function Footer() {
  return (
    <footer className="border-t border-slate-100 bg-slate-50">
      <div className="container-xl grid grid-cols-2 gap-10 px-6 py-14 md:grid-cols-5 md:px-10">
        <div className="col-span-2">
          <a href="#top" className="flex items-center gap-2 font-extrabold text-xl tracking-tight">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-500 text-white">
              A
            </span>
            <span>
              Accredian <span className="text-brand-500">Enterprise</span>
            </span>
          </a>
          <p className="mt-4 max-w-xs text-sm text-slate-500">
            Partnering with IITs, IIMs, and global universities to upskill
            enterprise teams at scale.
          </p>
        </div>

        {Object.entries(FOOTER_LINKS).map(([heading, links]) => (
          <div key={heading}>
            <h4 className="mb-4 text-sm font-semibold text-slate-900">{heading}</h4>
            <ul className="space-y-2">
              {links.map((link) => (
                <li key={link}>
                  <a href="#" className="text-sm text-slate-500 hover:text-brand-600">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="border-t border-slate-200 px-6 py-6 md:px-10">
        <div className="container-xl flex flex-col items-center justify-between gap-2 text-xs text-slate-400 md:flex-row">
          <span>
            &copy; {new Date().getFullYear()} Accredian Enterprise Clone. Built for
            educational / assignment purposes only.
          </span>
          <span>Not affiliated with Accredian. Unofficial fan-built clone.</span>
        </div>
      </div>
    </footer>
  );
}
